
export type Service = {
  slug: string
  title: string
  summary: string
  intro: string
  image: string
  imageAlt: string
  scope: string[]
  icon: string
}

export const services: Service[] = [
  {
    slug: 'asset-integrity',
    title: 'Asset Integrity & Reliability',
    summary:
      'Reliability programmes and asset performance support across the operating life cycle.',
    intro:
      'We support performance evaluation and prediction to improve system safety, reliability and maintainability. Our work spans reliability engineering, failure analysis and programme management across the asset life cycle.',
    image: '/images/hero/engr.jpg',
    imageAlt: 'Offshore oil and gas facility at dusk',
    icon: 'Gauge',
    scope: [
      'Equipment and asset walkdowns',
      'Reliability engineering',
      'Preventive maintenance optimisation',
      'Predictive maintenance programme development',
      'Spare parts programme',
      'Planning and scheduling',
      'Reliability programme implementation',
      'Failure analysis and performance improvement',
    ],
  },
  {
    slug: 'fabric-maintenance',
    title: 'Fabric Maintenance',
    summary:
      'Onshore and offshore fabric maintenance, access and coating support.',
    intro:
      'Fabric maintenance activities support onshore and offshore requirements, from condition surveys and surface preparation to coating solutions and construction support.',
    image: '/images/services/fabrication.png',
    imageAlt: 'Industrial steel fabrication and maintenance work',
    icon: 'Hammer',
    scope: [
      'Condition surveys',
      'Ice, hydro and grit blasting',
      'Single and plural-component coating solutions',
      'Passive fire protection',
      'Insulation and cladding jacketing',
      'Rope access, netting and rigging',
      'Scaffolding and robotics',
      'Construction support',
    ],
  },
  {
    slug: 'corrosion-monitoring-ndt',
    title: 'Corrosion Monitoring, Inspection & NDT',
    summary:
      'Conventional and specialist inspection to help clients monitor asset condition.',
    intro:
      'Inspection and non-destructive testing supports plant reliability, operational safety and asset life. MVC Controls provides conventional and specialist inspection services with efficient project management.',
    image: '/images/services/industrial-inspection.png',
    imageAlt: 'African technician performing an ultrasonic pipe inspection',
    icon: 'ScanSearch',
    scope: [
      'General inspection and risk-based inspection',
      'Corrosion monitoring, mapping and survey',
      'Coating and welding inspection',
      'Ultrasonic Testing (UT)',
      'Penetrant Testing (PT) and Magnetic Testing (MT)',
      'Long and Short Range Ultrasonic Testing (LRUT / SRUT)',
      'Phased Array Ultrasonic Testing (PAUT)',
      'Radiographic Film Inspection (RFI)',
      'Time of Flight Diffraction (TOFD)',
      'Tubular inspection using IRS / RFT / ECP',
      'Corrosion Under Insulation (CUI)',
    ],
  },
  {
    slug: 'blasting-painting',
    title: 'Blasting & Painting',
    summary:
      'Surface preparation and protective coating approaches for industrial assets.',
    intro:
      'Blasting and coating methods are selected to suit client specifications and operating environments across shipyards, LNG plants, fabrication facilities and onshore or offshore projects.',
    image: '/images/services/fabrication.png',
    imageAlt: 'Industrial workshop with steel surfaces prepared for coating',
    icon: 'Paintbrush',
    scope: [
      'Coal slag, glass and steel shot blasting',
      'Ultra-high-pressure and hydro blasting',
      'Ice blasting',
      'Robotic and blast-track systems',
      'Pressure, steam and chemical cleaning',
      'Power and mechanical surface preparation',
      'Coating application',
    ],
  },
  {
    slug: 'cathodic-protection',
    title: 'Cathodic Protection',
    summary:
      'Engineering and maintenance services for cathodic protection systems.',
    intro:
      'Cathodic protection services support corrosion control for cross-country pipelines, buried plant piping, storage tanks and pressure vessels, from system design through commissioning and troubleshooting.',
    image: '/images/hero/offshore-engineering.png',
    imageAlt: 'Industrial pipeline infrastructure at an offshore facility',
    icon: 'ShieldCheck',
    scope: [
      'Consulting, design and installation',
      'Engineering, procurement and construction support',
      'Commissioning and troubleshooting',
      'Deep and conventional anode bed maintenance',
      'Under-tank and interior tank systems',
      'Solar-powered systems and remote monitoring',
      'AC/DC interference and pipeline surveys',
      'Test station and line marker repair',
      'Rectifier repair and adjustment',
      'Corrosion control products',
    ],
  },
  {
    slug: 'project-management',
    title: 'Project Management',
    summary:
      'Planning, coordination and delivery support for engineering projects.',
    intro:
      'Project management services are structured to support customer requirements and project execution, including engineering, procurement, construction, commissioning and troubleshooting.',
    image: '/images/about/african-engineers.png',
    imageAlt: 'African engineers reviewing plans at an industrial site',
    icon: 'ClipboardCheck',
    scope: [
      'Project integration management',
      'Project scope management',
      'Project time management',
      'Project cost management',
      'Human resources management',
      'Project communication management',
      'Project risk management',
      'Project procurement management',
      'Project planning, execution and scheduling',
    ],
  },
  {
    slug: 'welding-fabrication',
    title: 'Welding & Fabrication',
    summary:
      'Welding and fabrication support for pipelines and production facilities.',
    intro:
      'MVC Controls supports construction specialities including oil and natural gas gathering, new production facilities and petroleum and natural gas transportation lines.',
    image: '/images/services/fabrication.png',
    imageAlt: 'African welder fabricating a steel pipe spool',
    icon: 'Anvil',
    scope: [
      'Carbon steel welding',
      'Stainless steel piping',
      'Structural welding',
      'Welding quality control and assurance inspection',
      'Pipeline and flow-line construction',
      'Production facility construction support',
      'Hydro testing',
      'Facility upgrading and maintenance',
    ],
  },
  {
    slug: 'rope-access',
    title: 'Rope Access',
    summary:
      'Access solutions for inspection, repair and maintenance in difficult-to-reach locations.',
    intro:
      'Rope access equipment, solutions and personnel help clients address hard-to-reach repairs, installations, inspections and routine maintenance. Where appropriate, rope access can reduce the time and cost associated with conventional scaffolding.',
    image: '/images/services/industrial-inspection.png',
    imageAlt: 'Industrial inspection work at a large process facility',
    icon: 'Anchor',
    scope: [
      'Industrial inspection',
      'Repairs and maintenance',
      'Installations in difficult-to-reach locations',
      'Rope access equipment and personnel',
      'Blasting and painting support',
      'Netting, rigging and access coordination',
    ],
  },
  {
    slug: 'supply-chain-consultancy',
    title: 'Supply Chain & Consultancy',
    summary:
      'Procurement, supplier quality and field consultancy support.',
    intro:
      'Supply chain and consultancy management extends beyond logistics to value-added procurement, supplier qualification, quality oversight and on-site supervision for oil, gas and allied industries.',
    image: '/images/hero/engr.jpg',
    imageAlt: 'Industrial operations and infrastructure',
    icon: 'Boxes',
    scope: [
      'Supplier and subcontractor prequalification',
      'Technical, QA and commercial bid reviews',
      'Certification requirements',
      'Inspection plans and manufacturing inspections',
      'QA/QC procedure reviews and witness testing',
      'Quantity control, packing, marking and loading',
      'Construction and maintenance supervision',
      'Technical specialist supply',
      'NDT, health, safety and environmental audits',
    ],
  },
  {
    slug: 'marine-services',
    title: 'Marine Services',
    summary:
      'Marine, shipping, engineering and logistics support for oil and gas operations.',
    intro:
      'Marine support activities cover oil-field requirements across marine, shipping, engineering and related logistics services for oil and gas and allied industries.',
    image: '/images/hero/offshore-engineering.png',
    imageAlt: 'Offshore platform and surrounding marine environment',
    icon: 'Ship',
    scope: [
      'Offshore support and installation vessels',
      'Assistance and salvage',
      'Pollution remediation',
      'Floating production, storage and unloading unit support',
      'Towage, anchoring and positioning of offshore installations',
      'Marine logistics',
      'Marine equipment supply',
      'Asset integrity management',
    ],
  },
]

export const industries = [
  'Oil & gas facilities',
  'LNG plants',
  'Offshore installations',
  'Shipyards',
  'Industrial construction',
  'Fabrication facilities',
]
