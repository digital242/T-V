// Site-wide copy and facts. Everything here is taken verbatim from the
// website brief (section 6). Do not add claims that are not in the brief.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://thermodraintanksandvessels.com").replace(/\/$/, ""); // live on Hostinger since 8 Dec 2026

export const brand = {
  name: "THERMODRAIN® Tanks & Vessels",
  plainName: "THERMODRAIN Tanks & Vessels",
  parent: "Thermoset Poly Products (I) Pvt. Ltd.",
  parentLine: "A division of Thermoset Poly Products (I) Pvt. Ltd.",
  positioning: "Non-metallic solutions for corrosive industries.",
};

export const contact = {
  addressLines: [
    "24 High, Office No. 1020-1021, 10th Floor",
    "Plot No. D-225/226, TTC-MIDC",
    "Opp. DY Patil Stadium, Nerul",
    "Navi Mumbai - 400 706, India",
  ],
  address: {
    street: "24 High, Office No. 1020-1021, 10th Floor, Plot No. D-225/226, TTC-MIDC, Opp. DY Patil Stadium, Nerul",
    locality: "Navi Mumbai",
    postalCode: "400706",
    region: "Maharashtra",
    country: "IN",
  },
  phoneDisplay: "+91 70216 50820",
  phoneHref: "tel:+917021650820",
  whatsappHref: "https://wa.me/917021650820",
  email: "info@thermodraintanksandvessels.com",
  parentSite: "https://www.frpmanholecover.com",
  parentSiteDisplay: "www.frpmanholecover.com",
  mapQuery: "24 High, TTC MIDC, Nerul, Navi Mumbai 400706",
};

/**
 * Profiles of the same company elsewhere, for structured data (schema.org sameAs).
 * Add the LinkedIn, YouTube, IndiaMART or other directory URLs here as full links.
 */
export const sameAs = ["https://www.instagram.com/thermodrain.frp/", "https://www.frpmanholecover.com"];

export const brochureHref = "/downloads/thermodrain-process-systems-capabilities.pdf";
/** File name the browser saves the brochure as. */
export const brochureFileName = "THERMODRAIN-Process-Systems-Capabilities.pdf"; // 39-page capabilities brochure (supplied 8 Dec 2026)

export const overview =
  "THERMODRAIN® Process Systems is a global company with a presence across multiple continents, offering a wide range of solutions under one roof for the chemical and emerging sectors, including solar and semiconductors. Additionally, we offer value-added services to our clients, including comprehensive analyses such as Finite Element Analysis (FEA) and Computational Fluid Dynamics (CFD).";

export const markets = [
  "Bromine / Chlorine / Fluorine",
  "Chemical",
  "Dyes & Pigments",
  "Fertilizer & Pesticides",
  "Ion Exchange Resins",
  "Mineral Processing & Mining",
  "OEM",
  "Oil",
  "Pharmaceutical",
  "Phosphoric / Sulphuric",
  "Pulp & Paper",
  "Semiconductor",
  "Soda Ash",
  "Solar",
  "Steel & Powerplant",
  "Sulfonation & Surfactants",
  "Titanium Dioxide Pigment",
  "Viscose",
  "Water Treatment & Desalination",
];

export const ourProducts = [
  "Storage Systems",
  "Reaction System",
  "Piping & Ducting System",
  "Columns / Towers",
  "Blowers",
  "Pollution Control Equipment",
  "Fluoro Polymer Lining & Coating",
  "Gratings & Railing",
  "Filter Housing",
  "Hoods",
  "Stacks / Chimney",
  "Panel Tank",
];

export const scopeOfWork = [
  "Annual Maintenance",
  "Design & Drawing",
  "Material Selection",
  "Manufacturing",
  "Site Erection",
  "Inspection",
  "CFD, FEA, Stress, Surge, Thermal, Water Hammer, Vibration Analysis",
];

export const materials: { group: string; items: string }[] = [
  { group: "Thermoset composite", items: "FRP / GRP" },
  { group: "Thermoplastics", items: "HDPE, PVC, CPVC" },
  { group: "Polypropylenes", items: "PP, PPR, PPH, PPH2222" },
  { group: "Fluoropolymers", items: "PVDF, MPTFE, PTFE" },
  { group: "Melt-processable fluoropolymers", items: "ETFE, ECTFE, FEP, PFA" },
];

export const designStandardsText =
  "In Fiber Reinforced Plastic (FRP & dual laminate) manufacturing, adhering to design standards, quality processes and skilled man power are crucial for product integrity, functionality, and safety. Our comprehensive guidelines cover material selection, structural design, manufacturing processes, and quality control, ensuring meticulous attention to resins, reinforcement materials, and additives. This adherence guarantees that our products meet performance criteria such as load-bearing capacity, durability, and resistance to environmental factors. Consistency in molding, curing, and finishing processes, along with rigorous quality control, ensures that our products meet established specifications and regulatory requirements. Our strict compliance with these standards results in superior quality, reliability, and client trust.";

export const standards = [
  { region: "European", items: ["BS EN 13121", "BS 4994-1987", "BS 6374"] },
  { region: "American", items: ["ASME RTP-1 2023", "ASME SEC X 2021", "ASTM D 3982-03", "AWWA M-45 & C-950", "ASME NM 2"] },
  { region: "German", items: ["DIN 16965 Part 4 & 5", "DIN 16966 Part 1, 2, 4, 5 & 6", "AD 2000 Merkblatt N1"] },
];

export const vision =
  "To become a global leader in innovative and sustainable non-metallic chemical process equipment, piping and accessories, recognized for our diverse and innovative product offerings that serve a wide array of industries. We aspire to achieve rapid, consistent growth while maintaining the highest standards of quality, delivering timely solutions, and providing exceptional professional services.";

export const mission =
  "To provide superior non-metallic products and innovative solutions specifically designed for industries operating in corrosive environments. We are dedicated to excellence in product performance, superior quality, timely delivery while fostering a culture of integrity and collaboration to create lasting value for our stakeholders and contribute positively to the environment and society.";

export const aboutText = [
  "THERMODRAIN® is the composites brand of Thermoset Poly Products (I) Pvt. Ltd., fighting corrosion since 1967, led by Chairman Jitendra Shah, starting with FRP tanks and vessels. Over 59 years we have grown into a manufacturer of FRP/GRP infrastructure and process products, certified to ISO 9001:2015 and BS EN 124, and exporting to 10+ countries through 35+ distributors.",
  "THERMODRAIN® Process Systems brings that same engineering discipline to corrosive industrial applications: storage tanks, reaction vessels, piping, ducting, scrubbing systems and fluoropolymer linings that offer a reliable alternative to easily corroding steel and a cost-effective substitute for expensive exotic metals.",
];

export const aboutFacts = [
  { value: "1967", label: "Founded" },
  { value: "59", label: "Years" },
  { value: "10+", label: "Export countries" },
  { value: "35+", label: "Distributors" },
];

export const credentials = [
  "Designed to BS EN 13121, ASME RTP-1 and DIN standards",
  "DVS-certified welding manpower",
  "WRAS certification",
  "In-house FEA & CFD analysis",
];

export const fea = {
  intro:
    "Finite Element Analysis (FEA) is a powerful tool for analyzing and designing storage tanks, reactors, pressure vessels, which are critical components in many industrial applications. FEA helps assess the structural integrity, stress distribution, thermal behavior, and other critical factors to ensure that the tank performs safely and efficiently under various conditions.",
  meshing:
    "In Finite Element Analysis (FEA), meshing is a crucial step where the physical domain of a structure or component is discretized into smaller, manageable pieces called elements.",
  meshGeneration: [
    {
      title: "Element type",
      text: "Choose appropriate elements for the tank's geometry. For cylindrical or spherical tanks, shell elements are often used, while solid elements might be used for more detailed analysis of components like the base or reinforcing structures.",
    },
    {
      title: "Mesh refinement",
      text: "Refine the mesh in regions of high stress or complex geometry to capture detailed stress distributions and deformation accurately.",
    },
  ],
  analysisTypes: [
    "Modeling Considerations",
    "Geometry",
    "Material Properties",
    "Loading Conditions",
    "Analysis Types",
    "Structural Analysis",
    "Stress Analysis",
    "Buckling Analysis",
    "Thermal Analysis",
  ],
  tankNote:
    "FRP tanks: The tanks are used as process tanks for 20% caustic soda and for absorbing vapours from the formaldehyde resin production process. They are made from FRP with a spill box on the bottom to catch any leakages or overflows. A large integrated sight glass gives the operator visual confirmation of the liquid level.",
  supportNote: "We also conduct FEA analysis and provide support structures accordingly.",
  images: [
    "finite-element-analysis-fea_x1_fea-model.jpg",
    "finite-element-analysis-fea_x2_fea-model.jpg",
    "finite-element-analysis-fea_x3_fea-model.jpg",
    "finite-element-analysis-fea_x4_fea-model.jpg",
  ],
};

export const siteWorkText =
  "We focus on the manufacturing and installation of tanks and equipment customized to fit our customers' unique requirements at their sites. Our offerings go beyond installation; we provide thorough annual maintenance contracts to guarantee the optimal performance and durability of both tanks and equipment. Additionally, we manage on-site piping and ducting installations, ensuring all components integrate smoothly. Our dedicated team is committed to delivering top-quality solutions and outstanding service at every stage, from the initial consultation through to ongoing support.";

/** Client logos, one block per market (cropped from the four logo sheets in the asset pack). */
export const clientGroups: { title: string; file: string }[] = [
  { title: "Phosphoric", file: "clients/phosphoric.png" },
  { title: "Bromine & derivatives", file: "clients/bromine-derivatives.png" },
  { title: "Chemical & speciality chemical", file: "clients/chemical-speciality-chemical.png" },
  { title: "Chlor-alkali", file: "clients/chlor-alkali.png" },
  { title: "Fertilizer & pesticides", file: "clients/fertilizer-pesticides.png" },
  { title: "Dyes & pigments", file: "clients/dyes-pigments.png" },
  { title: "Sulphuric", file: "clients/sulphuric.png" },
  { title: "Original equipment manufacturers", file: "clients/original-equipment-manufacturers.png" },
  { title: "Steel", file: "clients/steel.png" },
  { title: "Viscose & fibre", file: "clients/viscose-fibre.png" },
  { title: "Pulp & paper", file: "clients/pulp-paper.png" },
  { title: "Water treatment & desalination", file: "clients/water-treatment-desalination.png" },
  { title: "Oil", file: "clients/oil.png" },
  { title: "Catalyst", file: "clients/catalyst.png" },
  { title: "Surfactants & sulphonation", file: "clients/surfactants-sulphonation.png" },
  { title: "Ion exchange resins", file: "clients/ion-exchange-resins.png" },
  { title: "Mineral processing & mining", file: "clients/mineral-processing-mining.png" },
  { title: "Pharmaceutical", file: "clients/pharmaceutical.png" },
  { title: "Consultants & EPC contractors", file: "clients/consultants-epc-contractors.png" },
];

export const rfqLine =
  "Share drawings, media, temperature and pressure; our engineering team will respond with a design and quotation.";

export const mocOptions = [
  "FRP",
  "PP+FRP",
  "PPH+FRP",
  "PVC+FRP",
  "CPVC+FRP",
  "PVDF+FRP",
  "ECTFE+FRP",
  "PFA lined CS",
  "FEP lined CS",
  "Not sure",
];
