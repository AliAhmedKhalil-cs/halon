// File: lib/data/products.ts
export type ProductItem = {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  specs: {
    label: string;
    value: string;
  }[];
};

export type ProductCategory = {
  index: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  products: ProductItem[];
};

export const productCategories: ProductCategory[] = [
  {
    index: "01",
    slug: "fire-extinguisher",
    title: "Fire Extinguisher",
    description:
      "Portable and industrial fire extinguishers engineered for residential, commercial, and industrial fire protection.",
    tags: ["Portable", "Industrial", "Certified"],
    products: [
      {
        slug: "portable-fire-extinguisher",
        title: "Portable Fire Extinguisher",
        shortDescription:
          "Compact fire extinguisher prepared for facilities, offices, shops, and controlled operating environments.",
        overview:
          "A reliable portable extinguisher category designed for fast response, easy handling, and broad facility readiness.",
        specs: [
          { label: "Application", value: "Residential / Commercial" },
          { label: "System Type", value: "Portable" },
          { label: "Support", value: "Request Quote" },
        ],
      },
      {
        slug: "industrial-fire-extinguisher",
        title: "Industrial Fire Extinguisher",
        shortDescription:
          "Heavy-duty extinguisher category prepared for factories, warehouses, and demanding spaces.",
        overview:
          "An industrial extinguisher option focused on fire readiness, durability, and operational environments.",
        specs: [
          { label: "Application", value: "Industrial" },
          { label: "System Type", value: "Heavy Duty" },
          { label: "Support", value: "Technical Inquiry" },
        ],
      },
    ],
  },
  {
    index: "02",
    slug: "dry-chemical-powder",
    title: "Dry Chemical Powder",
    description:
      "High-performance dry chemical fire suppression agents designed for fast response across multiple fire risks.",
    tags: ["ABC Powder", "Fast Response", "Suppression"],
    products: [
      {
        slug: "abc-dry-chemical-powder",
        title: "ABC Dry Chemical Powder",
        shortDescription:
          "Dry chemical agent prepared for multi-purpose fire suppression and extinguisher refilling needs.",
        overview:
          "ABC powder is positioned for broad fire response applications, supporting different operating environments.",
        specs: [
          { label: "Agent Type", value: "Dry Chemical" },
          { label: "Use Case", value: "Multi-purpose" },
          { label: "Packaging", value: "Upon Request" },
        ],
      },
    ],
  },
  {
    index: "03",
    slug: "fire-fighting-foam-concentrates",
    title: "Fire Fighting Foam Concentrates",
    description:
      "Foam concentrates prepared for flammable liquid hazards, industrial facilities, and high-risk fire scenarios.",
    tags: ["Foam", "Liquid Fires", "Industrial"],
    products: [
      {
        slug: "fire-fighting-foam-concentrate",
        title: "Fire Fighting Foam Concentrate",
        shortDescription:
          "Foam concentrate category for industrial fire protection and liquid hazard response.",
        overview:
          "Foam concentrate solutions support fire response where surface coverage, vapor suppression, and industrial readiness matter.",
        specs: [
          { label: "Agent Type", value: "Foam Concentrate" },
          { label: "Use Case", value: "Liquid Fire Hazards" },
          { label: "Support", value: "Technical Inquiry" },
        ],
      },
    ],
  },
  {
    index: "04",
    slug: "fire-fighting-pumps",
    title: "Fire Fighting Pumps",
    description:
      "Pump systems supporting critical fire protection infrastructure, water movement, and pressure readiness.",
    tags: ["Pumps", "Pressure", "Infrastructure"],
    products: [
      {
        slug: "fire-fighting-pump-system",
        title: "Fire Fighting Pump System",
        shortDescription:
          "Fire pump system category prepared for buildings, factories, and industrial fire networks.",
        overview:
          "Fire pump systems support water pressure readiness and critical infrastructure protection.",
        specs: [
          { label: "System Type", value: "Pump System" },
          { label: "Application", value: "Facility Infrastructure" },
          { label: "Support", value: "Project Inquiry" },
        ],
      },
    ],
  },
  {
    index: "05",
    slug: "fire-suppression-system",
    title: "Fire Suppression System",
    description:
      "Integrated fire suppression systems for facilities, equipment rooms, and sensitive operating environments.",
    tags: ["Integrated", "Facilities", "Protection"],
    products: [
      {
        slug: "automatic-fire-suppression-system",
        title: "Automatic Fire Suppression System",
        shortDescription:
          "Integrated suppression category prepared for facilities, equipment spaces, and industrial risk areas.",
        overview:
          "Suppression systems are designed to support fast response and targeted protection in critical environments.",
        specs: [
          { label: "System Type", value: "Automatic Suppression" },
          { label: "Application", value: "Facilities / Equipment Rooms" },
          { label: "Support", value: "System Inquiry" },
        ],
      },
    ],
  },
  {
    index: "06",
    slug: "fire-retardant",
    title: "Fire Retardant",
    description:
      "Retardant and insulating solutions built to reduce flame spread and improve material safety performance.",
    tags: ["Retardant", "Insulation", "Material Safety"],
    products: [
      {
        slug: "fire-retardant-solution",
        title: "Fire Retardant Solution",
        shortDescription:
          "Retardant solution category prepared to support material safety and flame-spread reduction.",
        overview:
          "Fire retardant solutions support safer materials and controlled fire behavior in selected applications.",
        specs: [
          { label: "Category", value: "Retardant" },
          { label: "Use Case", value: "Material Protection" },
          { label: "Support", value: "Technical Inquiry" },
        ],
      },
    ],
  },
  {
    index: "07",
    slug: "cabins",
    title: "Cabins",
    description:
      "Fire protection cabinets and cabin solutions prepared for organized equipment access and facility safety.",
    tags: ["Cabinets", "Storage", "Access"],
    products: [
      {
        slug: "fire-cabinet",
        title: "Fire Cabinet",
        shortDescription:
          "Fire cabinet category for organized storage of fire protection equipment and accessories.",
        overview:
          "Fire cabinets support fast access, organized equipment placement, and facility safety readiness.",
        specs: [
          { label: "Category", value: "Cabinet" },
          { label: "Application", value: "Facility Safety" },
          { label: "Support", value: "Request Quote" },
        ],
      },
    ],
  },
  {
    index: "08",
    slug: "anti-bacteria",
    title: "Anti Bacteria",
    description:
      "Anti-bacteria product category supporting specialized facility environments and hygienic applications.",
    tags: ["Hygiene", "Facilities", "Protection"],
    products: [
      {
        slug: "anti-bacteria-solution",
        title: "Anti Bacteria Solution",
        shortDescription:
          "Specialized anti-bacteria product category for facility-focused environments.",
        overview:
          "Anti-bacteria products support selected environments where surface hygiene and facility protection matter.",
        specs: [
          { label: "Category", value: "Anti Bacteria" },
          { label: "Application", value: "Facilities" },
          { label: "Support", value: "Inquiry" },
        ],
      },
    ],
  },
  {
    index: "09",
    slug: "concrete-paving-tiles",
    title: "Concrete Paving Tiles",
    description:
      "Concrete paving tile category supporting facility surfaces, industrial areas, and operational environments.",
    tags: ["Concrete", "Paving", "Facility"],
    products: [
      {
        slug: "concrete-paving-tile",
        title: "Concrete Paving Tile",
        shortDescription:
          "Paving tile category prepared for facility and operational surface applications.",
        overview:
          "Concrete paving tiles support durable facility surfaces and industrial space organization.",
        specs: [
          { label: "Category", value: "Concrete" },
          { label: "Application", value: "Facility Surface" },
          { label: "Support", value: "Request Quote" },
        ],
      },
    ],
  },
  {
    index: "10",
    slug: "anti-humidity",
    title: "Anti-Humidity",
    description:
      "Anti-humidity products supporting protection, storage conditions, and selected facility requirements.",
    tags: ["Humidity", "Protection", "Storage"],
    products: [
      {
        slug: "anti-humidity-solution",
        title: "Anti-Humidity Solution",
        shortDescription:
          "Anti-humidity category prepared for selected protection and storage applications.",
        overview:
          "Anti-humidity solutions support environments where moisture control and product protection are important.",
        specs: [
          { label: "Category", value: "Anti-Humidity" },
          { label: "Application", value: "Storage / Facility" },
          { label: "Support", value: "Inquiry" },
        ],
      },
    ],
  },
  {
    index: "11",
    slug: "accessories",
    title: "Accessories",
    description:
      "Valves, hoses, couplings, gauges, nozzles, brackets, and fire-fighting system support components.",
    tags: ["Valves", "Hoses", "Gauges"],
    products: [
      {
        slug: "fire-fighting-accessories",
        title: "Fire Fighting Accessories",
        shortDescription:
          "Accessory category covering valves, hoses, couplings, gauges, and support components.",
        overview:
          "Accessories support installation, maintenance, and operation of complete fire protection systems.",
        specs: [
          { label: "Category", value: "Accessories" },
          { label: "Application", value: "Fire Systems" },
          { label: "Support", value: "Request Quote" },
        ],
      },
    ],
  },
];

export function getCategoryBySlug(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}

export function getProductBySlug(slug: string) {
  for (const category of productCategories) {
    const product = category.products.find((item) => item.slug === slug);

    if (product) {
      return {
        product,
        category,
      };
    }
  }

  return null;
}

export const allProducts = productCategories.flatMap((category) =>
  category.products.map((product) => ({
    ...product,
    categoryTitle: category.title,
    categorySlug: category.slug,
  }))
);
