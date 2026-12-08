// Live city data for Semarang — fetch + normalize public feeds.
// One module, two callers: the Vercel function (api/city.js, cached at the edge)
// and the browser (fallback when /api/city is unavailable). No dependencies.
//
// Sources (all public, CORS-enabled, no API key):
//   BMKG  prakiraan-cuaca  — official forecast per kelurahan (api.bmkg.go.id)
//   BMKG  TEWS             — recent earthquakes (data.bmkg.go.id)
//   Open-Meteo             — city weather, hourly rain, air quality (CAMS), marine/tide

export const CITY = { name: 'Kota Semarang', lat: -6.99, lon: 110.42 };

// One reference kelurahan per kecamatan (BMKG adm4 codes, Kota Semarang = 33.74).
export const KECAMATAN = [
  ['33.74.01.1001', 'Semarang Tengah'], ['33.74.02.1001', 'Semarang Utara'],
  ['33.74.03.1001', 'Semarang Timur'],  ['33.74.04.1001', 'Gayamsari'],
  ['33.74.05.1001', 'Genuk'],           ['33.74.06.1001', 'Pedurungan'],
  ['33.74.07.1001', 'Semarang Selatan'],['33.74.08.1001', 'Candisari'],
  ['33.74.09.1001', 'Gajahmungkur'],    ['33.74.10.1001', 'Tembalang'],
  ['33.74.11.1001', 'Banyumanik'],      ['33.74.12.1001', 'Gunungpati'],
  ['33.74.13.1001', 'Semarang Barat'],  ['33.74.14.1001', 'Mijen'],
  ['33.74.15.1001', 'Ngaliyan'],        ['33.74.16.1001', 'Tugu'],
];

export const SOURCES = {
  weather: { name: 'BMKG — Prakiraan Cuaca', url: 'https://www.bmkg.go.id/cuaca/prakiraan-cuaca/33.74' },
  forecast: { name: 'Open-Meteo forecast', url: 'https://open-meteo.com/' },
  air: { name: 'Open-Meteo Air Quality (CAMS model)', url: 'https://open-meteo.com/en/docs/air-quality-api' },
  sea: { name: 'Open-Meteo Marine (modelled sea level)', url: 'https://open-meteo.com/en/docs/marine-weather-api' },
  quakes: { name: 'BMKG — Gempabumi', url: 'https://www.bmkg.go.id/gempabumi/gempabumi-terkini' },
};

const TZ = 'Asia%2FJakarta';
const OM = 'https://api.open-meteo.com/v1/forecast';
const OM_AIR = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const OM_SEA = 'https://marine-api.open-meteo.com/v1/marine';
const BMKG_FC = 'https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=';
const BMKG_Q = 'https://data.bmkg.go.id/DataMKG/TEWS/';

async function getJSON(url, ms = 12000) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctl.signal, headers: { accept: 'application/json' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } finally {
    clearTimeout(timer);
  }
}

const num = (v) => (v === null || v === undefined || Number.isNaN(+v) ? null : +v);

function km(lat1, lon1, lat2, lon2) {
  const R = 6371, rad = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(a)));
}

// Index of the hourly slot covering "now" (Open-Meteo local ISO times, no offset → WIB).
function nowIndex(times, now) {
  const wib = new Date(now.getTime() + 7 * 3600e3).toISOString().slice(0, 13); // "YYYY-MM-DDTHH"
  const i = times.findIndex((t) => t.slice(0, 13) === wib);
  return i < 0 ? 0 : i;
}

// ---------- BMKG forecast, 16 kecamatan ----------
async function weather(now) {
  const rows = await Promise.allSettled(KECAMATAN.map(([code]) => getJSON(BMKG_FC + code)));
  const out = [];
  rows.forEach((r, i) => {
    if (r.status !== 'fulfilled') return;
    const loc = r.value.lokasi || {};
    const slots = (r.value.data?.[0]?.cuaca || []).flat()
      .map((s) => ({
        utc: s.utc_datetime ? s.utc_datetime.replace(' ', 'T') + 'Z' : s.datetime,
        local: s.local_datetime, t: num(s.t), hu: num(s.hu), tp: num(s.tp),
        ws: num(s.ws), wd: s.wd, desc: s.weather_desc, descEn: s.weather_desc_en,
      }))
      .sort((a, b) => Date.parse(a.utc) - Date.parse(b.utc));
    if (!slots.length) return;
    // current = latest slot that has started (BMKG slots are 3-hourly)
    let cur = 0;
    slots.forEach((s, j) => { if (Date.parse(s.utc) <= now.getTime()) cur = j; });
    out.push({
      code: KECAMATAN[i][0], kecamatan: KECAMATAN[i][1], kelurahan: loc.desa,
      lat: num(loc.lat), lon: num(loc.lon), now: slots[cur], next: slots.slice(cur + 1, cur + 5),
    });
  });
  if (!out.length) throw new Error('No BMKG locations responded');
  return { partial: out.length < KECAMATAN.length, locations: out };
}

// ---------- Open-Meteo city forecast ----------
async function forecast(now) {
  const d = await getJSON(`${OM}?latitude=${CITY.lat}&longitude=${CITY.lon}` +
    '&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,uv_index,is_day' +
    '&hourly=precipitation,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max' +
    `&timezone=${TZ}&forecast_days=3`);
  const h = d.hourly, i0 = nowIndex(h.time, now);
  const hourly = h.time.slice(i0, i0 + 24).map((t, k) => ({
    time: t, precip: num(h.precipitation[i0 + k]), prob: num(h.precipitation_probability[i0 + k]),
  }));
  const c = d.current;
  return {
    current: {
      time: c.time, temp: num(c.temperature_2m), feels: num(c.apparent_temperature), humidity: num(c.relative_humidity_2m),
      precip: num(c.precipitation), code: num(c.weather_code), wind: num(c.wind_speed_10m), windDir: num(c.wind_direction_10m),
      uv: num(c.uv_index), isDay: !!c.is_day,
    },
    hourly,
    rain3h: +hourly.slice(0, 3).reduce((s, x) => s + (x.precip || 0), 0).toFixed(1),
    rain24h: +hourly.reduce((s, x) => s + (x.precip || 0), 0).toFixed(1),
    maxProb6h: Math.max(0, ...hourly.slice(0, 6).map((x) => x.prob || 0)),
    daily: d.daily.time.map((t, k) => ({
      date: t, code: num(d.daily.weather_code[k]), max: num(d.daily.temperature_2m_max[k]), min: num(d.daily.temperature_2m_min[k]),
      precip: num(d.daily.precipitation_sum[k]), prob: num(d.daily.precipitation_probability_max[k]),
    })),
  };
}

// ---------- Air quality (modelled) ----------
async function air(now) {
  const d = await getJSON(`${OM_AIR}?latitude=${CITY.lat}&longitude=${CITY.lon}` +
    `&current=us_aqi,pm2_5,pm10,ozone,nitrogen_dioxide,carbon_monoxide&hourly=us_aqi&past_days=1&forecast_days=1&timezone=${TZ}`);
  const c = d.current, h = d.hourly, i0 = nowIndex(h.time, now);
  return {
    time: c.time, aqi: num(c.us_aqi), pm25: num(c.pm2_5), pm10: num(c.pm10),
    o3: num(c.ozone), no2: num(c.nitrogen_dioxide), co: num(c.carbon_monoxide),
    last24: h.time.slice(Math.max(0, i0 - 23), i0 + 1).map((t, k) => ({ time: t, aqi: num(h.us_aqi[Math.max(0, i0 - 23) + k]) })),
  };
}

// ---------- Sea level / tide (modelled) ----------
async function sea(now) {
  const d = await getJSON(`${OM_SEA}?latitude=-6.93&longitude=110.42&current=sea_level_height_msl,wave_height` +
    `&hourly=sea_level_height_msl&timezone=${TZ}&forecast_days=3`);
  const h = d.hourly, i0 = nowIndex(h.time, now);
  const series = h.time.slice(i0, i0 + 36).map((t, k) => ({ time: t, level: num(h.sea_level_height_msl[i0 + k]) }))
    .filter((x) => x.level !== null);
  // Turning points: the max/min of a ±3 h window that stand at least 5 cm above/below it,
  // so small ripples in a mixed tide are not labelled as highs or lows.
  const ext = [];
  for (let k = 1; k < series.length - 1; k++) {
    const win = series.slice(Math.max(0, k - 3), k + 4).map((x) => x.level);
    const v = series[k].level, hi = Math.max(...win), lo = Math.min(...win);
    if (v === hi && v - lo >= 0.05 && series[k - 1].level < v) ext.push({ type: 'high', ...series[k] });
    if (v === lo && hi - v >= 0.05 && series[k - 1].level > v) ext.push({ type: 'low', ...series[k] });
  }
  const levels = series.map((x) => x.level);
  const lo = Math.min(...levels), hi = Math.max(...levels), cur = num(d.current.sea_level_height_msl);
  return {
    time: d.current.time, level: cur, wave: num(d.current.wave_height), series, extremes: ext.slice(0, 4),
    // where "now" sits in the 36-hour tidal range, 0 = lowest, 1 = highest
    position: hi > lo && cur !== null ? +((cur - lo) / (hi - lo)).toFixed(2) : null,
    rising: series.length > 1 ? series[1].level > series[0].level : null,
  };
}

// ---------- Earthquakes (BMKG) ----------
async function quakes() {
  const [terkini, dirasakan] = await Promise.allSettled([
    getJSON(BMKG_Q + 'gempaterkini.json'), getJSON(BMKG_Q + 'gempadirasakan.json'),
  ]);
  const list = [];
  const take = (r, felt) => {
    if (r.status !== 'fulfilled') return;
    (r.value.Infogempa?.gempa || []).forEach((g) => {
      const [lat, lon] = String(g.Coordinates || '').split(',').map(Number);
      list.push({
        time: g.DateTime, date: g.Tanggal, clock: g.Jam, mag: num(g.Magnitude), depth: g.Kedalaman,
        region: g.Wilayah, felt: felt ? g.Dirasakan : null, tsunami: g.Potensi || null,
        lat, lon, distanceKm: Number.isFinite(lat) && Number.isFinite(lon) ? km(CITY.lat, CITY.lon, lat, lon) : null,
      });
    });
  };
  take(terkini, false); take(dirasakan, true);
  if (!list.length) throw new Error('No BMKG earthquake feed responded');
  const seen = new Map();
  list.forEach((q) => { const k = q.time; seen.set(k, { ...(seen.get(k) || {}), ...q, felt: q.felt || seen.get(k)?.felt || null }); });
  const all = [...seen.values()].sort((a, b) => Date.parse(b.time) - Date.parse(a.time));
  return { recent: all.slice(0, 8), nearest: [...all].sort((a, b) => a.distanceKm - b.distanceKm)[0] || null };
}

// ---------- Indicative conditions (not an official warning) ----------
export function assess(p) {
  const f = p.sources.forecast?.ok ? p.sources.forecast.data : null;
  const w = p.sources.weather?.ok ? p.sources.weather.data : null;
  const s = p.sources.sea?.ok ? p.sources.sea.data : null;
  if (!f && !w) return null;
  const reasons = [];
  let score = 0;
  const rain3h = f?.rain3h ?? 0;
  const maxTp = w ? Math.max(0, ...w.locations.map((l) => l.now?.tp || 0)) : 0;
  const wettest = w ? [...w.locations].sort((a, b) => (b.now?.tp || 0) - (a.now?.tp || 0))[0] : null;
  if (rain3h >= 20 || maxTp >= 10) { score = 2; reasons.push(`heavy rain forecast (${Math.max(rain3h, maxTp).toFixed(1)} mm)`); }
  else if (rain3h >= 5 || maxTp >= 3 || (f?.maxProb6h ?? 0) >= 70) { score = 1; reasons.push('rain likely in the next hours'); }
  if (s?.position !== null && s?.position >= 0.8) {
    reasons.push('tide near its high point');
    if (score >= 1) score = Math.min(2, score + 1);
  }
  const level = ['normal', 'watch', 'elevated'][score];
  return {
    level, reasons, rain3h, maxTp, wettest: wettest && wettest.now?.tp ? wettest.kecamatan : null,
    note: 'Indicative composite of public forecasts — not an official warning. Follow BPBD Kota Semarang and Pantau Banjir.',
  };
}

// ---------- Aggregate ----------
export async function fetchCityData(now = new Date()) {
  const jobs = { weather: () => weather(now), forecast: () => forecast(now), air: () => air(now), sea: () => sea(now), quakes };
  const keys = Object.keys(jobs);
  const settled = await Promise.allSettled(keys.map((k) => jobs[k]()));
  const sources = {};
  keys.forEach((k, i) => {
    const r = settled[i];
    sources[k] = r.status === 'fulfilled'
      ? { ok: true, ...SOURCES[k], data: r.value }
      : { ok: false, ...SOURCES[k], error: String(r.reason?.message || r.reason) };
  });
  const payload = { generatedAt: now.toISOString(), city: CITY, sources };
  payload.conditions = assess(payload);
  return payload;
}
