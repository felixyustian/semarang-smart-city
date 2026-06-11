# SEMARANG SMART CITY MASTER PLAN 2026–2035
**"Semarang Tangguh, Terhubung, Melayani" — Resilient, Connected, Serving**

---

## 0. Executive Summary

Semarang is not a greenfield smart city. It has run a Smart City program since 2013, operates Trans Semarang BRT, ATCS traffic control, Si D'nok population services, Pantau Banjir, Ambulan Hebat, and a Satu Data portal, and is drafting a 2025–2029 roadmap under the six-pillar national framework (Smart Governance, Branding/Mobility, Economy, Living, Society, Environment).

The problem is not absence of systems — it is **fragmentation, weak operations, and misaligned priorities**. This master plan therefore has three strategic theses:

1. **Resilience first.** Land subsidence and tidal flooding (rob) threaten the city's physical existence. Environmental sensing and water management are Tier-1 priorities, not afterthoughts.
2. **Integrate before innovate.** Consolidate existing OPD systems onto one data platform and one citizen identity before buying new point solutions.
3. **Operations over launches.** Every capital project carries a funded 5-year O&M plan, in-house capability transfer, and city-owned data and source code as procurement conditions.

**Horizon:** 10 years, four phases. **Indicative budget:** Rp 2.8–3.5 trillion total (≈ Rp 280–350 billion/year, roughly 4–5% of the city's annual APBD), with 35–45% expected from non-APBD sources (central government, provincial, PPP/KPBU, carbon/waste-to-energy revenue, donor programs).

---

## 1. Baseline Assessment (What Semarang Has Today)

| Domain | Existing Assets | Gap |
|---|---|---|
| Governance/data | Satu Data Semarang, smartcity.semarangkota.go.id, OPD apps (50+) | No shared data platform; apps are silos; no single citizen account |
| Mobility | Trans Semarang BRT (8 corridors + feeders), ATCS at major intersections, CCTV Semarang | No integrated ticketing with rail/feeder; ATCS mostly manual/fixed-time; no demand data loop |
| Environment | Pantau Banjir, pumping stations (Banger polder etc.), TPA Jatibarang + landfill gas plant | Sparse sensor coverage; subsidence not monitored in real time; waste collection unrouted, ~no segregation at source |
| Public service | Si D'nok, Ambulan Hebat, E-Puskesmas, Sapa layanan, OSS for permits | Channel proliferation; no unified SLA tracking; complaints not closed-loop |
| Asset mgmt | SIMBADA-type asset records | Paper-era registry; no geospatial asset inventory; reactive maintenance |

**Implication:** Phase 1 money should go to *plumbing* (data platform, identity, sensors, network), not to new citizen-facing apps.

---

## 2. Governance & Operating Model (Precondition — nothing works without this)

### 2.1 Institutional Structure
- **Smart City Steering Council** — chaired by the Mayor; members: Sekda, Bappeda, Diskominfo, Dishub, DLH, DPU, Dinas Penduk, BPKAD. Meets monthly; owns the KPI dashboard. Decisions on cross-OPD priorities are made here, not in individual dinas.
- **Smart City Management Office (SCMO)** — a permanent delivery unit (UPTD or BLUD under Diskominfo, ~25–40 staff): enterprise architects, data engineers, GIS specialists, product managers, procurement specialists. The BLUD form matters: it allows retained revenue (e.g., data services, ad space on digital assets) and faster hiring than standard ASN channels.
- **City Data Office** — Chief Data Officer role with authority over data standards across all OPD; enforces Satu Data compliance.
- **Citizen & Academic Advisory Board** — UNDIP, Unika Soegijapranata, UNNES, POLINES, Kadin, community reps. Quarterly public scorecard review.

### 2.2 Regulatory Instruments (Year 1 deliverables)
1. **Perda Smart City & Satu Data Kota Semarang** — mandates data sharing between OPD, defines open-data-by-default classes, establishes the SCMO.
2. **Perwal Standar Interoperabilitas** — mandatory API standards (REST/JSON, SPBE-compliant), reference to national SPBE architecture and Satu Data Indonesia Perpres 39/2019.
3. **Perwal Procurement for Digital Systems** — every contract must include: city ownership of source code and data, open APIs, 5-year support pricing disclosed at bid time, local capability-transfer clauses.
4. **Data protection compliance program** — UU PDP (27/2022) compliance: DPO appointment, privacy impact assessments for all citizen-data systems, breach response SOP.

### 2.3 Core Shared Infrastructure ("the plumbing")
- **Semarang City Data Platform (SCDP):** lakehouse architecture (object storage + query layer), API gateway, master data management for citizen (NIK-linked), location (parcel/asset), and organization entities. Hosted on PDN (Pusat Data Nasional) tier + local DR node.
- **Single citizen identity & account ("Akun Warga Semarang"):** NIK-based SSO across all city services, aligned with national Identitas Kependudukan Digital (IKD).
- **City IoT network:** LoRaWAN public network (city-owned gateways on existing towers/buildings) for low-bandwidth sensors + leverage commercial NB-IoT/4G for high-bandwidth (CCTV, ATCS).
- **City GIS / Digital Twin (staged):** Year 1–2 = authoritative 2D GIS layers (parcels, utilities, assets, flood zones); Year 4–6 = 3D city model for drainage and subsidence simulation. Do not buy a "digital twin" product before the 2D data is clean.
- **Security Operations:** CSIRT Kota Semarang, ISO 27001 for SCMO, mandatory pen-testing for citizen-facing systems.

---

## 3. Domain Master Plans

### 3.1 Public Transport Management

**Goal:** Raise public transport mode share from <10% to 25% of motorized trips by 2035; make Trans Semarang financially legible and service-reliable.

**Programs:**
1. **Account-based ticketing (ABT)** across Trans Semarang, feeder angkot, and (via agreement) KAI commuter/Bandara line: QRIS + contactless EMV + Akun Warga. Fare-capping and subsidized classes (students, elderly) handled in the back office, not on the card.
2. **Fleet telemetry & headway management:** GPS/AVL on 100% of fleet (largely exists — formalize the data feed into SCDP), real-time passenger information at stops and in-app, headway-based dispatch instead of timetable-on-paper.
3. **Automated passenger counting (APC)** on a 20% rotating sample of fleet → demand matrices → annual network redesign. Today route decisions are anecdotal; this closes the loop.
4. **First/last-mile integration:** feeder microtransit in hill areas (Gunungpati, Mijen) using demand-responsive dispatch; bike/pedestrian access audits for the 50 busiest stops; park-and-ride at Mangkang, Penggaron, Banyumanik tied to ABT.
5. **BRT priority infrastructure:** signal priority at ATCS intersections for late-running buses (transit signal priority is software once ATCS is modernized — see 3.2); selective dedicated lanes on Corridors I–II where right-of-way permits.
6. **Electrification (Phase 3):** e-bus pilots on flat corridors first; depot charging design; do not electrify before route restructuring or you lock in wrong corridor assets.
7. **Open data:** GTFS + GTFS-Realtime feeds published openly so Google/Moovit/local devs carry the passenger-information burden.

**KPIs:** on-time/headway adherence ≥85%; average wait time on trunk corridors ≤7 min peak; farebox + non-fare revenue ratio trend published quarterly; mode share survey every 2 years.

### 3.2 Traffic Management

**Goal:** Cut average peak travel time on the 10 worst corridors by 20%; cut fatal accidents by 40% by 2032.

**Programs:**
1. **ATCS modernization to adaptive control:** upgrade controllers at ~120 signalized intersections to adaptive (vehicle-actuated → corridor-coordinated SCATS/SCOOT-class or open alternatives), fed by CCTV-based vehicle detection (computer vision counts — this is mature, commodity CV). Phase: 2 pilot corridors (e.g., Jl. Pandanaran–Pemuda axis, Kaligawe–Arteri Soekarno-Hatta) → city-wide.
2. **Integrated Traffic Management Center (TMC):** merge Dishub ATCS room + CCTV Semarang + Trans Semarang control into one operations floor with shared incident protocols (traffic, flood-on-road, accident). One incident, one screen, one SOP.
3. **CV analytics layer on existing CCTV:** vehicle counting/classification, queue-length estimation, wrong-way and stopped-vehicle alerts, ANPR at cordon points for OD studies (with PDP-compliant retention limits).
4. **Flood-aware routing:** integrate Pantau Banjir sensor data into TMC and public navigation feeds — Semarang-specific and high value: automatically push road closures at Kaligawe, Genuk, Tanjung Mas when sensors hit thresholds.
5. **Smart parking:** on-street parking digitization (QRIS payment, juru parkir formalized as operators) in Simpang Lima, Kota Lama, Pecinan first — this is as much a revenue-leakage (PAD) program as a traffic program.
6. **Freight management:** port traffic (Tanjung Emas) scheduling/slotting coordination with Pelindo; truck route compliance monitoring via ANPR on the Kaligawe–Arteri corridor.
7. **Safety analytics:** accident-blackspot model from police + hospital + CCTV data; engineering fixes ranked by expected lives saved per rupiah.

**KPIs:** corridor travel-time index (probe data + ANPR); intersection delay; fatalities/100k; parking PAD growth; % incidents detected by system before citizen report.

### 3.3 Waste Management

**Goal:** 30% reduction in waste-to-landfill by 2030 (aligned with national Jakstranas targets); full digital chain-of-custody for municipal waste; extend Jatibarang's life.

**Programs:**
1. **Digitize the collection chain:** GPS on all collection trucks; weighbridge integration at TPA Jatibarang and TPS3R sites; route optimization (classic VRP — fuel and overtime savings typically pay for the system in <2 years).
2. **TPS/TPS3R network instrumentation:** fill-level sensors at the ~150 largest TPS → dynamic dispatch instead of fixed routes; public dashboard of overflowing sites to create accountability pressure.
3. **Source segregation with incentives:** bank sampah digitization (deposits credited to Akun Warga, redeemable against PBB or Trans Semarang fares — this linkage is the behavioral lever, vouchers alone don't work); RT/RW-level segregation scorecards.
4. **Jatibarang valorization:** expand landfill-gas-to-energy capture; feasibility for RDF (refuse-derived fuel) supply to nearby cement/industry off-takers before committing to incineration-class waste-to-energy — RDF is lower-capex and matches Semarang's waste volume better.
5. **Construction & commercial waste manifests:** digital manifest system; large generators (malls, hotels, port) required to report tonnage — extends producer responsibility locally.
6. **Marine/river plastic interception:** trash booms with camera-based monitoring on Banjir Kanal Barat/Timur and Kali Semarang; ties into flood management (debris is a pump-station killer).

**KPIs:** kg/capita/day to landfill; segregation rate at source; collection-route cost/ton; % TPS overflow incidents; landfill gas MWh; manifest compliance rate.

### 3.4 Flood, Subsidence & Environmental Management (Semarang's existential domain)

**Goal:** No preventable flood fatalities; pump network uptime ≥99% during wet season; city-wide subsidence monitoring informing land-use decisions.

**Programs:**
1. **Dense hydromet sensor network:** water level in all major drains/rivers/polders, rainfall gauges per kecamatan, tide gauges at Tanjung Emas — all on city LoRaWAN, all in SCDP, all public.
2. **Pump-station SCADA & predictive maintenance:** telemetry + condition monitoring (vibration/current signature) on the pump fleet; automated dispatch of standby crews. *(Direct overlap with vibration-based PdM methods — the pump fleet is the highest-value PdM target the city owns.)*
3. **Flood early warning & nowcasting:** rainfall radar + sensor fusion → 1–3 hour inundation nowcasts per kelurahan, pushed via WhatsApp gateway, RT/RW siren network, and TMC road closures.
4. **Subsidence monitoring program:** InSAR analysis (Sentinel-1, processed annually — cheap) + GNSS reference stations; results published and *binding* on groundwater extraction permits and building approvals in the north coast zone. Deep-well digitization and metering is the enforcement teeth.
5. **Drainage digital twin (Phase 3):** 1D/2D hydraulic model of the polder + drainage network calibrated by the sensor net, used to test interventions before pouring concrete.
6. **Air quality network:** reference-grade stations (2–3) + low-cost sensor mesh (30+) — port and Kaligawe industrial corridor priority.

**KPIs:** warning lead time; pump availability during events; flood-affected households/year trend; subsidence rate by zone; # permits modified by subsidence data.

### 3.5 Public Service Management

**Goal:** 90% of city services available end-to-end digitally; median completion time cut by half; one account, one inbox, closed-loop complaints.

**Programs:**
1. **Service consolidation — "Semarang Satu Pintu" super-app + web:** consolidate the 50+ OPD apps behind one front door on Akun Warga. Hard rule: no new standalone OPD app approved by the Steering Council after Year 2. Existing apps are absorbed as modules or killed.
2. **Closed-loop complaint management:** unify Sapa/Lapor channels; every report gets a tracking ID, an SLA per category, an owning OPD, and a citizen-visible status; SLA breach escalates automatically to Sekda dashboard. Publish resolution stats per OPD monthly — public pressure is the enforcement mechanism.
3. **Proactive/life-event services:** birth registration bundles (akta + KK update + KIA + BPJS) triggered from hospital data; death, moving, school-entry bundles likewise. This is where digital government actually saves citizens days of their lives.
4. **AI service layer (carefully scoped):** retrieval-grounded assistant over the city's own regulations and service catalog (Bahasa Indonesia + Javanese), with strict no-hallucination design — answers must cite the perwal/SOP source or hand off to a human. Document-AI for permit intake (classification, field extraction, completeness checks) — high ROI, low risk.
5. **Kelurahan digital service points:** assisted-digital counters with trained staff for the ~30% of residents who won't self-serve; the offline channel is part of the digital strategy, not its competitor.
6. **Health & education integration:** E-Puskesmas ↔ SATUSEHAT compliance; Ambulan Hebat dispatch on the TMC floor; school admission (PPDB) zoning run transparently on published GIS data to kill the annual zoning controversy.

**KPIs:** % services end-to-end digital; median processing time per service; complaint SLA compliance; citizen satisfaction (SKM) per OPD; super-app MAU as % of adult population.

### 3.6 Asset & Infrastructure Management

**Goal:** Every city asset geotagged, condition-rated, and on a maintenance schedule; shift maintenance spend from reactive to ≥60% planned by 2030.

**Programs:**
1. **Geospatial asset registry:** migrate BMD/SIMBADA records to a GIS-based Enterprise Asset Management (EAM) system — roads (segment-level), bridges, drains, pumps, streetlights, parks, buildings, vehicles, IT assets. Field survey blitz in Years 1–3 with mobile data collection.
2. **Road condition at scale with CV:** dashcam/smartphone-based pavement distress detection on Trans Semarang buses and waste trucks (vehicles the city already runs everywhere) → automatic PCI scoring → data-ranked annual road maintenance program. Cheap, defensible, ends the politics of "whose road gets fixed."
3. **Smart streetlighting:** LED conversion + per-segment metering and fault detection. Typically 50–60% energy savings; one of the few smart city programs that genuinely self-finances — suitable as the city's first KPBU/ESCO pilot.
4. **Building management:** energy metering on the 20 largest city buildings; maintenance work-order system for all city facilities.
5. **Land & PBB intelligence:** match aerial imagery/CV building footprints against PBB and IMB/PBG records to find unregistered or under-assessed property — direct PAD uplift that helps fund the rest of the plan.
6. **Whole-life costing rule:** Bappeda approval of any new physical asset requires a funded maintenance line — enforced through the EAM.

**KPIs:** % assets registered with condition score; planned-vs-reactive maintenance ratio; streetlight energy/fault metrics; PAD uplift from property intelligence; average road PCI.

---

## 4. Phased Timeline

### Phase 0 — Foundation & Mandate (2026 H2 – 2027 H1)
| Workstream | Deliverables |
|---|---|
| Governance | Steering Council formed; SCMO established (BLUD process started); CDO appointed; Perda Smart City drafted to DPRD |
| Architecture | Enterprise architecture & data standards published; full systems/asset inventory across OPD; PDP compliance baseline |
| Platform | SCDP v1 (data lake + API gateway) live with 5 priority datasets (population, transport AVL, flood sensors, complaints, assets) |
| Quick wins (credibility) | Unified complaint tracking with public SLA dashboard; GTFS feed published; Pantau Banjir data into Google/Waze closures; 2 adaptive-signal pilot corridors procured |
| Funding | 10-year financing strategy approved; KPBU pipeline (streetlights, parking) submitted; central/provincial grant applications (Kominfo/Digital, PUPR, KLHK) |

**Gate 0 (end 2027 H1):** Perda passed, SCMO staffed ≥60%, SCDP serving APIs, complaint SLA dashboard public. *If the Perda or SCMO fails, pause capital spending — do not buy systems into an institutional vacuum.*

### Phase 1 — Integrate & Instrument (2027 H2 – 2029)
- Akun Warga SSO live; top-10 services end-to-end digital; super-app v1 (absorbing ≥10 existing apps)
- ABT ticketing across Trans Semarang + feeders; AVL/APC data loop running; first network redesign executed
- ATCS adaptive control on 6 corridors; integrated TMC operational (traffic+CCTV+BRT+flood)
- Hydromet network ~200 sensors live; pump SCADA on all major stations; flood early-warning v1
- Waste fleet GPS + weighbridge + route optimization live; 50 TPS instrumented; bank sampah digital incentives launched
- EAM live with roads/bridges/pumps/lights registered; CV road-condition pilot; streetlight ESCO contract signed
- InSAR subsidence baseline published; deep-well metering regulation issued
- CSIRT operational; ISO 27001 certification for SCMO

**Gate 1 (end 2029):** ≥30% adult MAU on Akun Warga; complaint SLA ≥80%; flood warning lead time ≥1 hr demonstrated; BRT headway adherence ≥80% on trunk. Independent mid-term evaluation published. *(Aligns with end of the 2025–2029 roadmap and the 2030 mayoral transition — Phase 2 must be locked in RPJMD before the election cycle.)*

### Phase 2 — Optimize & Scale (2030 – 2032)
- Adaptive signals city-wide (~120 intersections) + transit signal priority; ANPR cordon analytics; smart parking in 3 districts
- Demand-responsive feeders in hill districts; park-and-ride network; e-bus pilot (1 corridor)
- Flood nowcasting v2 (radar fusion); drainage hydraulic model calibrated; pump predictive maintenance fleet-wide
- 30% diversion from landfill; RDF off-take agreement operational; commercial waste manifests enforced
- 90% services digital; life-event bundles live; AI assistant + document-AI in production across permit-heavy OPD
- EAM-driven maintenance ≥50% planned; property-intelligence PAD program at scale; 2D GIS complete → 3D model for north-coast zone
- Open data portal with ≥200 datasets; annual civic hackathon + startup procurement channel (≤Rp 1 B fast-track contracts for local SMEs/campus teams)

**Gate 2 (end 2032):** mode share ≥18%; landfill diversion ≥25%; planned maintenance ≥50%; zero preventable flood deaths for 2 consecutive wet seasons.

### Phase 3 — Lead & Sustain (2033 – 2035)
- Drainage/subsidence digital twin used for all major drainage capex decisions
- E-bus fleet ≥30% of trunk; MaaS-level integration with intercity rail and airport
- Waste: ≥30% diversion sustained; circular-economy industrial symbiosis program with Kawasan Industri
- City data services as BLUD revenue line (anonymized mobility/economic indicators for private sector)
- SNI ISO 37122 certification; Semarang positioned as ASEAN secondary-city reference for coastal-resilience smart city practice
- Refresh cycle: replatform/renew systems procured in Phase 0–1 (budgeted from the start)

---

## 5. Financing Strategy

| Source | Share (indicative) | Applied to |
|---|---|---|
| APBD Kota | 55–65% | Platform, sensors, O&M, SCMO payroll |
| APBN / Kementerian (Kominfo-Digital, PUPR, KLHK, Kemenhub BTS program) | 15–20% | BRT fleet/infrastructure, flood works, waste facilities |
| KPBU / ESCO / PPP | 10–15% | Streetlighting, parking, RDF/landfill gas, e-bus depot |
| Donor/MDB (World Bank, ADB — Semarang has 100RC/water-resilience history) | 5–10% | Resilience sensing, subsidence program, TA |
| Self-generated (PAD uplift: parking, PBB intelligence, data services, ad assets) | grows to 10%+ | Reinvested via BLUD |

**Hard budget rules:**
- Every system: 5-year TCO approved up front; O&M reserved at ~20% of capex/year.
- No vendor lock-in: city owns data + code escrow; exit/migration plan in every contract.
- 70/30 rule: ≥70% of annual smart city spend on the six domain programs and platform; ≤30% on new experiments.

---

## 6. Human Capital & Ecosystem

- **ASN digital academy:** mandatory data-literacy track for eselon III–IV; technical bootcamps (GIS, data engineering, product management) for SCMO and OPD focal points — delivered with local universities (UNDIP, Unika, UNNES, POLINES, Udinus) and industry trainers.
- **Talent pipeline:** structured internships and capstone projects on real city datasets; "Smart City Fellow" scheme placing fresh graduates in SCMO for 2-year terms at competitive (BLUD-funded) pay.
- **Local vendor ecosystem:** open APIs + small fast-track contracts deliberately grow Semarang-based SI/startup capacity, so the city is not hostage to Jakarta vendors.
- **Citizen engagement:** kelurahan-level digital literacy for elderly and informal-sector residents; co-design sessions before, not after, app launches; annual public smart city report in plain language.

## 7. Risk Register (top items)

| Risk | Likelihood | Mitigation |
|---|---|---|
| Mayoral transition 2030 deprioritizes program | High | Embed in Perda + RPJMD; Gate 1 timed before election; visible citizen-facing wins early |
| OPD resistance to data sharing | High | Perda mandate + Sekda-level escalation + KPI tied to OPD performance pay |
| Vendor lock-in / dead dashboards | High | Procurement rules in §2.2.3; code/data ownership; ≥20% O&M budgeting |
| Sensor networks degrade (theft, maintenance) | Medium-High | LoRaWAN low-cost replaceable units; maintenance contracts with local SMEs; asset tags in EAM |
| PDP breach of citizen data | Medium | UU PDP program, ISO 27001, pen-testing, data minimization, CSIRT |
| Subsidence outpaces adaptation | Medium | Sensing tied to *binding* permit decisions, not just dashboards; coordinate with national giant-sea-wall/polder programs |
| Budget shortfall in fiscal downturn | Medium | Phased gates allow graceful slowdown; self-financing programs (lighting, parking, PAD intelligence) front-loaded |

## 8. Master KPI Dashboard (headline indicators, published quarterly)

1. Public transport mode share (target 25% by 2035)
2. Peak corridor travel-time index (−20% by 2032)
3. Flood: warning lead time ≥1–3 hr; pump uptime ≥99%; affected households trend ↓
4. Waste to landfill: −30% by 2030; segregation rate ≥40%
5. Services: 90% end-to-end digital; complaint SLA ≥90%; SKM ≥85
6. Assets: ≥60% planned maintenance; average road PCI ↑
7. Akun Warga MAU ≥50% of adult residents by 2032
8. Smart city PAD contribution (parking + property intelligence + data services) ≥ Rp 150 B/yr by 2032
9. SPBE index ≥ 4.0; SNI ISO 37122 certified by 2035
