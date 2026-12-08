// GET /api/city — aggregated live data for Semarang, cached at Vercel's edge.
// Fresh for 10 minutes; stale copies may be served for up to 1 hour while revalidating,
// so upstream feeds (BMKG, Open-Meteo) see a few requests per hour regardless of traffic.
import { fetchCityData } from '../lib/citydata.mjs';

export default async function handler(req, res) {
  try {
    const payload = await fetchCityData();
    const allDown = Object.values(payload.sources).every((s) => !s.ok);
    res.setHeader('Cache-Control', allDown
      ? 'public, s-maxage=60'
      : 'public, max-age=60, s-maxage=600, stale-while-revalidate=3600');
    res.status(allDown ? 502 : 200).json(payload);
  } catch (err) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(500).json({ error: String(err?.message || err) });
  }
}
