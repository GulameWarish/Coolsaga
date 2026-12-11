export const SERVICES = [
  {
    slug: 'robotic-duct-cleaning',
    title: 'Robotic Duct Cleaning',
    shortDesc: 'Automated 4WD robotic crawlers with rotary brushing and HEPA vacuum extraction for deep internal HVAC duct cleaning.',
    heroImage: '/assets/hero/hero-robotic-duct.webp',
    imageAlt: 'Robotic HVAC duct cleaning crawler inside galvanized air duct',
    beforeAfterImage: '/assets/projects/duct-before-after-new.webp',
    problems: [
      'Accumulated dust, lint, and construction debris in inaccessible overhead ducts',
      'Microbial buildup, mould spores, and musty odours circulating through AC vents',
      'Reduced airflow static pressure and higher chiller/AHU energy draw',
    ],
    methodology: [
      'Pre-cleaning robotic CCTV video inspection to map dust load and duct geometry',
      'Negative-pressure HEPA vacuum containment to prevent dust escaping into rooms',
      'Robotic crawler deployment with pneumatic rotary brushes & air-whip agitation',
      'Optional HVAC-safe antimicrobial misting and post-cleaning CCTV verification report',
    ],
    benefits: [
      'Reaches long, narrow, and hazardous duct runs without dismantling false ceilings',
      'Visual before-and-after photo & video proof for facility audits',
      'Improves indoor air quality and restores designed HVAC airflow',
    ],
    applications: ['Hospitals & Cleanrooms', 'Hotels & Resorts', 'IT Parks & Corporate Offices', 'Pharmaceutical Facilities'],
    faqs: [
      {
        q: 'Does robotic duct cleaning require breaking false ceilings?',
        a: 'No. Robotic crawlers enter through existing AHU plenums, diffusers, or small resealable access panels, minimizing disruption.',
      },
      {
        q: 'Do you provide before-and-after inspection footage?',
        a: 'Yes. Every robotic cleaning project includes pre- and post-cleaning CCTV visual documentation.',
      },
    ],
  },
  {
    slug: 'normal-duct-cleaning',
    title: 'Normal HVAC Duct Cleaning',
    shortDesc: 'Thorough mechanical brushing, rotary whip agitation, and HEPA vacuuming for residential, commercial, and industrial AC ducts.',
    heroImage: '/assets/duct-cleaning/hvac-clean-galvanized.webp',
    imageAlt: 'Clean galvanized commercial HVAC air duct interior after mechanical cleaning',
    beforeAfterImage: '/assets/projects/duct-comparison.jpg',
    problems: [
      'Dust and allergen accumulation inside residential and commercial AC ducting',
      'Blocked supply grilles, uneven room cooling, and musty startup smells',
      'Post-renovation gypsum and cement dust trapped inside air ducts',
    ],
    methodology: [
      'Initial duct inspection and register/diffuser removal',
      'Mechanical rotary brush & compressed air agitation along supply and return runs',
      'High-CFM HEPA vacuum extraction and register washing',
      'Preventive maintenance checklist and airflow verification',
    ],
    benefits: [
      'Cleaner air delivery for homes, offices, clinics, and showrooms',
      'Reduces load on blower motors and cooling coils',
      'Cost-effective scheduled preventive maintenance',
    ],
    applications: ['Residential Villas & Apartments', 'Offices & Retail Stores', 'Educational Institutions', 'Commercial Buildings'],
    faqs: [
      {
        q: 'How often should HVAC air ducts be cleaned?',
        a: 'Commercial buildings typically schedule duct cleaning every 12–24 months, or immediately after interior renovation.',
      },
    ],
  },
  {
    slug: 'cctv-duct-inspection',
    title: 'CCTV Duct Inspection',
    shortDesc: 'High-definition pan-tilt-zoom robotic camera inspection inside HVAC ducts to diagnose contamination, leaks, and blockages.',
    heroImage: '/assets/projects/duct-before-after-new.webp',
    imageAlt: 'CCTV robotic duct inspection showing before and after internal duct condition',
    beforeAfterImage: '/assets/duct-cleaning/hvac-clean-galvanized.webp',
    problems: [
      'Unknown internal duct cleanliness in sealed false-ceiling networks',
      'Suspected damper jams, torn insulation liners, or pest/moisture intrusion',
      'Need for objective inspection evidence before and after duct cleaning',
    ],
    methodology: [
      'Deployment of illuminated HD crawler camera inside supply and return ducts',
      'Live video monitoring of joints, turning vanes, dampers, and internal surfaces',
      'Timestamped visual capture and technical inspection report with recommendations',
    ],
    benefits: [
      'Pinpoints exact contamination or mechanical defects without guesswork',
      'Supports facility hygiene audits and preventive maintenance planning',
    ],
    applications: ['Hospitals', 'Hotels', 'IT Parks', 'Industrial & Pharma Facilities'],
    faqs: [
      {
        q: 'Can we book CCTV duct inspection before committing to full cleaning?',
        a: 'Yes, CoolSaga offers standalone CCTV duct inspection so you can see the exact internal condition first.',
      },
    ],
  },
  {
    slug: 'kitchen-exhaust-cleaning',
    title: 'Commercial Kitchen Exhaust Cleaning',
    shortDesc: 'Deep degreasing of kitchen hoods, baffle filters, exhaust ducts, and extractor fans aligned with NFPA 96 fire-safety practices.',
    heroImage: '/assets/services/kitchen-hood-clean.webp',
    imageAlt: 'Cleaned stainless steel commercial kitchen exhaust hood and baffle filters',
    beforeAfterImage: '/assets/industries/kitchen-hotel-hood.webp',
    problems: [
      'Flammable grease, oil, and carbon buildup inside kitchen hoods and vertical exhaust risers',
      'Reduced smoke extraction causing hot, smoky commercial kitchens',
      'Fire hazards and hygiene audit risks in restaurants and hotel kitchens',
    ],
    methodology: [
      'Kitchen equipment masking and protective containment',
      'Food-safe alkaline degreasing, hot-water pressure washing, and mechanical scraping of hoods, plenums, and ducts',
      'Exhaust fan impeller & housing degreasing and drain-trap containment',
      'Cleaning guided by applicable NFPA 96 maintenance practices with before/after photo documentation',
    ],
    benefits: [
      'Significantly lowers kitchen grease-fire risk',
      'Restores hood suction and improves chef working comfort',
      'Supports internal safety and hygiene audits',
    ],
    applications: ['Restaurants & Cloud Kitchens', 'Hotels & Resorts', 'Hospital Canteens', 'Banquet Halls & Food Courts'],
    faqs: [
      {
        q: 'Can kitchen exhaust cleaning be done overnight after service hours?',
        a: 'Yes, we schedule commercial kitchen hood and duct degreasing during night hours so your kitchen operations are never interrupted.',
      },
    ],
  },
  {
    slug: 'pipeline-cleaning',
    title: 'Pipeline Cleaning',
    shortDesc: 'Internal inspection and high-pressure mechanical/hydro-cleaning for industrial and utility pipelines.',
    heroImage: '/assets/services/pipeline-cctv-collage.webp',
    imageAlt: 'Industrial pipeline internal CCTV inspection and scale removal comparison',
    beforeAfterImage: '/assets/services/pipeline-cctv-collage.webp',
    problems: [
      'Mineral scale, rust, sludge, and process residue restricting pipeline flow',
      'Pressure drops and pump cavitation in commercial and industrial utility lines',
    ],
    methodology: [
      'Internal CCTV pipeline inspection to assess scale thickness and blockage',
      'Targeted hydro-jetting, descaling, and debris flushing',
      'Post-cleaning inspection and flow verification',
    ],
    benefits: [
      'Restores pipeline diameter and flow efficiency',
      'Prevents premature pipe corrosion and pump overload',
    ],
    applications: ['Industrial Facilities', 'Commercial Complexes', 'Hotels & Hospitals'],
    faqs: [
      {
        q: 'What pipe sizes can CoolSaga inspect and clean?',
        a: 'We inspect and clean a wide range of commercial and industrial utility pipelines; share your pipe diameter and length for a tailored methodology.',
      },
    ],
  },
  {
    slug: 'chilled-water-cleaning',
    title: 'Chilled Water System Cleaning',
    shortDesc: 'Chilled water pipeline flushing, sludge & biofilm removal, and condenser tube cleaning for central HVAC plants.',
    heroImage: '/assets/services/chiller-condenser-tubes.webp',
    imageAlt: 'Chiller condenser tubes cleaning and descaling maintenance',
    beforeAfterImage: '/assets/industrial/sludge-separator-plant.webp',
    problems: [
      'Black iron oxide sludge, biological fouling, and scale inside chilled water loops',
      'Fouled AHU/FCU coils and rising chiller approach temperatures',
      'Higher pump energy consumption and poor cooling transfer',
    ],
    methodology: [
      'Water quality & differential pressure assessment across chilled water headers',
      'Controlled chemical/biocide circulation and high-velocity system flushing',
      'Strainer, Y-trap, and condenser tube mechanical brushing & sludge separation',
    ],
    benefits: [
      'Improves heat transfer efficiency across chillers, AHUs, and FCUs',
      'Protects control valves and heat exchangers from clogging',
    ],
    applications: ['Hospitals', 'Hotels', 'IT Parks', 'Pharmaceutical & Industrial Plants'],
    faqs: [
      {
        q: 'When does a chilled water system need flushing?',
        a: 'If you notice sluggish AHU cooling, high chiller approach temperatures, or dark/sludgy strainer water, a system flush is recommended.',
      },
    ],
  },
  {
    slug: 'ahu-cleaning',
    title: 'AHU Cleaning & Sanitization',
    shortDesc: 'Complete Air Handling Unit coil washing, blower cleaning, drain-pan treatment, filter maintenance, and chamber disinfection.',
    heroImage: '/assets/services/ahu-hall-clean.webp',
    imageAlt: 'Clean commercial Air Handling Unit (AHU) chamber and coil maintenance',
    beforeAfterImage: '/assets/services/ahu-hall-clean.webp',
    problems: [
      'Clogged cooling coils restricting airflow and causing high static pressure',
      'Biofilm and algae growth in condensate drain pans causing foul odours',
      'Dust-laden blowers and bypassed filters degrading indoor air quality',
    ],
    methodology: [
      'Lockout-tagout safety isolation and pre-filter/fine-filter removal',
      'Controlled coil chemical washing and low-pressure rinsing of fins',
      'Blower wheel, housing, drain pan, and internal double-skin chamber disinfection',
      'Maintenance recommendations for belt tension, seals, and filter stages',
    ],
    benefits: [
      'Restores cooling capacity and lowers AHU fan power draw',
      'Eliminates microbial odour sources at the air-handling source',
    ],
    applications: ['Hospitals & OTs', 'Pharmaceutical Facilities', 'Hotels', 'Corporate Offices & Malls'],
    faqs: [
      {
        q: 'How long does an AHU cleaning take?',
        a: 'Depending on AHU CFM capacity and coil condition, most units are cleaned, sanitized, and recommissioned within a few hours.',
      },
    ],
  },
  {
    slug: 'dg-stack-cleaning',
    title: 'DG Stack Cleaning',
    shortDesc: 'Diesel Generator exhaust stack inspection, soot & carbon residue removal, and preventive stack maintenance.',
    heroImage: '/assets/industrial/chimney-factory-stack.webp',
    imageAlt: 'Industrial exhaust and DG stack cleaning service',
    beforeAfterImage: '/assets/industrial/chimney-factory-stack.webp',
    problems: [
      'Heavy carbon soot and unburnt oil residue inside DG exhaust stacks',
      'Increased exhaust backpressure reducing generator efficiency',
      'Fire hazard from accumulated soot and emission smoke plumes',
    ],
    methodology: [
      'Safe stack isolation and internal visual/CCTV inspection',
      'Mechanical soot brushing, vacuum extraction, and residue collection',
      'Inspection reporting and preventive maintenance schedule',
    ],
    benefits: [
      'Reduces exhaust backpressure and protects DG turbochargers',
      'Minimizes soot fire risk and visible stack emissions',
    ],
    applications: ['IT Parks', 'Hospitals', 'Hotels', 'Commercial & Industrial Buildings'],
    faqs: [
      {
        q: 'Why is DG exhaust stack cleaning important?',
        a: 'Soot buildup increases backpressure on the engine and poses a thermal ignition risk during prolonged backup runs.',
      },
    ],
  },
  {
    slug: 'indoor-air-quality',
    title: 'Indoor Air Quality Testing',
    shortDesc: 'Calibrated indoor air quality assessment measuring PM2.5, PM10, CO2, temperature, humidity, and HVAC hygiene.',
    heroImage: '/assets/services/iaq-co2-meter.webp',
    imageAlt: 'Indoor Air Quality (IAQ) CO2 and particulate testing meter in commercial facility',
    beforeAfterImage: '/assets/industries/hospital-sterile.webp',
    problems: [
      'Occupant fatigue, headaches, and stuffiness in sealed air-conditioned buildings',
      'Suspected high CO2 levels due to inadequate fresh-air ventilation',
      'Dust particulate complaints in hospitals, offices, and pharma spaces',
    ],
    methodology: [
      'Multi-zone calibrated sampling for CO2, PM2.5, PM10, TVOC, temperature, and RH',
      'Visual HVAC & AHU fresh-air intake evaluation',
      'Structured technical IAQ report with actionable remediation steps',
    ],
    benefits: [
      'Data-backed visibility into indoor air health',
      'Identifies ventilation bottlenecks vs. duct contamination',
    ],
    applications: ['Corporate Offices', 'Hospitals', 'Schools & Colleges', 'Hotels & Pharma'],
    faqs: [
      {
        q: 'What parameters are covered in your IAQ assessment?',
        a: 'Our assessment evaluates particulate matter (PM2.5/PM10), CO2 concentration, temperature, relative humidity, and HVAC hygiene indicators.',
      },
    ],
  },
  {
    slug: 'annual-maintenance',
    title: 'Annual Maintenance Contracts (AMC)',
    shortDesc: 'Scheduled preventive HVAC maintenance, seasonal duct/AHU hygiene checks, and priority breakdown support.',
    heroImage: '/assets/hvac/outdoor-testing-gauges.jpg',
    imageAlt: 'HVAC engineer performing scheduled preventive AMC inspection',
    beforeAfterImage: '/assets/hvac/outdoor-control-pcb.jpg',
    problems: [
      'Unexpected AC breakdowns during peak Gujarat summer months',
      'Gradual energy efficiency loss from neglected coils and dirty filters',
      'Uncoordinated multiple vendors for AC repair vs. duct cleaning',
    ],
    methodology: [
      'Asset tagging and baseline health audit of all HVAC & ventilation units',
      'Scheduled quarterly preventive servicing (coils, drains, electricals, pressures)',
      'Optional integrated annual AHU & duct cleaning coverage',
    ],
    benefits: [
      'Predictable annual maintenance budgeting',
      'Extended equipment lifespan and lower energy bills',
      'Single-partner accountability for both cooling and air hygiene',
    ],
    applications: ['Corporate Offices', 'Hospitals & Clinics', 'Hotels & Restaurants', 'Residential Societies'],
    faqs: [
      {
        q: 'Do you offer both comprehensive and non-comprehensive AMCs?',
        a: 'Yes, we tailor AMC plans to your equipment age, brand, and operational criticality.',
      },
    ],
  },
];
