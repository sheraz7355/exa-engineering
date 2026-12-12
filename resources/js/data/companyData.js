/**
 * EXA Engineering — company content (single source of truth for the
 * marketing pages). Figures and projects are the firm's real delivered
 * portfolio.
 */

export const company = {
  name: "Exa Engineering (Private) Limited",
  shortName: "EXA Engineering",
  tagline: "Engineering the Future of Infrastructure",
  subtitle: "Structural, Civil-Construction & Solar Engineering Across Pakistan",
  phone: "+92 314 1444880",
  tel: "+92 314 1444880",
  email: "info@exaengineering.com",
  web: "www.exaengineering.org",
  address: "94-C J1, Johar Town Phase 2, Lahore, Pakistan",
};

export const ourStory =
  "Exa Engineering (Private) Limited is a broad-spectrum engineering firm delivering structural, civil-construction, and renewable-energy projects across Pakistan. Our certified engineers bring decades of combined experience, and every critical calculation is peer-reviewed before it leaves the office.";

export const whoWeAreParagraph =
  "Exa Engineering (Private) Limited is a broad-spectrum engineering firm delivering structural, civil-construction, and renewable-energy projects across Pakistan. Our certified engineers bring decades of combined experience, and we're proud to have delivered 150+ megawatts of solar alongside 700+ projects across nine industry sectors.";

export const visionClosing =
  "With data-driven design and independent peer review on every project, we build infrastructure that holds — for the people who depend on it, for decades.";

export const workSegmentsIntro =
  "EXA has successfully delivered 700+ projects across Pakistan, earning trust across diverse sectors:";

export const workSegments = [
  "Pharmaceuticals",
  "Flour Mills",
  "Steel Mills",
  "Rice Mills",
  "Education Sector",
  "Food Industry",
  "Beverage Industry",
  "Cooperative Societies",
  "Control Sheds",
];

export const whyChooseExa = [
  {
    num: "01",
    title: "Certified Engineering Team",
    desc: "Certified engineers and technicians delivering every project to the highest national and international standards.",
  },
  {
    num: "02",
    title: "Data-Driven Design",
    desc: "Finite-element modelling against seismic, wind, traffic, and live-load scenarios before a single beam is set.",
  },
  {
    num: "03",
    title: "Independent Peer Review",
    desc: "Every critical calculation is checked by a second licensed engineer before sign-off.",
  },
  {
    num: "04",
    title: "Construction Oversight",
    desc: "Field engineers on site through to commissioning, with as-built reconciliation against the approved model.",
  },
  {
    num: "05",
    title: "24/7 Monitoring Desk",
    desc: "Commissioned solar arrays feed our operations desk, with underperformance tickets raised within the hour.",
  },
  {
    num: "06",
    title: "Net Metering & Compliance",
    desc: "Net-metering applications, interconnection studies, and environmental compliance handled end-to-end.",
  },
];

export const serviceOfferings = [
  {
    title: "Structural Engineering",
    desc: "Buildings and load-bearing structures analysed against live seismic, wind, and load models, with independent peer review before sign-off.",
    dark: false,
  },
  {
    title: "Civil Construction",
    desc: "Roads, bridges, and underpasses delivered from geotechnical survey through construction oversight and as-built sign-off.",
    dark: true,
  },
  {
    title: "Solar & Renewable Energy",
    desc: "Industrial and utility-scale photovoltaic arrays, from 1 MWp rooftops to megawatt fields, with grid-tied integration and net metering.",
    dark: false,
  },
  {
    title: "Engineering Consulting",
    desc: "Data-driven feasibility studies, energy audits, and risk-management protocols, with every deliverable peer-reviewed before it leaves the office.",
    dark: false,
  },
];

export const ongoingProjects = [
  { name: "Bashir Sons Steel Industry", capacity: "10", unit: "MWp", loc: "Kala Shah Kaku" },
  { name: "Al Fateh Steel Mill", capacity: "6", unit: "MWp", loc: "Daska, Sialkot" },
  { name: "Five Star Steel Industry", capacity: "5", unit: "MWp", loc: "Multiple Sites" },
  { name: "Small Scale Commercial", capacity: "600", unit: "KWp", loc: "Multiple Sites" },
  { name: "Other Residential", capacity: "400", unit: "KWp", loc: "Multiple Sites" },
];

export const productsRange = [
  "PV Solar Panels",
  "Solar Inverters (Off Grid)",
  "On-Grid Inverters",
  "Hybrid Inverters",
];

/* ------------------------------------------------------------------ */
/*  Company profile — leadership, track record, process, footprint     */
/* ------------------------------------------------------------------ */

export const socials = {
  facebook: "https://www.facebook.com/exaengineering",
  linkedin: "https://www.linkedin.com/company/exa-engineering",
  twitter: "https://twitter.com/exaengineering",
  whatsapp: "https://wa.me/923141444880",
  map: "https://maps.app.goo.gl/WyNG7RchrvwGPR9eA",
};

/** Headline figures (home + about metric bands). */
export const metrics = [
  { value: "700+", label: "Projects Delivered" },
  { value: "150+", unit: "MW", label: "Solar Delivered" },
  { value: "9", label: "Industry Sectors Served" },
  { value: "24/7", label: "Monitoring Desk" },
];

/** Clients named in the delivered and ongoing portfolio. */
export const trustedBy = [
  "Bashir Sons Steel",
  "Gourmet Bakeries",
  "Hajvery Foods",
  "Al Fateh Steel",
  "Five Star Steel",
  "Azaan Flour Mill",
];

export const leadership = [
  {
    initials: "MA",
    name: "Muhammad Ashiq",
    role: "Chief Executive Officer",
    bio: "Leads EXA Engineering's vision across its structural, civil-construction, and solar practices.",
  },
  {
    initials: "MH",
    name: "Muhammad Hussnain",
    role: "Business Manager",
    bio: "Oversees client engagements, commercial strategy, and day-to-day operations.",
  },
  {
    initials: "GA",
    name: "Ghulam Ahmad",
    role: "Project Manager",
    bio: "Manages end-to-end project delivery and construction oversight across active sites.",
  },
];

/** How every EXA engagement runs, from first survey to sign-off. */
export const processStages = [
  {
    title: "Survey & Site Data",
    desc: "Geotechnical surveys, load-history data, and resource studies collected on site.",
  },
  {
    title: "Engineering & Modelling",
    desc: "Finite-element analysis against seismic, wind, traffic, and live-load scenarios.",
  },
  {
    title: "Validation & Testing",
    desc: "Independent peer review and physical load-testing of every critical assembly.",
  },
  {
    title: "Construction Oversight",
    desc: "On-site inspection through to commissioning and as-built sign-off.",
  },
];

export const capabilityTable = [
  {
    capability: "Structural & Civil",
    scale: "Roads · bridges · underpasses · buildings",
    standards: "ASCE 7, Eurocode",
    delivery: "8–24 weeks",
  },
  {
    capability: "Solar & Renewable",
    scale: "Rooftops to megawatt arrays",
    standards: "IEC 61215 / 61730",
    delivery: "8–36 weeks",
  },
  {
    capability: "Engineering Consulting",
    scale: "Any project scale",
    standards: "ISO 9001, ISO 31000",
    delivery: "2–6 weeks",
  },
];

export const milestones = [
  {
    title: "Founded in Lahore",
    desc: "EXA Engineering opens its practice, taking on structural and civil-construction commissions across Punjab.",
  },
  {
    title: "First megawatt solar array",
    desc: "The firm moves into renewable energy, engineering its first megawatt-class industrial PV installation.",
  },
  {
    title: "Megawatts delivered",
    desc: "EXA scales into utility-scale renewable energy, delivering grid-tied solar arrays by the megawatt across the country.",
  },
  {
    title: "700th project delivered",
    desc: "The firm passes 700 delivered projects across nine industry sectors, with a 24/7 monitoring desk online.",
  },
];

export const locations = [
  { city: "Lahore", role: "Head Office", zone: "Punjab", coords: "31.5204° N, 74.3587° E", hq: true },
  { city: "Sialkot", role: "Field Operations", zone: "Punjab", coords: "32.4945° N, 74.5229° E" },
  { city: "Kala Shah Kaku", role: "Industrial Projects", zone: "Punjab", coords: "31.7167° N, 74.2667° E" },
  { city: "Islamabad", role: "Consulting Desk", zone: "Capital Territory", coords: "33.6844° N, 73.0479° E" },
];

export const testimonials = [
  {
    quote:
      "Exa Engineering delivered a massive solar solution that powers our entire steel operation. The savings and reliability have exceeded our expectations.",
    name: "Operations Director",
    role: "Bashir Sons Steel, Kala Shah Kaku",
  },
  {
    quote:
      "Their multi-site installation keeps our bakeries running smoothly across all locations. A game-changer for our operations.",
    name: "Facilities Manager",
    role: "Gourmet Bakeries, Pakistan",
  },
  {
    quote:
      "The solar system from Exa Engineering has transformed our processing facility's energy profile, with reliable power and significant savings.",
    name: "Plant Manager",
    role: "Hajvery Foods, Daska",
  },
];

/** Flagship delivered project, featured on the Projects and Solar pages. */
export const featuredProject = {
  slug: "bashir-sons-steel",
  title: "Bashir Sons Steel Industry",
  capacity: "5 MWp",
  image: "/images/vibrant_images/bashirsons2.webp",
  body: "A megawatt-scale, grid-tied solar installation for one of Pakistan's leading steel mills. EXA Engineering delivered the array design, structural racking, and construction oversight, powering heavy industrial operations with 5 MWp of clean energy.",
  stats: [
    { value: "5 MWp", label: "Nameplate Capacity" },
    { value: "Grid-Tied", label: "Integration" },
    { value: "Heavy Industry", label: "Sector" },
    { value: "Kala Shah Kaku", label: "Location" },
  ],
};
