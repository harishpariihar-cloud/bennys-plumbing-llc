export interface Service {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  problems: string[];
  process: string[];
  about: string;
  faqs: { q: string; a: string }[];
}

const img = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1`;

export const services: Service[] = [
  {
    slug: 'plumbing-services',
    name: 'Plumbing Services',
    tagline: 'Complete residential and commercial plumbing, handled start to finish.',
    image: img(6419128),
    imageAlt: "Plumber's hands installing pipes inside a home",
    about:
      "Every plumbing job starts with listening. Whether it's a dripping faucet that's been bothering you for weeks or a project you've been planning for months, we figure out exactly what's going on, explain it in plain English, and give you a clear picture of the work before anything begins. From single-family homes to commercial properties across the West Valley, we do the work the way it should be done — no shortcuts, no surprises.",
    problems: [
      'Low water pressure at one fixture or throughout the property',
      'Unexplained spikes in the water bill that suggest a hidden leak',
      'A remodeling or upgrade project that needs plumbing roughed in correctly',
      'Recurring issues a previous contractor never fully fixed',
    ],
    process: [
      'Call (623) 745-0912 and describe what you are seeing',
      'We discuss the likely causes and schedule an on-site visit',
      'A plumber diagnoses the problem and explains your options clearly',
      'Work is completed, tested, and walked through with you before we leave',
    ],
    faqs: [
      {
        q: 'Do you serve both homes and businesses?',
        a: "Yes. Benny's Plumbing LLC handles residential and commercial plumbing across our Arizona service area.",
      },
      {
        q: 'How do I get started?',
        a: 'Everything starts with a phone call. Call (623) 745-0912, describe your plumbing issue, and we will go over the next steps directly.',
      },
    ],
  },
  {
    slug: 'plumbing-repair',
    name: 'Plumbing Repair',
    tagline: 'Drips, clogs, and failures fixed right the first time.',
    image: img(8486928),
    imageAlt: 'Plumber in protective gear holding a wrench during a repair',
    about:
      'A plumbing problem rarely fixes itself — it gets more expensive. Our repair work covers the everyday failures West Valley homeowners run into: running toilets, leaking angle stops, burst washing machine hoses, stubborn clogs, and fixtures that stopped working. We arrive with the parts and tools to fix the problem on the spot whenever possible, and we test every repair before we leave your property.',
    problems: [
      'A faucet, toilet, or pipe that is actively leaking',
      'A drain that backs up no matter what you try',
      'A shutoff valve that won\'t turn or won\'t hold',
      'Water damage staining on walls, ceilings, or cabinet floors',
    ],
    process: [
      'Call and describe the problem — we\'ll tell you anything urgent to do first, like shutting off water',
      'We schedule a visit and arrive with common repair parts on the truck',
      'The plumber pinpoints the cause and quotes the repair before starting',
      'The repair is tested, the work area is cleaned, and you sign off',
    ],
    faqs: [
      {
        q: 'Do you repair all plumbing fixtures?',
        a: 'We repair toilets, faucets, sinks, showers, Bathtub and shower plumbing, garbage disposals, and supply lines — the full range of residential and light commercial fixtures.',
      },
      {
        q: 'What if the repair is urgent?',
        a: 'Call (623) 745-0912 immediately. If water is actively running somewhere it shouldn\'t, shut off the water to that fixture or the whole property and call us right away.',
      },
    ],
  },
  {
    slug: 'drain-cleaning',
    name: 'Drain Cleaning',
    tagline: 'Slow drains and stubborn clogs cleared completely — not just poked through.',
    image: img(10961064),
    imageAlt: 'Wrench resting on a stainless steel kitchen sink',
    about:
      'A clogged drain is one of the most common calls we get, and also one of the most commonly done wrong. A quick snake through the clog gets water moving for a week — then the grease, roots, or scale buildup downstream stops it again. We clear the full line properly, and if a drain keeps backing up, we\'ll tell you what\'s really going on in the line instead of selling you the same temporary fix over and over.',
    problems: [
      'A kitchen sink that drains slowly and gurgles',
      'A shower or tub that pools water around your ankles',
      'A toilet that backs up into the tub or shower when flushed',
      'Sewage smells coming from floor drains or the yard',
    ],
    process: [
      'Call and describe which drains are affected and for how long',
      'We clear the blockage using the right equipment for the line and clog type',
      'Water flow is tested through the whole system, not just the one drain',
      'If the clog points to a deeper line problem, we explain your options',
    ],
    faqs: [
      {
        q: 'Why does my drain keep clogging?',
        a: 'Repeated clogs usually mean buildup or damage deeper in the line — grease in kitchen lines, hair and soap in bath lines, or roots in the sewer. A proper cleaning addresses the whole pipe, not just the clog.',
      },
      {
        q: 'Are chemical drain cleaners safe to use?',
        a: 'We don\'t recommend them. They rarely clear the full clog, they can damage pipes and fixtures, and they make the line hazardous to work on afterward. Call us instead at (623) 745-0912.',
      },
    ],
  },
  {
    slug: 'water-heater-repair',
    name: 'Water Heater Repair',
    tagline: 'No hot water? We diagnose it fast and fix what\'s actually wrong.',
    image: img(35290675),
    imageAlt: 'Technician adjusting fittings on a water heater',
    about:
      'Water heaters in the desert work hard year-round, and hard water scales their elements and tanks faster than in most of the country. Whether you have no hot water at all, lukewarm water that runs out early, or a tank that\'s leaking on the garage floor, we diagnose the real cause first. Sometimes it\'s a part; sometimes the tank is done — either way, you get an honest answer and a clear price.',
    problems: [
      'No hot water, or water that never gets fully hot',
      'Hot water runs out much faster than it used to',
      'Rust-colored water coming from hot taps',
      'Pooled water or active leaking around the tank',
    ],
    process: [
      'Call and describe the symptoms — tank type, age if known, and what changed',
      'We test the elements, thermostat, pressure, and tank condition',
      'You get an honest recommendation: repair the unit or replace it',
      'If it\'s a repair, we fix and test it; if it\'s replacement, we size and quote it',
    ],
    faqs: [
      {
        q: 'Repair or replace — how do I decide?',
        a: 'Tank age, leak location, and repair cost all matter. A leaking tank usually means replacement; a failed element or thermostat on an otherwise healthy tank is usually worth repairing. We give you the straight answer either way.',
      },
      {
        q: 'How fast can you look at my water heater?',
        a: 'Call (623) 745-0912 as soon as you notice the problem. We prioritize water heater calls — especially active leaks — across our service area.',
      },
    ],
  },
  {
    slug: 'water-heater-installation',
    name: 'Water Heater Installation',
    tagline: 'Sized right, installed to code, and built to last.',
    image: img(39885416),
    imageAlt: 'Plumber bending copper pipe for a water heater installation',
    about:
      'A water heater is one of the hardest-working appliances in an Arizona home, and a bad installation shortens its life and can create real safety hazards. We size the unit to your household\'s actual usage, install it to code with proper venting, pans, and expansion control, and set it up to survive our hard water — including options like tankless systems for homes that want endless hot water.',
    problems: [
      'A water heater that is over 10 years old and showing its age',
      'A leaking or rusted tank that needs replacement now',
      'A household that has outgrown the current tank\'s capacity',
      'Interest in upgrading to a tankless or higher-efficiency system',
    ],
    process: [
      'Call and tell us about your current setup and hot water frustrations',
      'We recommend the right type and size for your home and budget',
      'The old unit is removed and disposed of, and the new one is installed to code',
      'We walk you through operation, temperature settings, and maintenance',
    ],
    faqs: [
      {
        q: 'Tank or tankless — which is better?',
        a: 'Tank units cost less upfront and work well for most households. Tankless units cost more to install but heat water on demand and save space. We\'ll walk through your usage and give you an honest recommendation.',
      },
      {
        q: 'How long does installation take?',
        a: 'Most like-for-like tank replacements are completed in a single visit. Call (623) 745-0912 and we\'ll go over the specifics for your home.',
      },
    ],
  },
  {
    slug: 'leak-detection',
    name: 'Leak Detection',
    tagline: 'Finding hidden leaks before they become expensive damage.',
    image: img(5495066),
    imageAlt: 'Water running from a sink tap during a leak check',
    about:
      "The most expensive leaks in Arizona homes are the ones you can't see — under a slab, inside a wall, or along a supply line in the attic. Warning signs show up first: a water bill that climbs for no reason, the sound of running water when everything is off, a warm spot on the floor, or unexplained moisture. We track leaks to their source instead of guessing, which means smaller, cheaper repairs.",
    problems: [
      'A water bill that keeps climbing with no explanation',
      'The sound of running water when all fixtures are off',
      'Warm spots on the floor or a slab, or unexplained damp carpet',
      'Cracks in the foundation or walls, or musty smells from nowhere',
    ],
    process: [
      'Call and describe the signs — your water bill, sounds, and any visible moisture',
      'We test the system systematically to isolate where water is escaping',
      'Once located, we explain exactly what needs to be opened or repaired',
      'The leak is repaired and the system is tested and confirmed dry',
    ],
    faqs: [
      {
        q: 'How do I know if I have a hidden leak?',
        a: 'Check your water meter: note the reading, avoid using water for two hours, and check again. If it moved, water is going somewhere. Call us at (623) 745-0912 and we\'ll find it.',
      },
      {
        q: 'Are slab leaks common in Arizona?',
        a: 'Yes. Hard water, aggressive soil, and homes built on concrete slabs make slab leaks one of the most common serious plumbing problems in the Valley.',
      },
    ],
  },
  {
    slug: 'pipe-repair',
    name: 'Pipe Repair',
    tagline: 'Leaking, corroded, or burst pipes repaired with lasting fixes.',
    image: img(32588548),
    imageAlt: 'Plumber in blue uniform repairing a pipe with a wrench',
    about:
      'Pipes fail for reasons: corrosion from hard water, age, freezing on the few desert nights it happens, or ground movement. We repair supply and drain pipes in walls, attics, cabinets, and slabs — and we fix the cause, not just the symptom. When a section of pipe is the first failure among many, we\'ll tell you honestly whether a spot repair or a broader repipe is the smarter investment.',
    problems: [
      'Visible water where it shouldn\'t be — cabinet, wall, ceiling, or floor',
      'A pipe that has burst or a fitting that has let go',
      'Corrosion, pinholes, or green and white scale on exposed pipes',
      'Water pressure that drops when multiple fixtures run',
    ],
    process: [
      'Call and shut off water at the nearest valve if anything is actively leaking',
      'We locate the failed section and inspect the surrounding pipe condition',
      'You get a clear explanation of the repair — spot fix or larger recommendation',
      'The repair is pressure-tested and the work area is left clean',
    ],
    faqs: [
      {
        q: 'My ceiling is dripping — what do I do first?',
        a: 'Shut off the main water supply to the home, then call (623) 745-0912 immediately. Active ceiling leaks mean a supply line has failed overhead and every minute counts.',
      },
      {
        q: 'Should I repair a pipe or repipe?',
        a: 'If one pipe section failed from age or corrosion, others may not be far behind. We inspect the system, show you what we see, and give you both options with honest pricing.',
      },
    ],
  },
  {
    slug: 'sewer-line-repair',
    name: 'Sewer Line Repair',
    tagline: 'Main line damage diagnosed accurately and repaired properly.',
    image: img(12142829),
    imageAlt: 'Exterior drain and sewer pipes mounted on a wall',
    about:
      'Sewer line problems are among the most stressful plumbing failures a property can have — repeated backups, sewage odors, soggy spots in the yard. Roots, shifted pipe sections, and collapsed or bellied lines are common across the Valley, especially in older neighborhoods. We diagnose the actual condition of the line before quoting anything, so you know whether you need a spot repair or a larger section addressed.',
    problems: [
      'Multiple drains backing up at the same time',
      'Sewage odors inside the property or around the yard',
      'Unusually lush, green patches of lawn or soggy soil along the sewer path',
      'Toilets that gurgle or drain slowly even after snaking',
    ],
    process: [
      'Call and describe the backup pattern — how often, which fixtures, and how long',
      'We assess the main line to find where and why it\'s failing',
      'You get the diagnosis in plain terms with repair options and pricing',
      'The repair is completed, flow-tested, and the site is restored',
    ],
    faqs: [
      {
        q: 'How do I know if it\'s the sewer line and not just a clog?',
        a: 'A single slow drain is usually a local clog. When several fixtures back up together — especially the lowest ones in the house — the main sewer line is the likely culprit. Call us and we\'ll determine which it is.',
      },
      {
        q: 'Do tree roots really break sewer lines?',
        a: 'Yes — roots seek moisture and infiltrate the smallest joint gaps, then expand until they block or break the pipe. It\'s one of the most common main-line failures we see in established Arizona neighborhoods.',
      },
    ],
  },
  {
    slug: 'toilet-repair',
    name: 'Toilet Repair',
    tagline: 'Running, leaking, or loose toilets made right.',
    image: img(6517140),
    imageAlt: 'Man using a modern bathroom sink and toilet area',
    about:
      'A running toilet can silently waste thousands of gallons a month, and a leaking wax ring can rot the floor around it before you see a drop. From flappers and fill valves to full resets and replacements, toilet work is fast, affordable, and worth doing right. If a toilet rocks, leaks at the base, or runs constantly, it\'s costing you money every day it waits.',
    problems: [
      'A toilet that runs constantly or refills on its own',
      'Water or staining around the base of the toilet',
      'A toilet that rocks, wobbles, or feels loose',
      'Weak flushes or a handle that has to be held down',
    ],
    process: [
      'Call and describe what the toilet is doing',
      'We diagnose the internals, the seal, or the mounting — whatever the cause',
      'Most toilet repairs are completed on the spot in a single visit',
      'Everything is tested, and we confirm the fix before we leave',
    ],
    faqs: [
      {
        q: 'Why does my toilet keep running?',
        a: 'Almost always a worn flapper, fill valve, or an incorrectly set float — parts that cost little and waste a lot. We repair all toilet internals in a single visit. Call (623) 745-0912.',
      },
      {
        q: 'Can you install a new toilet too?',
        a: 'Yes. If a repair doesn\'t make sense — cracked tank or bowl, or an old inefficient unit — we can supply and install a quality replacement.',
      },
    ],
  },
  {
    slug: 'garbage-disposal-repair',
    name: 'Garbage Disposal Repair',
    tagline: 'Jammed, humming, or leaking disposals repaired or replaced.',
    image: img(6517149),
    imageAlt: 'Man washing dishes at a kitchen sink with a disposal',
    about:
      'Garbage disposals fail in predictable ways: something jams the impellers, the motor hums but won\'t spin, or the unit leaks from the sink flange or the dishwasher connection. Sometimes it\'s a five-minute fix; sometimes the unit has reached the end of its life. We diagnose it honestly, and if replacement makes more sense, we install a quality unit and connect it correctly — including the drain alignment most DIY installs get wrong.',
    problems: [
      'The disposal hums but won\'t grind, or does nothing at all',
      'It jams repeatedly or trips the reset button constantly',
      'Water leaks under the sink from the disposal body or connections',
      'The drain backs up into the other side of a double sink',
    ],
    process: [
      'Call and describe the behavior — sounds, leaks, and when it started',
      'We check for jams, electrical faults, and connection leaks first',
      'If it can be repaired, we fix it; if not, we quote a replacement',
      'The unit and drain are tested end-to-end, and the work area is cleaned',
    ],
    faqs: [
      {
        q: 'Is my disposal worth repairing?',
        a: 'Jams and minor leaks usually are. A humming motor with a seized armature, a cracked body, or a unit over 10 years old is usually better replaced. We\'ll tell you which situation you\'re in.',
      },
      {
        q: 'What should never go into a disposal?',
        a: 'Grease and oil, fibrous vegetables, bones, coffee grounds, and starchy foods like rice and pasta. These cause most of the jams and clogs we get called out for.',
      },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
