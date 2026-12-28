export interface Area {
  slug: string;
  name: string;
  county: string;
  intro: string;
  context: string[];
  faq: { q: string; a: string };
}

export const areas: Area[] = [
  {
    slug: 'glendale-az',
    name: 'Glendale',
    county: 'Maricopa County',
    intro:
      "Glendale is where Benny's Plumbing LLC calls home. From the historic homes around Catlin Court and downtown Glendale to the newer subdivisions stretching toward the Loop 101, our crews work these streets every day — which means familiar plumbing, faster arrival windows, and neighbors we answer to.",
    context: [
      'Our home base city — the core of our West Valley service operation',
      'Homes near downtown Glendale, Catlin Court, and the State Farm Stadium district',
      'Quick access along Loop 101, Grand Avenue (US 60), and Glendale Avenue',
      'A mix of mid-century homes and newer slab construction, each with very different plumbing needs',
    ],
    faq: {
      q: 'Are you a plumber based in Glendale, AZ?',
      a: "Yes. Benny's Plumbing LLC is based in Glendale, AZ, and plumbing service in Glendale is the core of our business. Call (623) 745-0912 and we'll discuss what you need.",
    },
  },
  {
    slug: 'phoenix-az',
    name: 'Phoenix',
    county: 'Maricopa County',
    intro:
      "Arizona's capital is enormous, so we focus our Phoenix plumbing work on the West Valley side of the city — the neighborhoods between I-17 and the Loop 101 that sit closest to our Glendale shop. Desert summers push every water line, water heater, and sewer line here harder than almost anywhere else in the country.",
    context: [
      'We serve the West Phoenix neighborhoods adjacent to Glendale and Maryvale',
      'Convenient reach via I-17, Loop 101, and Thunderbird Road',
      'Extreme desert heat is hard on exterior pipes, pressure regulators, and water heaters',
      'From older post-war block homes to large new subdivisions',
    ],
    faq: {
      q: 'Does Benny\'s Plumbing LLC serve Phoenix?',
      a: 'Yes. We serve the West Valley side of Phoenix, AZ — the neighborhoods near Glendale, Maryvale, and Deer Valley. Call (623) 745-0912 to confirm coverage for your address.',
    },
  },
  {
    slug: 'peoria-az',
    name: 'Peoria',
    county: 'Maricopa County',
    intro:
      'Peoria runs directly into our home territory along the Loop 101, so plumbing calls here are minutes — not a trek — from our Glendale base. From the established Arrowhead neighborhoods to the master-planned communities out toward Vistancia, we handle the full range of residential plumbing work.',
    context: [
      'North of Glendale along Loop 101 — one of our fastest arrival areas',
      'Established Arrowhead-area homes with aging original plumbing',
      'Newer master-planned communities west of Lake Pleasant Parkway',
      'Family neighborhoods where slab leaks and water heater failures are common calls',
    ],
    faq: {
      q: 'Do you provide plumbing service in Peoria, AZ?',
      a: "Yes. Peoria, AZ is part of our regular West Valley service area. Call Benny's Plumbing LLC at (623) 745-0912 and describe the plumbing issue you're seeing.",
    },
  },
  {
    slug: 'surprise-az',
    name: 'Surprise',
    county: 'Maricopa County',
    intro:
      "Surprise is one of Arizona's fastest-growing cities, and its plumbing reflects it: street after street of newer slab-built homes fed by hard desert water, plus established communities along the Grand Avenue corridor. We serve Surprise regularly from Glendale up US 60.",
    context: [
      'Northwest of our Glendale base along the Grand Avenue (US 60) corridor',
      'Newer subdivisions where builder-grade water heaters and pressure regulators age fast',
      'Extremely hard water accelerates scale in pipes, valves, and fixtures',
      'Nearby Sun City West and El Mirage neighborhoods also covered',
    ],
    faq: {
      q: 'Do you serve Surprise, AZ for plumbing work?',
      a: "Yes. Surprise, AZ is inside our West Valley service area. Call (623) 745-0912 and tell us what's happening — a clog, a leak, or a water heater issue — and we'll walk you through the next step.",
    },
  },
  {
    slug: 'sun-city-az',
    name: 'Sun City',
    county: 'Maricopa County',
    intro:
      "Sun City's homes were built in the 1960s and 1970s, which makes it one of the most plumbing-sensitive communities we serve. Original galvanized and copper lines, decades-old water heaters, and concrete slab construction mean leaks here often hide until they've done real damage. We know these homes well.",
    context: [
      'Historic retirement community just west of Glendale along Grand Avenue and Loop 101',
      'Original 1960s-era plumbing nearing or past end of life in many homes',
      'Slab-leak detection and pipe repair are frequent needs in this community',
      'Recreation centers and commercial facilities also need dependable plumbing partners',
    ],
    faq: {
      q: 'Do you work in Sun City, AZ?',
      a: "Yes. Sun City, AZ is a regular part of our service area, and we're familiar with the original plumbing found in these 1960s homes. Call (623) 745-0912 to discuss your situation.",
    },
  },
  {
    slug: 'goodyear-az',
    name: 'Goodyear',
    county: 'Maricopa County',
    intro:
      'Goodyear sits southwest of Glendale along the I-10 and Loop 303 corridors, and it is growing as fast as anywhere in the state. Between the Estrella foothills communities and the homes around the city core, we handle everything from new-construction warranty plumbing to failing water heaters in established neighborhoods.',
    context: [
      'Southwest Valley city reachable quickly via I-10 and the Loop 303',
      'Rapid growth means a mix of very new homes and fast-aging first-generation plumbing',
      'Estrella-area homes and the historic downtown district both served',
      'Hard West Valley water is tough on fixtures and water heaters alike',
    ],
    faq: {
      q: 'Is Goodyear, AZ part of your service area?',
      a: "Yes. Goodyear, AZ is within our West Valley service area. Call Benny's Plumbing LLC at (623) 745-0912 and we'll discuss the plumbing service you need.",
    },
  },
  {
    slug: 'avondale-az',
    name: 'Avondale',
    county: 'Maricopa County',
    intro:
      "Avondale borders our home territory to the south, sitting where the Loop 101 meets I-10. Its growing family neighborhoods and older central district give our crews a full workload — from running toilets and clogged kitchen drains to water heater replacements that can't wait.",
    context: [
      'Directly south of Glendale — a core part of our daily service territory',
      'Fast access via Loop 101, I-10, and Avondale Boulevard',
      'A mix of established neighborhoods and rapid new construction',
      'Close to Phoenix Raceway and the West Valley entertainment corridor',
    ],
    faq: {
      q: 'Do you provide plumbing in Avondale, AZ?',
      a: "Yes. Avondale, AZ is a core part of our service area, minutes from our Glendale base. Call (623) 745-0912 to speak with our team about your plumbing needs.",
    },
  },
  {
    slug: 'el-mirage-az',
    name: 'El Mirage',
    county: 'Maricopa County',
    intro:
      "El Mirage sits along Grand Avenue between Surprise and Youngtown, blending older neighborhoods — including long-established mobile-home communities where supply lines and shutoff valves fail with age — with newer subdivisions pushing north. We're in El Mirage regularly.",
    context: [
      'Northwest Valley city along the US 60 (Grand Avenue) corridor',
      'Older manufactured and mobile-home communities with aging supply lines',
      'Newer subdivision growth on the city\'s north side',
      'Between our Surprise and Youngtown service areas',
    ],
    faq: {
      q: 'Does Benny\'s Plumbing LLC cover El Mirage, AZ?',
      a: "Yes. El Mirage, AZ is part of our Northwest Valley service area. Call (623) 745-0912 and describe the plumbing problem — we'll explain what to do next.",
    },
  },
  {
    slug: 'youngtown-az',
    name: 'Youngtown',
    county: 'Maricopa County',
    intro:
      "Youngtown may be small, but its plumbing challenges aren't: this compact town between Sun City and El Mirage is home to some of the West Valley's oldest housing stock. Supply lines, angle stops, and water heaters that were installed decades ago are everyday work for our crews.",
    context: [
      'Small town on Lake Pleasant Parkway between Sun City and El Mirage',
      'Established community with aging original plumbing systems',
      'Water heater replacement and leak repair are our most common calls here',
      'Minutes from our Glendale base via Grand Avenue',
    ],
    faq: {
      q: 'Do you serve Youngtown, AZ?',
      a: "Yes. Youngtown, AZ is within our West Valley service area. Call Benny's Plumbing LLC at (623) 745-0912 to discuss the plumbing service you need.",
    },
  },
  {
    slug: 'scottsdale-az',
    name: 'Scottsdale',
    county: 'Maricopa County',
    intro:
      "Scottsdale sits on the east side of the Valley, and our crews cross town for customers who call us there — from the older homes near Old Town to the large properties in north Scottsdale. Seasonal residents and second homes make this a city where a small unnoticed leak can become a very expensive problem.",
    context: [
      'East Valley city served by appointment from our West Valley base',
      'Older districts near Old Town and newer estates in north Scottsdale',
      'Many seasonal and vacation homes — silent leaks can run for months',
      'High-end fixtures and finishes that demand careful workmanship',
    ],
    faq: {
      q: 'Will you take plumbing jobs in Scottsdale, AZ?',
      a: "Yes. We serve Scottsdale, AZ by appointment from our Glendale base. Call (623) 745-0912, tell us where you're located and what the issue is, and we'll confirm the next step.",
    },
  },
];

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug);
export const areaNames = areas.map((a) => a.name);
