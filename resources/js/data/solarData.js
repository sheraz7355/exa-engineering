/**
 * EXA Engineering — solar practice content (the /solar page).
 */

export const solarStats = [
  { value: "150+", unit: "MW", label: "Solar Delivered" },
  { value: "700+", label: "Systems Commissioned" },
  { value: "9", label: "Industry Sectors" },
  { value: "24/7", label: "Monitoring Desk" },
];

export const solarSolutions = [
  {
    code: "PV / UTL",
    title: "Utility & Industrial",
    desc: "Megawatt-scale grid-tied fields and industrial arrays on driven-pile or ballasted foundations, with full geotechnical survey and P50/P90 energy modelling.",
    delivery: "Typical delivery 20–36 weeks",
  },
  {
    code: "PV / COM",
    title: "Commercial Rooftop",
    desc: "Rooftop systems engineered against the host structure's residual load capacity, never past it, with net-metering integration for homes and businesses.",
    delivery: "Typical delivery 8–14 weeks",
  },
  {
    code: "PV / NET",
    title: "Net Metering & Storage",
    desc: "Battery storage and net metering co-located with PV: pad design, thermal management, and interconnection studies delivered as one package.",
    delivery: "Typical delivery 12–20 weeks",
  },
];

export const solarProcess = [
  {
    title: "Resource & Site Study",
    desc: "Irradiance modelling, geotechnical borings, shading analysis, and interconnection screening.",
  },
  {
    title: "Array & Racking Design",
    desc: "Layout, pile-embedment design, string sizing, and P50/P90 yield certification.",
  },
  {
    title: "Construction Oversight",
    desc: "Pile-driving QA, torque verification, and IV-curve commissioning on every string.",
  },
  {
    title: "Monitoring & O&M",
    desc: "24/7 performance monitoring against the yield model, with annual thermographic inspection.",
  },
];

export const solarSpecs = [
  { parameter: "Wind Load Design", utility: "Up to 240 km/h, 3-sec gust", rooftop: "Site-specific uplift study", standard: "ASCE 7-22" },
  { parameter: "Module Certification", utility: "Bifacial 580–650 W", rooftop: "Mono PERC 420–460 W", standard: "IEC 61215 / 61730" },
  { parameter: "Foundation", utility: "Driven pile, 2.1–3.0 m embed", rooftop: "Ballast ≤ 24 kg/m² added", standard: "DNV-ST-0126" },
  { parameter: "Yield Modelling", utility: "P50 / P90 / P99 certified", rooftop: "P50 / P90", standard: "IEC 61724-1" },
  { parameter: "Grid Interconnection", utility: "Transmission-level study", rooftop: "Net metering / distribution", standard: "IEEE 1547-2018" },
];

export const solarFaqs = [
  {
    question: "Do you install, or only engineer?",
    answer:
      "We are the engineer of record and construction overseer. Installation is executed by vetted partners working to our drawings, with EXA Engineering field engineers verifying every stage, pile refusal, torque, and string commissioning included.",
  },
  {
    question: "Can my roof or land take a solar array?",
    answer:
      "That's the first thing we check. A structural residual-capacity assessment precedes any layout. If the roof or ground can't carry the system through its design life, we say so before you spend anything on modules.",
  },
  {
    question: "Do you handle net metering?",
    answer:
      "Yes. We handle net-metering applications and interconnection studies end-to-end for residential, commercial, and industrial systems, plus environmental compliance.",
  },
  {
    question: "Can I finance a solar system?",
    answer:
      "Yes. We offer self-finance, monthly installments with no bank involved, bank-financed EMI plans through our partner banks, and zero-investment Power Purchase Agreements for large setups.",
  },
  {
    question: "What happens after commissioning?",
    answer:
      "The array feeds our 24/7 monitoring desk. Underperformance against the yield model triggers a ticket within the hour, and every site receives an annual thermographic inspection.",
  },
];
