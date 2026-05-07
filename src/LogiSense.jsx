import React, { useState, useReducer, useMemo } from "react";
import {
  Anchor,
  Container,
  Ship,
  Truck,
  FileText,
  Scale,
  ShieldCheck,
  ShieldAlert,
  Clock,
  DollarSign,
  Gauge,
  Sparkles,
  Search,
  BookOpen,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  AlertTriangle,
  RefreshCw,
  Copy,
  Play,
  Zap,
  TrendingUp,
  Megaphone,
  Target,
  Layers,
  MapPin,
  Calendar,
  Database,
  Wand2,
  Trophy,
  Building2,
  PackageCheck,
  Globe,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

/* ============================================================
   KNOWLEDGE BASE (Module 3)
   ============================================================ */

const KB = {
  hs_codes: [
    { id: "HS-001", code: "2204.21.0000", desc: "Wine of fresh grapes, in containers ≤ 2L (bottled wine, e.g. Bordeaux)", mfn: 14, cepa: 0, notes: "CIQ label registration required. CEPA zero-tariff if HK-origin certificate of origin issued." },
    { id: "HS-002", code: "2208.30.0000", desc: "Whiskies, in containers ≤ 2L", mfn: 5, cepa: 0, notes: "Excise consumption tax 20% applies separately. AQSIQ label review." },
    { id: "HS-003", code: "1905.31.0000", desc: "Sweet biscuits (Japanese snacks: Pocky, Choco-Pie style)", mfn: 10, cepa: 0, notes: "GACC overseas manufacturer registration mandatory since 2022." },
    { id: "HS-004", code: "1704.90.0000", desc: "Sugar confectionery (gummies, mochi, hard candy)", mfn: 10, cepa: 0, notes: "Imported food label CIQ pre-approval. Allergen declaration required." },
    { id: "HS-005", code: "3304.99.0000", desc: "Skin-care preparations (Korean cosmetics, serums, essences)", mfn: 6.5, cepa: 0, notes: "NMPA filing required for general cosmetics; special-use cosmetics need full registration." },
    { id: "HS-006", code: "3304.10.0000", desc: "Lip make-up preparations", mfn: 10, cepa: 0, notes: "NMPA filing. Bilingual Chinese label mandatory at point of sale." },
    { id: "HS-007", code: "1901.10.0000", desc: "Infant formula and follow-on formula", mfn: 15, cepa: 0, notes: "GACC dairy facility registration; brand cap of 3 series per facility under SAMR rules." },
    { id: "HS-008", code: "9619.00.1100", desc: "Disposable infant diapers", mfn: 7.5, cepa: 0, notes: "Standard import; GB hygiene compliance label required." },
    { id: "HS-009", code: "2106.90.9090", desc: "Food preparations n.e.s. (collagen peptide drinks, marine collagen)", mfn: 12, cepa: 0, notes: "Health-food (蓝帽) registration if functional claims; otherwise treated as ordinary food." },
    { id: "HS-010", code: "2106.90.9020", desc: "Health supplement capsules and tablets", mfn: 12, cepa: 0, notes: "Blue-hat (保健食品) registration mandatory for functional positioning. CFDA dossier 12–18 months." },
    { id: "HS-011", code: "8517.13.0000", desc: "Smartphones for cellular networks", mfn: 0, cepa: 0, notes: "CCC certificate required. SRRC radio type-approval." },
    { id: "HS-012", code: "8471.30.0000", desc: "Portable digital ADP machines (laptops, tablets)", mfn: 0, cepa: 0, notes: "CCC certification mandatory. Battery UN38.3 + MSDS for air-freight." },
    { id: "HS-013", code: "8518.30.0000", desc: "Headphones and earphones (incl. wireless TWS)", mfn: 0, cepa: 0, notes: "SRRC + CCC required for wireless. Battery declaration for shipping." },
    { id: "HS-014", code: "8528.72.0000", desc: "Reception apparatus for television, color (smart TVs)", mfn: 30, cepa: 0, notes: "CCC mandatory. Energy-efficiency labelling required by NDRC." },
    { id: "HS-015", code: "6109.10.0000", desc: "T-shirts, singlets, of cotton, knitted", mfn: 14, cepa: 0, notes: "GB 18401 textile safety standard compliance + Chinese composition label." },
    { id: "HS-016", code: "6204.62.0000", desc: "Women's trousers and shorts of cotton", mfn: 16, cepa: 0, notes: "GB 18401 + bilingual care label." },
    { id: "HS-017", code: "6403.99.0000", desc: "Footwear with leather uppers, other", mfn: 10, cepa: 0, notes: "Quality inspection + Chinese-language label." },
    { id: "HS-018", code: "2309.10.0000", desc: "Dog or cat food, retail packed", mfn: 4, cepa: 0, notes: "GACC pet-food facility registration mandatory; ingredient ratio declaration." },
    { id: "HS-019", code: "0901.21.0000", desc: "Coffee, roasted, not decaffeinated", mfn: 8, cepa: 0, notes: "Plant-quarantine inspection; lot traceability required." },
    { id: "HS-020", code: "2202.99.0000", desc: "Non-alcoholic beverages n.e.s. (functional drinks, plant-based)", mfn: 35, cepa: 0, notes: "High MFN — CEPA-origin route or CBEC channel strongly preferred." },
    { id: "HS-021", code: "9503.00.0000", desc: "Toys, dolls, puzzles for children", mfn: 0, cepa: 0, notes: "CCC required for electric/electronic toys. EN71/GB 6675 safety dossier." },
    { id: "HS-022", code: "3924.10.0000", desc: "Tableware and kitchenware of plastics", mfn: 6.5, cepa: 0, notes: "Food-contact migration testing per GB 4806 series." },
    { id: "HS-023", code: "9018.90.0000", desc: "Other medical instruments and appliances (incl. some wellness devices)", mfn: 4, cepa: 0, notes: "NMPA medical-device classification I/II/III determines registration burden." },
    { id: "HS-024", code: "3306.10.0000", desc: "Dentifrices (toothpaste)", mfn: 10, cepa: 0, notes: "Reclassified as cosmetic since 2023; NMPA filing required." },
    { id: "HS-025", code: "0406.90.0000", desc: "Other cheeses (hard, blue, processed)", mfn: 12, cepa: 0, notes: "GACC dairy plant registration; cold-chain documentation mandatory." },
  ],
  crossings: [
    // Lok Ma Chau
    { id: "CR-LMC-MON-1", crossing: "Lok Ma Chau", weekday: "Monday", bucket: "00-06", wait_min: 18 },
    { id: "CR-LMC-MON-2", crossing: "Lok Ma Chau", weekday: "Monday", bucket: "06-12", wait_min: 95 },
    { id: "CR-LMC-MON-3", crossing: "Lok Ma Chau", weekday: "Monday", bucket: "12-18", wait_min: 75 },
    { id: "CR-LMC-MON-4", crossing: "Lok Ma Chau", weekday: "Monday", bucket: "18-24", wait_min: 40 },
    { id: "CR-LMC-TUE-1", crossing: "Lok Ma Chau", weekday: "Tuesday", bucket: "00-06", wait_min: 15 },
    { id: "CR-LMC-TUE-2", crossing: "Lok Ma Chau", weekday: "Tuesday", bucket: "06-12", wait_min: 70 },
    { id: "CR-LMC-TUE-3", crossing: "Lok Ma Chau", weekday: "Tuesday", bucket: "12-18", wait_min: 60 },
    { id: "CR-LMC-TUE-4", crossing: "Lok Ma Chau", weekday: "Tuesday", bucket: "18-24", wait_min: 35 },
    { id: "CR-LMC-FRI-1", crossing: "Lok Ma Chau", weekday: "Friday", bucket: "00-06", wait_min: 22 },
    { id: "CR-LMC-FRI-2", crossing: "Lok Ma Chau", weekday: "Friday", bucket: "06-12", wait_min: 110 },
    { id: "CR-LMC-FRI-3", crossing: "Lok Ma Chau", weekday: "Friday", bucket: "12-18", wait_min: 130 },
    { id: "CR-LMC-FRI-4", crossing: "Lok Ma Chau", weekday: "Friday", bucket: "18-24", wait_min: 80 },
    // Shenzhen Bay
    { id: "CR-SZB-MON-1", crossing: "Shenzhen Bay", weekday: "Monday", bucket: "00-06", wait_min: 12 },
    { id: "CR-SZB-MON-2", crossing: "Shenzhen Bay", weekday: "Monday", bucket: "06-12", wait_min: 55 },
    { id: "CR-SZB-MON-3", crossing: "Shenzhen Bay", weekday: "Monday", bucket: "12-18", wait_min: 45 },
    { id: "CR-SZB-MON-4", crossing: "Shenzhen Bay", weekday: "Monday", bucket: "18-24", wait_min: 25 },
    { id: "CR-SZB-TUE-1", crossing: "Shenzhen Bay", weekday: "Tuesday", bucket: "00-06", wait_min: 10 },
    { id: "CR-SZB-TUE-2", crossing: "Shenzhen Bay", weekday: "Tuesday", bucket: "06-12", wait_min: 40 },
    { id: "CR-SZB-TUE-3", crossing: "Shenzhen Bay", weekday: "Tuesday", bucket: "12-18", wait_min: 35 },
    { id: "CR-SZB-TUE-4", crossing: "Shenzhen Bay", weekday: "Tuesday", bucket: "18-24", wait_min: 20 },
    { id: "CR-SZB-FRI-1", crossing: "Shenzhen Bay", weekday: "Friday", bucket: "00-06", wait_min: 15 },
    { id: "CR-SZB-FRI-2", crossing: "Shenzhen Bay", weekday: "Friday", bucket: "06-12", wait_min: 70 },
    { id: "CR-SZB-FRI-3", crossing: "Shenzhen Bay", weekday: "Friday", bucket: "12-18", wait_min: 90 },
    { id: "CR-SZB-FRI-4", crossing: "Shenzhen Bay", weekday: "Friday", bucket: "18-24", wait_min: 50 },
    // Huanggang
    { id: "CR-HGG-MON-1", crossing: "Huanggang", weekday: "Monday", bucket: "00-06", wait_min: 25 },
    { id: "CR-HGG-MON-2", crossing: "Huanggang", weekday: "Monday", bucket: "06-12", wait_min: 130 },
    { id: "CR-HGG-MON-3", crossing: "Huanggang", weekday: "Monday", bucket: "12-18", wait_min: 110 },
    { id: "CR-HGG-MON-4", crossing: "Huanggang", weekday: "Monday", bucket: "18-24", wait_min: 60 },
    { id: "CR-HGG-TUE-2", crossing: "Huanggang", weekday: "Tuesday", bucket: "06-12", wait_min: 100 },
    { id: "CR-HGG-TUE-3", crossing: "Huanggang", weekday: "Tuesday", bucket: "12-18", wait_min: 85 },
  ],
  hkia: [
    { id: "HKIA-01", category: "Live & perishable", terminal: "HKIA SuperTerminal 1 — Cool Chain Centre", processing_min: 90, notes: "Dedicated 0–4 °C and -20 °C zones. Pharma/seafood priority lane." },
    { id: "HKIA-02", category: "Pharma cold chain", terminal: "HKIA SuperTerminal 1 — Pharma Handling Centre", processing_min: 75, notes: "CEIV Pharma certified. Time-temperature logger handover at airside." },
    { id: "HKIA-03", category: "General electronics — Category 1 (low-value, no battery)", terminal: "HKIA SuperTerminal 1 — Express Cargo", processing_min: 45, notes: "X-ray screening + manifest match only." },
    { id: "HKIA-04", category: "General electronics — Category 2 (lithium-battery, smartphones, laptops)", terminal: "HKIA SuperTerminal 1 — Dangerous Goods Annex", processing_min: 180, notes: "UN38.3 test summary + MSDS + Section II IATA dec required. Average 3 hours including PI967/970 packaging audit." },
    { id: "HKIA-05", category: "General electronics — Category 3 (large appliances)", terminal: "HKIA SuperTerminal 1 — Heavy Cargo Bay", processing_min: 150, notes: "Palletised acceptance only; CCC documentation upfront." },
    { id: "HKIA-06", category: "Hazardous goods (DG Class 3, 8)", terminal: "HKIA SuperTerminal 1 — Dangerous Goods Annex", processing_min: 240, notes: "DGR audit + segregated storage. Booking confirmation required 24h ahead." },
    { id: "HKIA-07", category: "Standard general cargo", terminal: "HKIA SuperTerminal 1 — Main Cargo Hall", processing_min: 60, notes: "Standard manifest + AWB acceptance window 6h before flight." },
    { id: "HKIA-08", category: "Live animals", terminal: "HKIA SuperTerminal 1 — Animal Handling Centre", processing_min: 120, notes: "AFCD permit + IATA LAR compliance." },
    { id: "HKIA-09", category: "High-value (jewellery, art)", terminal: "HKIA SuperTerminal 1 — Valuables Vault", processing_min: 100, notes: "Dual-custody escort; insurance manifest pre-clearance." },
    { id: "HKIA-10", category: "E-commerce parcels (B2C consolidated)", terminal: "HKIA SuperTerminal 1 — E-commerce Hub", processing_min: 50, notes: "Pre-clearance under HK Customs Authorised Economic Operator scheme; CBEC manifest pre-lodged." },
  ],
  circulars: [
    { id: "CIR-2025-08", title: "GACC Decree 256 — Updated overseas food manufacturer registration scope", date: "2025-04-12", summary: "Expands mandatory registration to include adjunct food categories (collagen drinks, plant-based dairy). Existing registrants must re-validate by Q3 2026.", affects: ["Health Supplements", "Wine & Spirits", "Japanese Snacks", "Maternal & Infant"] },
    { id: "CIR-2025-11", title: "NMPA cosmetic efficacy claim substantiation tightened", date: "2025-06-30", summary: "All efficacy claims (whitening, anti-aging) must be backed by registered testing dossier; cross-border e-commerce stock must carry harmonized labels by 2026-Q2.", affects: ["Korean Cosmetics"] },
    { id: "CIR-2025-19", title: "Customs single-window upgrade for CBEC Form 1210 declarations", date: "2025-09-01", summary: "New API spec for cross-border B2C parcels via comprehensive pilot zones. Manifest pre-lodgement window shortened from 6h to 2h prior to arrival.", affects: ["Japanese Snacks", "Korean Cosmetics", "Maternal & Infant", "Apparel"] },
    { id: "CIR-2025-22", title: "GBA fast-lane pilot — 'Single Declaration, Joint Inspection' at Shenzhen Bay", date: "2025-10-15", summary: "Qualifying HK-origin shipments with CEPA Form CO can clear in under 30 minutes during off-peak windows. Pilot extended through 2026.", affects: ["Wine & Spirits", "Health Supplements", "Consumer Electronics"] },
    { id: "CIR-2026-02", title: "MFN tariff cut on selected pet-food categories", date: "2026-01-01", summary: "Annual provisional duty rate for premium dry pet-food cut from 4% to 2% under MOST-FAVORED tariff list 2026.", affects: ["Pet Food"] },
    { id: "CIR-2026-04", title: "CBEC positive list expansion — 53 new SKU categories added", date: "2026-02-20", summary: "New positive-list HS codes include functional beverages, electric toothbrushes, premium pet wet-food. Tax preferential rates (cross-border integrated tax) apply.", affects: ["Health Supplements", "Pet Food", "Consumer Electronics"] },
    { id: "CIR-2026-06", title: "AQSIQ wine label review — phased digital filing rollout", date: "2026-03-10", summary: "Bottled wine importers in GBA can use digital pre-filing portal; cuts label-review queue by ~40%. Bordeaux AOC certificates accepted as supporting documents.", affects: ["Wine & Spirits"] },
    { id: "CIR-2026-08", title: "RMB 800 CBEC per-order ceiling review pending", date: "2026-04-05", summary: "MOFCOM consultation paper on raising CBEC per-order ceiling above RMB 800. No change in force yet — current threshold remains binding for tax-favored treatment.", affects: ["Korean Cosmetics", "Japanese Snacks", "Apparel", "Health Supplements"] },
  ],
  trade_stats: [
    { id: "TS-01", category: "Electrical machinery (HS 85)", value_hkd_bn: 1820, share_pct: 41.2, yoy_pct: 3.8 },
    { id: "TS-02", category: "Machinery & mechanical appliances (HS 84)", value_hkd_bn: 720, share_pct: 16.3, yoy_pct: 2.1 },
    { id: "TS-03", category: "Pearls, precious stones, jewellery (HS 71)", value_hkd_bn: 410, share_pct: 9.3, yoy_pct: 7.5 },
    { id: "TS-04", category: "Optical, photographic, medical (HS 90)", value_hkd_bn: 290, share_pct: 6.6, yoy_pct: 4.2 },
    { id: "TS-05", category: "Plastics & articles thereof (HS 39)", value_hkd_bn: 95, share_pct: 2.2, yoy_pct: -0.5 },
    { id: "TS-06", category: "Beverages, spirits & vinegar (HS 22)", value_hkd_bn: 78, share_pct: 1.8, yoy_pct: 11.2 },
    { id: "TS-07", category: "Cosmetics & essential oils (HS 33)", value_hkd_bn: 64, share_pct: 1.5, yoy_pct: 9.8 },
    { id: "TS-08", category: "Pharmaceutical products (HS 30)", value_hkd_bn: 58, share_pct: 1.3, yoy_pct: 6.4 },
    { id: "TS-09", category: "Articles of apparel, knitted (HS 61)", value_hkd_bn: 49, share_pct: 1.1, yoy_pct: -2.1 },
    { id: "TS-10", category: "Preparations of cereals (HS 19)", value_hkd_bn: 32, share_pct: 0.7, yoy_pct: 5.5 },
  ],
};

/* ============================================================
   GAME STAGES (Module 1)
   ============================================================ */

const GAME_STAGES = [
  {
    id: 1,
    title: "Origin & Documentation",
    subtitle: "Kwai Chung Container Terminal — paperwork before the box leaves the yard",
    icon: FileText,
    decisions: [
      {
        id: "1A",
        label: "Master B/L with consolidated HS code",
        details: "Group all 1,200 bottles under generic HS 2204 'Wines'. Fast paperwork, single line item.",
        time: 4, cost: 2200, risk: 4,
        edu: {
          title: "HS Code Granularity",
          body: "Chinese Customs treats bottled wine ≤ 2L under HS 2204.21.0000 specifically. Declaring at the 4-digit chapter level rather than the 10-digit subheading is the single most common audit trigger and frequently downgrades a shipment from green to yellow channel.",
        },
      },
      {
        id: "1B",
        label: "House B/L with detailed HS 2204.21.0000",
        details: "Issue a House Bill of Lading with item-level detail and a CEPA-eligible Certificate of Origin from HK TID.",
        time: 6, cost: 3100, risk: 1,
        edu: {
          title: "CEPA Certificate of Origin",
          body: "Goods substantially transformed in Hong Kong — including bottling, blending, and labelling that meets the CEPA rules of origin — qualify for zero-tariff entry into Mainland China. The CO must be issued by the HK Trade and Industry Department before export and presented at the Form 1110 declaration.",
        },
      },
      {
        id: "1C",
        label: "Sea Waybill, no CEPA paperwork",
        details: "Ship under a non-negotiable Sea Waybill, skip CEPA documentation, declare under Standard MFN.",
        time: 3, cost: 1500, risk: 6,
        edu: {
          title: "Sea Waybill vs Bill of Lading",
          body: "A Sea Waybill is faster and non-negotiable but does not by itself disqualify CEPA — the missing piece here is the Certificate of Origin. Without CEPA Form CO you face the 14% MFN duty plus 13% VAT, materially eroding margin on bottled wine.",
        },
      },
    ],
  },
  {
    id: 2,
    title: "HK Pre-clearance",
    subtitle: "Hong Kong export formalities before crossing into the Mainland",
    icon: Ship,
    decisions: [
      {
        id: "2A",
        label: "Full export declaration via TID",
        details: "Lodge a TDEC (Trade Declaration) with Hong Kong Trade and Industry Department within 14 days of export. Full audit trail.",
        time: 3, cost: 800, risk: 1,
        edu: {
          title: "Hong Kong Trade Declarations",
          body: "Hong Kong is a free port — there are no import or export duties — but a TDEC must still be lodged for statistical purposes within 14 days of shipment. Compliance here strengthens your audit posture downstream and is essential for AEO status.",
        },
      },
      {
        id: "2B",
        label: "Transshipment exemption",
        details: "Treat the consignment as in-transit cargo never legally entering HK commerce. No TDEC needed if the seal is unbroken.",
        time: 1, cost: 200, risk: 3,
        edu: {
          title: "Transshipment vs Re-export",
          body: "Transshipment cargo passes through HK under continuous customs control with seals unbroken — no TDEC or import/export declarations needed. Re-export cargo is goods that have legally entered HK and are then sent abroad. Misclassifying re-export as transshipment is a frequent compliance failure.",
        },
      },
    ],
  },
  {
    id: 3,
    title: "Crossing Choice",
    subtitle: "Three land crossings into Shenzhen — each with different cargo profiles",
    icon: Truck,
    decisions: [
      {
        id: "3A",
        label: "Lok Ma Chau (24/7 cargo)",
        details: "Round-the-clock cargo lanes. Highest volume for goods, but morning and Friday peaks are brutal.",
        time: 7, cost: 1800, risk: 3,
        edu: {
          title: "Lok Ma Chau",
          body: "Lok Ma Chau is the workhorse cargo crossing with 24/7 cargo lanes. Off-peak windows (00:00–06:00) average under 25 minutes; Friday afternoons regularly exceed 2 hours. Most freight forwarders default here for general cargo into the Greater Bay Area.",
        },
      },
      {
        id: "3B",
        label: "Shenzhen Bay (smoother, longer)",
        details: "Newer crossing with co-located inspection. Lower wait variance but adds ~40 km to Guangzhou-bound trucking.",
        time: 8, cost: 2400, risk: 2,
        edu: {
          title: "Shenzhen Bay",
          body: "Shenzhen Bay uses a 'one stop, two checks' co-located model — HK and Mainland inspectors share one facility, cutting handoff time. Wait variance is dramatically lower but the bridge lands further west, adding road-time to most Guangzhou destinations.",
        },
      },
      {
        id: "3C",
        label: "Huanggang (passenger-heavy)",
        details: "Historically the busiest crossing but now passenger-skewed after the 2023 redevelopment. Slow for goods.",
        time: 9, cost: 1600, risk: 5,
        edu: {
          title: "Huanggang",
          body: "Since the 2023 re-engineering, Huanggang has shifted toward passenger throughput, with cargo lanes deprioritised. It remains usable for freight but typical wait times for goods exceed Shenzhen Bay by 30–60 minutes during business hours.",
        },
      },
    ],
  },
  {
    id: 4,
    title: "Mainland Customs Declaration",
    subtitle: "Form 1110 channel selection — this is where margin is made or lost",
    icon: Scale,
    decisions: [
      {
        id: "4A",
        label: "CEPA preferential (Form 1110 + CEPA CO)",
        details: "Declare HK origin under CEPA. Zero tariff on qualifying wine; pay 13% VAT and 10% consumption tax only.",
        time: 5, cost: 4200, risk: 2,
        edu: {
          title: "CEPA Preferential Treatment",
          body: "The Mainland and Hong Kong Closer Economic Partnership Arrangement (CEPA) eliminates tariffs on virtually all qualifying HK-origin goods. For bottled wine that meets the substantial-transformation rule (e.g. bottled and labelled in HK), this is the highest-margin channel — VAT and consumption tax still apply.",
        },
      },
      {
        id: "4B",
        label: "Standard MFN under Form 1110",
        details: "File a normal Inbound Goods Declaration with no preferential treatment. Pay 14% MFN + 13% VAT + 10% consumption tax.",
        time: 4, cost: 6800, risk: 1,
        edu: {
          title: "China Customs Form 1110",
          body: "Form 1110 is the standard Inbound Goods Declaration — the primary import filing for B2B consignments. Key fields: declared HS code, CIF value, country of origin, consignee, intended use, and inspection-relevant attributes. Filed by the consignee or licensed customs broker.",
        },
      },
      {
        id: "4C",
        label: "Bonded split via CBEC pilot zone",
        details: "Land the cargo in a Qianhai bonded warehouse, then split into RMB ≤ 800 B2C orders for tax-favored CBEC release.",
        time: 8, cost: 3600, risk: 5,
        edu: {
          title: "RMB 800 CBEC Threshold",
          body: "Under the Cross-Border E-Commerce pilot, individual orders ≤ RMB 800 (annual cap RMB 26,000 per consumer) get a tax-favored 'cross-border integrated tax' rate (~9.1% for most goods) instead of full duty + VAT + consumption tax. Splitting B2B wine into B2C parcels is mechanically possible but daigou-adjacent and triggers SAMR scrutiny.",
        },
      },
    ],
  },
  {
    id: 5,
    title: "Inspection & Release",
    subtitle: "Risk-based channel assignment — the algorithm decides, not you",
    icon: ShieldCheck,
    isRandom: true,
    decisions: [],
  },
  {
    id: 6,
    title: "Last-Mile to Guangzhou",
    subtitle: "From Shenzhen border to bonded warehouse in Guangzhou",
    icon: PackageCheck,
    decisions: [
      {
        id: "6A",
        label: "SF Express bonded handoff",
        details: "Premium logistics partner with bonded-vehicle license. Direct delivery to Nansha bonded warehouse, no commingling.",
        time: 3, cost: 5200, risk: 1,
        edu: {
          title: "Bonded Warehouses",
          body: "A bonded warehouse keeps imported goods in a duty-suspended state until the importer chooses to release them into Mainland commerce. For wine, this is invaluable — it allows you to draw down inventory in line with sales without tying up duty cash on day one.",
        },
      },
      {
        id: "6B",
        label: "Local 3PL, duty-paid handoff",
        details: "Standard 3PL truck. Goods enter as duty-paid, no further customs control.",
        time: 4, cost: 3000, risk: 2,
        edu: {
          title: "Duty-Paid Handoff",
          body: "Once duties are paid and the goods are released from customs control, they enter Chinese commerce as 'duty-paid'. You lose the working-capital benefit of the bonded warehouse but gain operational simplicity — useful when sell-through is fast.",
        },
      },
      {
        id: "6C",
        label: "Mixed daigou-style courier (China Post mass)",
        details: "Disaggregate into individual courier parcels addressed to private buyers. Minimum cost, maximum risk.",
        time: 6, cost: 1800, risk: 9,
        edu: {
          title: "Daigou and Personal Exemptions",
          body: "Inbound passengers may bring goods up to RMB 5,000 personal value duty-free. Daigou ('代购') traders historically abuse this by aggregating commercial volumes into apparently-personal parcels. Since 2018 e-commerce reforms and the 2023 CBEC tightening, this is treated as smuggling when commercial intent is evident.",
        },
      },
    ],
  },
];

const BASELINE = { time: 28, cost: 16800, risk: 3 };

/* ============================================================
   UI HELPERS
   ============================================================ */

const Pill = ({ tone = "amber", children }) => {
  const toneClass = {
    amber: "bg-amber-400 text-slate-900",
    slate: "bg-slate-700 text-slate-100",
    red: "bg-red-500 text-white",
    green: "bg-emerald-500 text-white",
    blue: "bg-sky-500 text-white",
  }[tone];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${toneClass}`}>
      {children}
    </span>
  );
};

const SectionTitle = ({ icon: Icon, title, sub }) => (
  <div className="flex items-start gap-3 mb-4">
    {Icon && (
      <div className="bg-amber-400 text-slate-900 rounded-lg p-2 mt-0.5">
        <Icon size={20} />
      </div>
    )}
    <div>
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      {sub && <p className="text-sm text-slate-500 mt-0.5">{sub}</p>}
    </div>
  </div>
);

const RouteSVG = ({ stops, active }) => (
  <svg viewBox="0 0 600 60" className="w-full h-12">
    <line x1="40" y1="30" x2="560" y2="30" stroke="#475569" strokeWidth="2" strokeDasharray="6 4" />
    {stops.map((s, i) => {
      const x = 40 + (i * 520) / (stops.length - 1);
      const isActive = i <= active;
      return (
        <g key={s}>
          <circle cx={x} cy={30} r={isActive ? 9 : 6} fill={isActive ? "#fbbf24" : "#334155"} stroke={isActive ? "#fde68a" : "#475569"} strokeWidth="2" />
          <text x={x} y={54} textAnchor="middle" fill={isActive ? "#f8fafc" : "#94a3b8"} fontSize="10" fontWeight={isActive ? "700" : "500"}>
            {s}
          </text>
        </g>
      );
    })}
  </svg>
);

/* ============================================================
   MODULE 1 — THE BORDER RUSH
   ============================================================ */

function GameModule({ onComplete }) {
  const initialState = {
    stage: 0,
    kpis: { time: 0, cost: 0, risk: 0 },
    history: [],
    eduCard: null,
    inspection: null,
    finished: false,
  };

  const [state, dispatch] = useReducer((s, action) => {
    switch (action.type) {
      case "decision": {
        const d = action.decision;
        return {
          ...s,
          kpis: {
            time: s.kpis.time + d.time,
            cost: s.kpis.cost + d.cost,
            risk: Math.min(10, s.kpis.risk + d.risk),
          },
          history: [...s.history, { stageId: action.stageId, decision: d }],
          eduCard: d.edu,
        };
      }
      case "advance": {
        const nextStage = s.stage + 1;
        // If next stage is the random inspection
        if (GAME_STAGES[nextStage] && GAME_STAGES[nextStage].isRandom) {
          const r = s.kpis.risk;
          let inspectionResult;
          if (r <= 3) {
            inspectionResult = { channel: "Green", time: 1, cost: 0, risk: 0, edu: { title: "Risk-Based Inspection — Green Channel", body: "China Customs operates a three-channel risk model. Green channel means automated release with no document or physical check. Reserved for trusted consignees, low-risk HS codes, and clean compliance histories." } };
          } else if (r <= 6) {
            inspectionResult = { channel: "Yellow", time: 4, cost: 800, risk: 1, edu: { title: "Risk-Based Inspection — Yellow Channel", body: "Yellow channel triggers a paper-document check: customs reviews the Form 1110 entries, the CEPA CO, the commercial invoice, and supporting permits but does not physically open cargo. Typical resolution within 4 hours." } };
          } else {
            inspectionResult = { channel: "Red", time: 18, cost: 4500, risk: 2, edu: { title: "Risk-Based Inspection — Red Channel", body: "Red channel is full physical inspection. Containers are de-vanned, samples drawn, and labels physically checked against the manifest. For wine, this typically adds a full day plus the cost of bonded labour, plus a 'high risk' flag on future declarations." } };
          }
          return {
            ...s,
            stage: nextStage,
            inspection: inspectionResult,
            kpis: {
              time: s.kpis.time + inspectionResult.time,
              cost: s.kpis.cost + inspectionResult.cost,
              risk: Math.min(10, s.kpis.risk + inspectionResult.risk),
            },
            history: [...s.history, { stageId: nextStage + 1, decision: { id: "5-AUTO", label: `${inspectionResult.channel} Channel`, details: "Automated risk-based assignment" } }],
            eduCard: inspectionResult.edu,
          };
        }
        return { ...s, stage: nextStage, eduCard: null };
      }
      case "finish":
        return { ...s, finished: true, eduCard: null };
      case "reset":
        return initialState;
      default:
        return s;
    }
  }, initialState);

  const stage = GAME_STAGES[state.stage];

  const generateDebrief = () => {
    const { time, cost, risk } = state.kpis;
    const usedCEPA = state.history.some((h) => h.decision.id === "4A" || h.decision.id === "1B");
    const usedDaigou = state.history.some((h) => h.decision.id === "6C" || h.decision.id === "4C");
    const lines = [];
    if (cost <= BASELINE.cost && time <= BASELINE.time + 4) lines.push("You ran a cost-and-time efficient lane that the baseline operator would respect.");
    else if (cost > BASELINE.cost * 1.2) lines.push("Your landed cost ran significantly above the industry baseline — likely a tariff-channel selection issue.");
    else lines.push("Your run was broadly in line with the industry baseline.");
    if (usedCEPA) lines.push("Routing through CEPA preferential treatment was the correct margin call for HK-bottled wine.");
    if (usedDaigou) lines.push("Splitting commercial wine volume into RMB 800 CBEC parcels or daigou-style courier is high-yield but exposes you to SAMR enforcement — long-term not defensible.");
    if (risk >= 7) lines.push("Compliance risk score crossed into the red — expect future shipments to be auto-flagged into yellow or red inspection channel.");
    return lines.join(" ");
  };

  if (state.finished) {
    const debrief = generateDebrief();
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <Trophy className="text-amber-400" size={32} />
          <h2 className="text-2xl font-bold text-slate-900">Shipment Debrief</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <ScoreCard label="Total Time" yours={`${state.kpis.time}h`} baseline={`${BASELINE.time}h`} better={state.kpis.time <= BASELINE.time} icon={Clock} />
          <ScoreCard label="Total Cost" yours={`HKD ${state.kpis.cost.toLocaleString()}`} baseline={`HKD ${BASELINE.cost.toLocaleString()}`} better={state.kpis.cost <= BASELINE.cost} icon={DollarSign} />
          <ScoreCard label="Compliance Risk" yours={`${state.kpis.risk}/10`} baseline={`${BASELINE.risk}/10`} better={state.kpis.risk <= BASELINE.risk} icon={Gauge} />
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 mb-6">
          <h3 className="font-bold text-slate-900 mb-2">Debrief</h3>
          <p className="text-slate-700 leading-relaxed">{debrief}</p>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-slate-900 mb-3">Decision Trail</h3>
          <ol className="space-y-2">
            {state.history.map((h, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="bg-amber-400 text-slate-900 rounded-full w-6 h-6 flex items-center justify-center font-bold flex-shrink-0">{i + 1}</span>
                <span className="text-slate-700"><span className="font-semibold">Stage {h.stageId}:</span> {h.decision.label}</span>
              </li>
            ))}
          </ol>
        </div>

        <button
          onClick={() => { dispatch({ type: "reset" }); onComplete && onComplete(); }}
          className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-6 py-3 rounded-lg flex items-center gap-2"
        >
          <RefreshCw size={18} /> Replay Shipment
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-slate-100 rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-amber-400 text-xs uppercase tracking-wider font-semibold mb-1">Scenario</p>
            <h2 className="text-2xl font-bold">The Border Rush</h2>
            <p className="text-slate-300 mt-1">1,200 bottles of Bordeaux — Kwai Chung Container Terminal → Guangzhou bonded warehouse</p>
          </div>
          <div className="flex gap-3">
            <KpiBadge icon={Clock} label="Time" value={`${state.kpis.time}h`} />
            <KpiBadge icon={DollarSign} label="Cost" value={`HKD ${state.kpis.cost.toLocaleString()}`} />
            <KpiBadge icon={Gauge} label="Risk" value={`${state.kpis.risk}/10`} />
          </div>
        </div>
        <RouteSVG stops={["HK Origin", "Pre-clear", "Crossing", "Form 1110", "Inspect", "Last-mile"]} active={state.stage} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-slate-900 text-amber-400 px-3 py-1 rounded-md text-xs font-bold">STAGE {stage.id} of 6</span>
            <stage.icon className="text-slate-700" size={20} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-1">{stage.title}</h3>
          <p className="text-sm text-slate-500 mb-5">{stage.subtitle}</p>

          {stage.isRandom ? (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="text-amber-600" size={18} />
                <span className="font-bold text-slate-900">Inspection assignment in progress…</span>
              </div>
              <p className="text-slate-700 text-sm mb-4">China Customs uses a risk-based three-channel model. Your prior decisions accumulated <span className="font-bold">{state.kpis.risk}/10</span> compliance risk. The system will assign Green, Yellow, or Red.</p>
              <button
                onClick={() => dispatch({ type: "advance" })}
                className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-5 py-2 rounded-lg"
              >
                Run Inspection
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {stage.decisions.map((d) => {
                const taken = state.history.some((h) => h.decision.id === d.id);
                return (
                  <button
                    key={d.id}
                    disabled={taken || state.history.some((h) => h.stageId === stage.id)}
                    onClick={() => dispatch({ type: "decision", decision: d, stageId: stage.id })}
                    className="w-full text-left border border-slate-200 hover:border-amber-400 rounded-lg p-4 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-slate-200"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="font-semibold text-slate-900 mb-1">{d.label}</div>
                        <div className="text-sm text-slate-600">{d.details}</div>
                      </div>
                      <div className="flex flex-col items-end gap-1 text-xs flex-shrink-0">
                        <span className="text-slate-700"><span className="font-mono">+{d.time}h</span></span>
                        <span className="text-slate-700"><span className="font-mono">+HKD {d.cost.toLocaleString()}</span></span>
                        <span className="text-slate-700"><span className="font-mono">+{d.risk} risk</span></span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {state.history.some((h) => h.stageId === stage.id) && !stage.isRandom && (
            <button
              onClick={() => state.stage === GAME_STAGES.length - 1 ? dispatch({ type: "finish" }) : dispatch({ type: "advance" })}
              className="mt-5 bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2 rounded-lg flex items-center gap-2"
            >
              {state.stage === GAME_STAGES.length - 1 ? "See Debrief" : "Continue"} <ChevronRight size={16} />
            </button>
          )}
          {stage.isRandom && state.inspection && (
            <button
              onClick={() => dispatch({ type: "advance" })}
              className="mt-5 bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2 rounded-lg flex items-center gap-2"
            >
              Continue to Last-Mile <ChevronRight size={16} />
            </button>
          )}
        </div>

        <div className="bg-slate-900 text-slate-100 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="text-amber-400" size={18} />
            <h3 className="font-bold">Educational Card</h3>
          </div>
          {state.eduCard ? (
            <div>
              <h4 className="text-amber-400 font-semibold mb-2">{state.eduCard.title}</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{state.eduCard.body}</p>
            </div>
          ) : (
            <p className="text-slate-400 text-sm italic">Make a decision to surface the underlying customs rule.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const ScoreCard = ({ label, yours, baseline, better, icon: Icon }) => (
  <div className={`rounded-lg border p-4 ${better ? "border-emerald-500 bg-emerald-50" : "border-amber-400 bg-amber-50"}`}>
    <div className="flex items-center justify-between mb-2">
      <Icon className={better ? "text-emerald-600" : "text-amber-600"} size={20} />
      {better ? <Pill tone="green">Beat baseline</Pill> : <Pill tone="amber">Above baseline</Pill>}
    </div>
    <div className="text-xs text-slate-500 uppercase tracking-wider">{label}</div>
    <div className="text-2xl font-bold text-slate-900 mt-1">{yours}</div>
    <div className="text-xs text-slate-500 mt-1">Industry baseline: {baseline}</div>
  </div>
);

const KpiBadge = ({ icon: Icon, label, value }) => (
  <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2">
    <div className="flex items-center gap-1.5 text-amber-400 text-xs uppercase tracking-wider">
      <Icon size={12} /> {label}
    </div>
    <div className="font-bold text-slate-100 text-sm mt-0.5">{value}</div>
  </div>
);

/* ============================================================
   MODULE 2 — STRATEGY AGENT
   ============================================================ */

const PRODUCT_OPTIONS = ["Wine & Spirits", "Japanese Snacks", "Korean Cosmetics", "Maternal & Infant", "Health Supplements", "Consumer Electronics", "Apparel", "Pet Food"];
const WAREHOUSE_OPTIONS = ["Kwai Chung Container Terminal", "Tsing Yi", "HKIA SuperTerminal 1", "Tuen Mun River Trade"];
const ZONE_OPTIONS = ["Greater Bay Area", "Yangtze River Delta", "Bohai Rim"];

function stripJSON(text) {
  let t = text.trim();
  t = t.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "");
  const first = t.indexOf("{");
  const last = t.lastIndexOf("}");
  if (first > -1 && last > first) t = t.slice(first, last + 1);
  return t;
}

async function callClaude(prompt) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("Missing VITE_ANTHROPIC_API_KEY — set it in .env.local and restart `npm run dev`.");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-5",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();
  return data.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
}

function StrategyAgent({ onGenerated }) {
  const [form, setForm] = useState({
    product: "Wine & Spirits",
    warehouse: "Kwai Chung Container Terminal",
    zone: "Greater Bay Area",
    segment: "",
    volume: 10000,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const fillSample = () => setForm({
    product: "Japanese Snacks",
    warehouse: "Tsing Yi",
    zone: "Greater Bay Area",
    segment: "Young moms in Shenzhen, ages 28–38, Tmall Global active buyers",
    volume: 50000,
  });

  const generate = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    const prompt = `You are a senior cross-border e-commerce strategist advising an SME shipping from Hong Kong into Mainland China. Build a tariff and marketing strategy for the following input:

Product category: ${form.product}
Origin warehouse: ${form.warehouse}
Destination zone: ${form.zone}
Target customer segment: ${form.segment}
Monthly volume estimate: ${form.volume} units

Consider: CEPA preferential treatment for HK-origin goods, the RMB 800 cross-border e-commerce per-order ceiling under the CBEC pilot, daigou enforcement risk, and the destination zone's consumer profile. If the destination is Greater Bay Area, anchor marketing in Shenzhen / Guangzhou contexts.

Return ONLY valid JSON. No markdown fences, no preamble, no commentary. Use this exact shape:

{
  "tariff_strategy": {
    "recommended_channel": "string — e.g. CEPA preferential, Standard MFN, CBEC bonded, mixed",
    "rationale": "2-3 sentence justification",
    "expected_effective_duty_pct": number
  },
  "shipment_splitting": {
    "under_threshold": "string — strategy for orders ≤ RMB 800",
    "over_threshold": "string — strategy for orders > RMB 800",
    "threshold_rmb": 800
  },
  "risk_flags": ["string", "string", "string"],
  "marketing_brief": {
    "headline": "string",
    "ad_angles": ["string", "string", "string"],
    "target_persona": "string",
    "primary_cta": "string"
  }
}`;
    try {
      const text = await callClaude(prompt);
      const parsed = JSON.parse(stripJSON(text));
      setResult(parsed);
      onGenerated && onGenerated();
    } catch (e) {
      setError(e.message || "Failed to parse response");
    } finally {
      setLoading(false);
    }
  };

  const copyMarkdown = () => {
    if (!result) return;
    const md = `# LogiSense Strategy Brief — ${form.product}

## Tariff Strategy
- **Recommended channel:** ${result.tariff_strategy.recommended_channel}
- **Expected effective duty:** ${result.tariff_strategy.expected_effective_duty_pct}%
- **Rationale:** ${result.tariff_strategy.rationale}

## Shipment Splitting (RMB ${result.shipment_splitting.threshold_rmb} threshold)
- **Under threshold:** ${result.shipment_splitting.under_threshold}
- **Over threshold:** ${result.shipment_splitting.over_threshold}

## Risk Flags
${result.risk_flags.map((r) => `- ${r}`).join("\n")}

## Marketing Brief
- **Headline:** ${result.marketing_brief.headline}
- **Persona:** ${result.marketing_brief.target_persona}
- **CTA:** ${result.marketing_brief.primary_cta}
- **Ad angles:**
${result.marketing_brief.ad_angles.map((a) => `  - ${a}`).join("\n")}
`;
    navigator.clipboard.writeText(md).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <SectionTitle icon={Wand2} title="Tariff Arbitrage Strategy Agent" sub="Generate a structured tariff + marketing brief grounded in Mainland China import rules." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Product Category</label>
            <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm">
              {PRODUCT_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Origin Warehouse</label>
            <select value={form.warehouse} onChange={(e) => setForm({ ...form, warehouse: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm">
              {WAREHOUSE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Destination Zone</label>
            <select value={form.zone} onChange={(e) => setForm({ ...form, zone: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm">
              {ZONE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Monthly Volume (units)</label>
            <input type="number" value={form.volume} onChange={(e) => setForm({ ...form, volume: parseInt(e.target.value) || 0 })} className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm" />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Target Customer Segment</label>
            <input type="text" value={form.segment} onChange={(e) => setForm({ ...form, segment: e.target.value })} placeholder="e.g. young professionals in Shenzhen, Tmall Global buyers" className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm" />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-5">
          <button
            onClick={generate}
            disabled={loading || !form.segment}
            className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-5 py-2.5 rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles size={16} /> {loading ? "Generating…" : "Generate Strategy"}
          </button>
          <button onClick={fillSample} className="border border-slate-300 hover:border-slate-400 text-slate-700 font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2">
            <Play size={16} /> Try a sample
          </button>
          {result && (
            <>
              <button onClick={generate} className="border border-slate-300 hover:border-slate-400 text-slate-700 font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2">
                <RefreshCw size={16} /> Regenerate
              </button>
              <button onClick={copyMarkdown} className="border border-slate-300 hover:border-slate-400 text-slate-700 font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2">
                <Copy size={16} /> {copied ? "Copied!" : "Copy as brief"}
              </button>
            </>
          )}
        </div>
      </div>

      {loading && <StrategySkeleton />}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
            <div className="flex-1">
              <h3 className="font-bold text-red-900">Strategy generation failed</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
              <button onClick={generate} className="mt-3 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
                <RefreshCw size={14} /> Retry
              </button>
            </div>
          </div>
        </div>
      )}

      {result && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ResultCard icon={Scale} title="Tariff Strategy" tone="amber">
            <div className="space-y-3">
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Recommended channel</div>
                <div className="font-semibold text-slate-900">{result.tariff_strategy.recommended_channel}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Effective duty</div>
                <div className="text-2xl font-bold text-amber-600">{result.tariff_strategy.expected_effective_duty_pct}%</div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{result.tariff_strategy.rationale}</p>
            </div>
          </ResultCard>

          <ResultCard icon={Layers} title="Shipment Splitting" tone="amber">
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-2">
                <Pill tone="amber">RMB {result.shipment_splitting.threshold_rmb} threshold</Pill>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">≤ Threshold</div>
                <p className="text-sm text-slate-700">{result.shipment_splitting.under_threshold}</p>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">&gt; Threshold</div>
                <p className="text-sm text-slate-700">{result.shipment_splitting.over_threshold}</p>
              </div>
            </div>
          </ResultCard>

          <ResultCard icon={ShieldAlert} title="Risk Flags" tone="red">
            <div className="space-y-2">
              {result.risk_flags.map((r, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Pill tone="red">{i + 1}</Pill>
                  <p className="text-sm text-slate-700 flex-1">{r}</p>
                </div>
              ))}
            </div>
          </ResultCard>

          <ResultCard icon={Megaphone} title="Marketing Brief" tone="blue">
            <div className="space-y-3">
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Headline</div>
                <div className="font-bold text-slate-900 text-lg">{result.marketing_brief.headline}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Persona</div>
                <p className="text-sm text-slate-700">{result.marketing_brief.target_persona}</p>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Ad angles</div>
                <ul className="text-sm text-slate-700 space-y-1">
                  {result.marketing_brief.ad_angles.map((a, i) => (
                    <li key={i} className="flex items-start gap-2"><Target size={12} className="text-amber-500 mt-1.5 flex-shrink-0" /> {a}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">CTA</div>
                <Pill tone="amber">{result.marketing_brief.primary_cta}</Pill>
              </div>
            </div>
          </ResultCard>
        </div>
      )}
    </div>
  );
}

const ResultCard = ({ icon: Icon, title, tone, children }) => {
  const toneBg = { amber: "bg-amber-100 text-amber-700", red: "bg-red-100 text-red-700", blue: "bg-sky-100 text-sky-700" }[tone] || "bg-slate-100 text-slate-700";
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className={`rounded-lg p-2 ${toneBg}`}><Icon size={18} /></div>
        <h3 className="font-bold text-slate-900">{title}</h3>
      </div>
      {children}
    </div>
  );
};

const StrategySkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 animate-pulse">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 bg-slate-200 rounded-lg" />
          <div className="h-4 w-32 bg-slate-200 rounded" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full bg-slate-200 rounded" />
          <div className="h-3 w-5/6 bg-slate-200 rounded" />
          <div className="h-3 w-2/3 bg-slate-200 rounded" />
        </div>
      </div>
    ))}
  </div>
);

/* ============================================================
   MODULE 3 — RAG DASHBOARD
   ============================================================ */

const EXAMPLE_QUERIES = [
  "Current processing time for Category 2 electronics at HKIA cargo terminal?",
  "Best crossing time for refrigerated goods on Tuesday?",
  "HS code and CEPA rate for collagen supplements?",
  "Recent customs circulars affecting cosmetics imports?",
];

function tokenize(s) {
  return s.toLowerCase().match(/[a-z0-9]+/g) || [];
}

function retrieve(query, kb) {
  const qTokens = tokenize(query);
  const all = [
    ...kb.hs_codes.map((e) => ({ ...e, _type: "hs_code", _text: `${e.code} ${e.desc} ${e.notes}` })),
    ...kb.crossings.map((e) => ({ ...e, _type: "crossing", _text: `${e.crossing} ${e.weekday} ${e.bucket} crossing wait` })),
    ...kb.hkia.map((e) => ({ ...e, _type: "hkia", _text: `${e.category} ${e.terminal} ${e.notes}` })),
    ...kb.circulars.map((e) => ({ ...e, _type: "circular", _text: `${e.title} ${e.summary} ${e.affects.join(" ")}` })),
    ...kb.trade_stats.map((e) => ({ ...e, _type: "trade_stat", _text: `${e.category}` })),
  ];
  const scored = all.map((entry) => {
    const docTokens = tokenize(entry._text);
    let score = 0;
    qTokens.forEach((q) => {
      docTokens.forEach((d) => {
        if (d === q) score += 2;
        else if (d.includes(q) && q.length > 3) score += 1;
        else if (q.includes(d) && d.length > 3) score += 0.5;
      });
    });
    return { entry, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.filter((s) => s.score > 0).slice(0, 5).map((s) => s.entry);
}

function RAGDashboard({ onAnswered }) {
  const [query, setQuery] = useState("");
  const [retrieved, setRetrieved] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [checked, setChecked] = useState({});

  const submit = async (q) => {
    const useQuery = q || query;
    if (!useQuery.trim()) return;
    setQuery(useQuery);
    setLoading(true);
    setError(null);
    setResult(null);
    setChecked({});

    const top = retrieve(useQuery, KB);
    setRetrieved(top);

    const compactKb = top.map((e) => {
      const { _text, ...rest } = e;
      return rest;
    });

    const prompt = `You are a logistics decision-support agent. Use the retrieved knowledge base entries below to answer the manager's question. If the retrieved entries do not include relevant timing data, set recommended_window to null.

User question: "${useQuery}"

Retrieved KB (JSON):
${JSON.stringify(compactKb, null, 2)}

Return ONLY valid JSON. No markdown fences, no preamble. Shape:
{
  "direct_answer": "2-3 sentence direct answer to the question, citing specific facts from the retrieved entries where applicable",
  "recommended_window": {
    "crossing": "Lok Ma Chau" | "Shenzhen Bay" | "Huanggang" | null,
    "weekday": "string or null",
    "hour_range": "string e.g. 00-06 or null",
    "expected_wait_min": number or null
  },
  "sop_steps": ["5-8 short imperative steps to execute the customs declaration / handoff"],
  "caveats": ["1-3 concrete caveats or assumptions"]
}

If recommended_window is not applicable, set the entire object to null.`;
    try {
      const text = await callClaude(prompt);
      const parsed = JSON.parse(stripJSON(text));
      setResult(parsed);
      onAnswered && onAnswered();
    } catch (e) {
      setError(e.message || "Failed to parse response");
    } finally {
      setLoading(false);
    }
  };

  const chartData = useMemo(() => {
    if (!result || !result.recommended_window || !result.recommended_window.crossing) return null;
    const cr = result.recommended_window.crossing;
    const wd = result.recommended_window.weekday;
    let rows = KB.crossings.filter((c) => c.crossing === cr);
    if (wd) {
      const wdMatch = rows.filter((c) => c.weekday.toLowerCase() === wd.toLowerCase());
      if (wdMatch.length) rows = wdMatch;
    }
    const buckets = ["00-06", "06-12", "12-18", "18-24"];
    return buckets.map((b) => {
      const matched = rows.filter((r) => r.bucket === b);
      const avg = matched.length ? Math.round(matched.reduce((s, r) => s + r.wait_min, 0) / matched.length) : 0;
      return { bucket: b, wait: avg };
    });
  }, [result]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <SectionTitle icon={Database} title="RAG Decision Dashboard" sub="Natural-language query over the embedded customs and logistics knowledge base, synthesized by Claude." />

        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="Ask anything about HK→Mainland customs, crossings, HS codes, terminals…"
              className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <button onClick={() => submit()} disabled={loading || !query.trim()} className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-5 py-2.5 rounded-lg disabled:opacity-50 flex items-center gap-2">
            <Sparkles size={16} /> {loading ? "…" : "Ask"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {EXAMPLE_QUERIES.map((q) => (
            <button key={q} onClick={() => submit(q)} className="text-xs border border-slate-300 hover:border-amber-400 hover:bg-amber-50 text-slate-700 px-3 py-1.5 rounded-full">
              {q}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 animate-pulse space-y-4">
          <div className="h-5 w-1/3 bg-slate-200 rounded" />
          <div className="h-3 w-full bg-slate-200 rounded" />
          <div className="h-3 w-5/6 bg-slate-200 rounded" />
          <div className="h-32 w-full bg-slate-200 rounded mt-4" />
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
            <div className="flex-1">
              <h3 className="font-bold text-red-900">Synthesis failed</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
              <button onClick={() => submit()} className="mt-3 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
                <RefreshCw size={14} /> Retry
              </button>
            </div>
          </div>
        </div>
      )}

      {result && !loading && (
        <>
          <div className="bg-slate-900 text-slate-100 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="text-amber-400" size={18} />
              <h3 className="font-bold">Direct Answer</h3>
            </div>
            <p className="text-slate-100 leading-relaxed">{result.direct_answer}</p>
            {result.recommended_window && result.recommended_window.crossing && (
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill tone="amber"><MapPin size={10} className="mr-1 inline" /> {result.recommended_window.crossing}</Pill>
                {result.recommended_window.weekday && <Pill tone="slate"><Calendar size={10} className="mr-1 inline" /> {result.recommended_window.weekday}</Pill>}
                {result.recommended_window.hour_range && <Pill tone="slate"><Clock size={10} className="mr-1 inline" /> {result.recommended_window.hour_range}</Pill>}
                {result.recommended_window.expected_wait_min != null && <Pill tone="green">{result.recommended_window.expected_wait_min} min wait</Pill>}
              </div>
            )}
          </div>

          {chartData && (
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-amber-100 text-amber-700 rounded-lg p-2"><TrendingUp size={18} /></div>
                <div>
                  <h3 className="font-bold text-slate-900">Predictive Timing — {result.recommended_window.crossing}</h3>
                  <p className="text-xs text-slate-500">Average wait minutes by 6-hour bucket{result.recommended_window.weekday ? ` (${result.recommended_window.weekday})` : ""}</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="bucket" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} label={{ value: "minutes", angle: -90, position: "insideLeft", fill: "#64748b", fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #cbd5e1" }} />
                  <Bar dataKey="wait" fill="#fbbf24" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-100 text-emerald-700 rounded-lg p-2"><CheckCircle2 size={18} /></div>
              <h3 className="font-bold text-slate-900">Generated SOP</h3>
            </div>
            <ol className="space-y-2">
              {result.sop_steps.map((step, i) => {
                const isChecked = !!checked[i];
                return (
                  <li key={i}>
                    <button
                      onClick={() => setChecked({ ...checked, [i]: !isChecked })}
                      className="w-full text-left flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg"
                    >
                      <span className="flex-shrink-0 mt-0.5">
                        {isChecked ? <CheckCircle2 className="text-emerald-500" size={20} /> : <Circle className="text-slate-300" size={20} />}
                      </span>
                      <span className={`text-sm flex-1 ${isChecked ? "line-through text-slate-400" : "text-slate-800"}`}>
                        <span className="font-bold mr-2">{i + 1}.</span> {step}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {result.caveats && result.caveats.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="text-amber-600" size={18} />
                <h3 className="font-bold text-slate-900">Caveats</h3>
              </div>
              <ul className="space-y-1.5">
                {result.caveats.map((c, i) => (
                  <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                    <span className="text-amber-600 font-bold">·</span> {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {retrieved && retrieved.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-slate-200 text-slate-700 rounded-lg p-2"><Database size={18} /></div>
                <div>
                  <h3 className="font-bold text-slate-900">Sources</h3>
                  <p className="text-xs text-slate-500">{retrieved.length} entries retrieved from the embedded knowledge base</p>
                </div>
              </div>
              <div className="space-y-2">
                {retrieved.map((r) => (
                  <div key={r.id} className="border border-slate-200 rounded-lg p-3 text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <Pill tone="slate">{r._type}</Pill>
                      <span className="font-mono text-xs text-slate-500">{r.id}</span>
                    </div>
                    <div className="text-slate-700">
                      {r._type === "hs_code" && <span><span className="font-mono font-bold">{r.code}</span> — {r.desc} <span className="text-slate-500">(MFN {r.mfn}% · CEPA {r.cepa}%)</span></span>}
                      {r._type === "crossing" && <span>{r.crossing} · {r.weekday} {r.bucket} — average wait {r.wait_min} min</span>}
                      {r._type === "hkia" && <span><span className="font-semibold">{r.category}</span> — {r.terminal} · {r.processing_min} min</span>}
                      {r._type === "circular" && <span><span className="font-semibold">{r.title}</span> ({r.date}) — {r.summary}</span>}
                      {r._type === "trade_stat" && <span>{r.category} — HKD {r.value_hkd_bn}bn ({r.share_pct}% share, YoY {r.yoy_pct > 0 ? "+" : ""}{r.yoy_pct}%)</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ============================================================
   MODULE 4 — LEARN
   ============================================================ */

const LEARN_TOPICS = [
  {
    title: "China Customs Form 1110",
    summary: "The standard Inbound Goods Declaration filed by importers and licensed customs brokers.",
    body: "Form 1110 is the primary inbound declaration filed with China Customs (海关) by the consignee or a licensed customs broker. It captures the declared HS code (10-digit), CIF value, country of origin, consignee details, intended use, currency, and inspection-relevant attributes such as labelling and certifications. Fields are validated against the Single Window system; misclassification of HS codes or CIF undervaluation is the single most common audit trigger and downgrades a shipment from green to yellow or red inspection channel. For B2C cross-border parcels, Form 1210 is used instead under the CBEC pilot. Filing the right form for the right channel is the foundational compliance decision in the entire pipeline.",
  },
  {
    title: "CEPA Preferential Treatment",
    summary: "Zero-tariff entry into Mainland China for qualifying Hong Kong-origin goods.",
    body: "The Mainland and Hong Kong Closer Economic Partnership Arrangement (CEPA) eliminates tariffs on virtually all goods of Hong Kong origin. To qualify, goods must satisfy the rules of origin — typically a substantial-transformation threshold based on principal manufacturing process or a specified change in tariff classification. The Certificate of Origin (Form CO) is issued by the Hong Kong Trade and Industry Department prior to export, and must be presented at the Form 1110 declaration. CEPA does not eliminate VAT (currently 13% on most goods) or consumption taxes — those still apply — but for high-tariff categories such as wine (14% MFN) or smart TVs (30% MFN), the saving is decisive. Importers should treat CEPA as the default channel whenever HK-origin can be substantiated.",
  },
  {
    title: "HS Classification Basics",
    summary: "The Harmonized System is the global tariff language — granularity matters.",
    body: "The Harmonized System (HS) is a six-digit international product nomenclature; China extends it to 10 digits at the national level. Each digit narrows the classification: chapter (2 digits), heading (4), subheading (6), and national subdivisions (8 and 10). Tariff rate, regulatory burden, and inspection probability all key off the 10-digit code. For example, bottled wine in containers ≤ 2L is HS 2204.21.0000, while bulk wine in larger containers is HS 2204.22 with materially different duty and bottling rules. Misclassification — even unintentional — is treated as a declaration error and may trigger penalties. Best practice: use the GACC's official Tariff Search and validate against a recent customs broker advisory.",
  },
  {
    title: "The Daigou Problem & Personal Exemptions",
    summary: "The grey channel that built consumer e-commerce — and the rules now closing it.",
    body: "Daigou (代购) traders historically carried commercial volumes of foreign goods into Mainland China under personal-luggage rules, exploiting the RMB 5,000 inbound personal-effects exemption to avoid commercial duties. Estimated daigou volumes peaked above USD 80bn pre-pandemic. Under the 2018 e-commerce reforms and the 2023 CBEC tightening, this is treated as smuggling whenever commercial intent is evident — typified by repeat patterns, identical SKUs, or onward sale on Tmall/Taobao. The legitimate alternative is the Cross-Border E-Commerce (CBEC) pilot, with a per-order ceiling of RMB 800 (annual cap RMB 26,000 per consumer) for tax-favored treatment. Importers should formalise into the CBEC channel rather than rely on personal exemptions.",
  },
  {
    title: "Cross-Border E-Commerce (CBEC) Pilot Zones",
    summary: "The bonded B2C channel with preferential 'cross-border integrated tax' treatment.",
    body: "The CBEC pilot was launched in 2014 and now covers 165+ comprehensive pilot zones including Qianhai (Shenzhen), Hangzhou, and Zhengzhou. The model: imports land in a bonded zone, are split into individual B2C parcels addressed to retail consumers, and are released under Form 1210 against the CBEC Positive List. Per-order ceiling is RMB 800 (annual cap RMB 26,000 per consumer); within these caps the tax is the 'cross-border integrated tax' (~9.1% for most goods) instead of full duty + VAT + consumption tax. Above the caps, full duty applies. The Positive List is updated periodically — the 2026 expansion added 53 new SKU categories including functional beverages and electric toothbrushes.",
  },
  {
    title: "Transshipment vs. Re-export",
    summary: "Two distinct legal statuses for goods passing through Hong Kong.",
    body: "Hong Kong is one of the world's largest transshipment hubs. Transshipment goods pass through the port under continuous customs control with seals unbroken, never legally entering HK commerce — no Trade Declaration (TDEC) is required. Re-export goods, by contrast, have legally entered HK (cleared customs, possibly stored, possibly re-packaged) and are then sent abroad — a TDEC must be filed within 14 days of shipment. The distinction has compliance implications because re-export carries an HK origin signal but does not by itself confer CEPA eligibility, while transshipment preserves the original country of origin throughout. Misclassifying re-export as transshipment is a common audit failure and a flagged concern of HK Customs.",
  },
  {
    title: "Bonded Warehouses & Free Trade Zones",
    summary: "Duty-suspended storage that lets you align cash and inventory.",
    body: "A bonded warehouse keeps imported goods in a duty-suspended state — duties and VAT are not payable until the goods are released into Mainland commerce. For wine, premium cosmetics, or any high-duty category with uncertain sell-through, this is invaluable: you avoid tying up working capital on day one and can match duty payment to actual sales. The Greater Bay Area's Qianhai, Nansha, and Hengqin zones are the most active for HK-origin SME importers. Free Trade Zones (FTZs) extend this further by allowing in-zone processing, repackaging, and even light manufacturing without triggering import duty — useful for label localization and consolidation. Be aware that bonded inventory carries quarterly inventory-reconciliation obligations.",
  },
  {
    title: "Risk-Based Customs Inspection Channels",
    summary: "Green, yellow, and red — the algorithmic triage that determines how long you wait.",
    body: "China Customs operates a three-channel risk model. Green channel is automated release with no document or physical check — reserved for trusted consignees with clean compliance histories and low-risk HS codes. Yellow channel triggers a paper-document check: customs reviews the Form 1110 entries, the CEPA CO, the commercial invoice, and supporting permits but does not physically open cargo. Typical resolution within 4 hours. Red channel is full physical inspection: containers de-vanned, samples drawn, labels checked against the manifest. Channel assignment is algorithmic and based on importer history, declared HS code, value, origin, and external intelligence. Importers operating under AEO (Authorised Economic Operator) status enjoy materially higher green-channel rates — building toward AEO is the highest-leverage compliance investment for a growing SME importer.",
  },
];

function LearnModule() {
  const [open, setOpen] = useState({});
  const toggle = (i) => setOpen({ ...open, [i]: !open[i] });

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <SectionTitle icon={BookOpen} title="Learn — Reference Library" sub="Plain-language explanations of the rules behind every other module." />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {LEARN_TOPICS.map((t, i) => {
          const isOpen = !!open[i];
          return (
            <div key={i} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <button onClick={() => toggle(i)} className="w-full text-left p-5 flex items-start justify-between gap-3 hover:bg-slate-50">
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900">{t.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{t.summary}</p>
                </div>
                <div className="flex-shrink-0 mt-1">
                  {isOpen ? <ChevronDown className="text-slate-400" size={20} /> : <ChevronRight className="text-slate-400" size={20} />}
                </div>
              </button>
              {isOpen && (
                <div className="px-5 pb-5 border-t border-slate-100">
                  <p className="text-sm text-slate-700 leading-relaxed pt-4">{t.body}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   ROOT COMPONENT
   ============================================================ */

const TABS = [
  { id: "game", label: "Game", icon: Trophy },
  { id: "agent", label: "Strategy Agent", icon: Wand2 },
  { id: "rag", label: "RAG Dashboard", icon: Database },
  { id: "learn", label: "Learn", icon: BookOpen },
];

export default function LogiSense() {
  const [tab, setTab] = useState("game");
  const [counters, setCounters] = useState({ games: 0, strategies: 0, queries: 0 });

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Header */}
      <header className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Anchor className="text-amber-400" size={28} />
              <Container className="text-white absolute -right-2 -bottom-1 bg-slate-900 rounded p-0.5" size={16} />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight">LogiSense</div>
              <div className="text-xs text-slate-400 -mt-0.5">HK → Mainland Cross-Border Logistics</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs">
            <div>
              <div className="text-amber-400 uppercase tracking-wider">Game runs</div>
              <div className="text-lg font-bold">{counters.games}</div>
            </div>
            <div className="text-slate-600">·</div>
            <div>
              <div className="text-amber-400 uppercase tracking-wider">Strategies generated</div>
              <div className="text-lg font-bold">{counters.strategies}</div>
            </div>
            <div className="text-slate-600">·</div>
            <div>
              <div className="text-amber-400 uppercase tracking-wider">Queries answered</div>
              <div className="text-lg font-bold">{counters.queries}</div>
            </div>
          </div>
        </div>
        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex gap-1">
            {TABS.map((t) => {
              const isActive = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                    isActive ? "border-amber-400 text-amber-400" : "border-transparent text-slate-300 hover:text-white"
                  }`}
                >
                  <t.icon size={16} /> {t.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {tab === "game" && <GameModule onComplete={() => setCounters((c) => ({ ...c, games: c.games + 1 }))} />}
        {tab === "agent" && <StrategyAgent onGenerated={() => setCounters((c) => ({ ...c, strategies: c.strategies + 1 }))} />}
        {tab === "rag" && <RAGDashboard onAnswered={() => setCounters((c) => ({ ...c, queries: c.queries + 1 }))} />}
        {tab === "learn" && <LearnModule />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Globe size={14} />
            <span>Educational prototype. Customs data is illustrative — verify with HKTID and GACC before shipping.</span>
          </div>
          <div className="flex items-center gap-3">
            <Building2 size={14} />
            <span>LogiSense · A cross-border e-commerce decision platform</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
