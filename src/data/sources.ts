import type { Source } from '../types'

/**
 * Fictional, illustrative source documents. Organisation names are used to make the
 * scenario realistic; none of these documents or figures exist. Every title is marked "Sample".
 */
export const SOURCES: Source[] = [
  {
    id: 'S-ALERT',
    org: 'Visayas Community Response Network (fictional member agency)',
    orgShort: 'Member alert',
    title: 'Philippines Severe Typhoon Emergency — Crisis Alert',
    kind: 'Member alert',
    published: '2026-12-15',
    coverage: 'Eastern Visayas, Bicol & Central Luzon',
    docRef: 'DEMO-ALERT-PHL-1215',
    summary:
      'A severe tropical cyclone has impacted multiple regions of the Philippines, bringing destructive winds, intense rainfall, widespread flooding and landslides. Eastern Visayas, Bicol and Central Luzon have experienced significant damage to residential buildings, public infrastructure, agricultural land and essential services.',
    continuation: [
      'Affected communities face urgent humanitarian needs, including emergency shelter, food assistance, safe drinking water, sanitation and essential healthcare services.',
      'Flooded roads, damaged bridges and disrupted communication networks are limiting humanitarian access to several remote communities.',
      'Further assessments are required to establish the full extent of infrastructure damage, healthcare disruption and humanitarian needs in inaccessible areas.',
    ],
  },
  {
    id: 'S-NDRRMC-SR',
    org: 'National Disaster Risk Reduction and Management Council',
    orgShort: 'NDRRMC',
    title: 'Sample Disaster Situation Report — Severe Tropical Cyclone (15 December 2026)',
    kind: 'Government',
    published: '2026-12-15',
    coverage: 'National (Eastern Visayas, Bicol & Central Luzon)',
    docRef: 'SAMPLE-NDRRMC-SR-1215',
    summary:
      'Consolidated provisional figures reported by Regional DRRM Councils as of 18:00 PHT on 15 December 2026. Figures are subject to validation as access to affected municipalities improves.',
  },
  {
    id: 'S-NDRRMC-IDA',
    org: 'National Disaster Risk Reduction and Management Council',
    orgShort: 'NDRRMC',
    title: 'Sample Infrastructure Damage Assessment — Severe Tropical Cyclone',
    kind: 'Government',
    published: '2026-12-15',
    coverage: 'National (Eastern Visayas, Bicol & Central Luzon)',
    docRef: 'SAMPLE-NDRRMC-IDA-1215',
    summary:
      'Preliminary assessment of damage to housing, agriculture and public infrastructure compiled from regional and provincial reports.',
  },
  {
    id: 'S-NDRRMC-RA',
    org: 'National Disaster Risk Reduction and Management Council',
    orgShort: 'NDRRMC',
    title: 'Sample Regional Assessment — Eastern Visayas and Central Luzon',
    kind: 'Government',
    published: '2026-12-15',
    coverage: 'Eastern Visayas (Region VIII) & Central Luzon (Region III)',
    docRef: 'SAMPLE-NDRRMC-RA-1215',
    summary:
      'Regional breakdown of affected populations reported by the Office of Civil Defense regional offices for Eastern Visayas and Central Luzon.',
  },
  {
    id: 'S-DROMIC-DISP',
    org: 'Department of Social Welfare and Development – Disaster Response Operations Monitoring and Information Center',
    orgShort: 'DSWD DROMIC',
    title: 'Sample Displacement Report — Severe Tropical Cyclone',
    kind: 'Government',
    published: '2026-12-15',
    coverage: 'National (Eastern Visayas, Bicol & Central Luzon)',
    docRef: 'SAMPLE-DROMIC-DISP-1215',
    summary:
      'Displaced families and persons inside and outside evacuation centres, as reported by DSWD Field Offices as of 18:00 PHT on 15 December 2026.',
  },
  {
    id: 'S-DROMIC-EC',
    org: 'Department of Social Welfare and Development – Disaster Response Operations Monitoring and Information Center',
    orgShort: 'DSWD DROMIC',
    title: 'Sample Evacuation Centre Report — Severe Tropical Cyclone',
    kind: 'Government',
    published: '2026-12-15',
    coverage: 'National (Eastern Visayas, Bicol & Central Luzon)',
    docRef: 'SAMPLE-DROMIC-EC-1215',
    summary:
      'Number of evacuation centres currently open and providing temporary accommodation and assistance, by region.',
  },
  {
    id: 'S-DROMIC-RA',
    org: 'Department of Social Welfare and Development – Disaster Response Operations Monitoring and Information Center',
    orgShort: 'DSWD DROMIC',
    title: 'Sample Regional Assessment — Bicol Region',
    kind: 'Government',
    published: '2026-12-15',
    coverage: 'Bicol (Region V)',
    docRef: 'SAMPLE-DROMIC-RA-V-1215',
    summary:
      'Affected population and assistance figures reported by the DSWD Field Office for Bicol Region.',
  },
  {
    id: 'S-OCHA',
    org: 'United Nations Office for the Coordination of Humanitarian Affairs',
    orgShort: 'UN OCHA',
    title: 'Sample Humanitarian Situation Update — Philippines Severe Typhoon',
    kind: 'UN agency',
    published: '2026-12-16',
    coverage: 'Eastern Visayas, Bicol & Central Luzon',
    docRef: 'SAMPLE-OCHA-PHL-SU-01',
    summary:
      'Overview of humanitarian impact and response following the severe tropical cyclone, based on government data and rapid assessments by humanitarian partners.',
  },
  {
    id: 'S-IOM',
    org: 'International Organization for Migration',
    orgShort: 'IOM',
    title: 'Sample Displacement Tracking Snapshot — Eastern Visayas',
    kind: 'UN agency',
    published: '2026-12-16',
    coverage: 'Eastern Visayas (Region VIII)',
    docRef: 'SAMPLE-IOM-DTM-PHL-R1',
    summary:
      'Round 1 displacement tracking in accessible municipalities of Eastern Visayas, collected through key informant interviews at evacuation centres between 15 and 16 December 2026.',
  },
  {
    id: 'S-WFP',
    org: 'World Food Programme',
    orgShort: 'WFP',
    title: 'Sample Food Security Assessment — Eastern Visayas, Bicol and Central Luzon',
    kind: 'UN agency',
    published: '2026-10-20',
    coverage: 'Eastern Visayas, Bicol & Central Luzon',
    docRef: 'SAMPLE-WFP-PHL-FSA-1020',
    summary:
      'Pre-season food security assessment based on household surveys and market monitoring conducted in September 2026, before the onset of the typhoon season peak.',
  },
  {
    id: 'S-UNICEF',
    org: "United Nations Children's Fund",
    orgShort: 'UNICEF',
    title: 'Sample Humanitarian Assessment — Philippines Severe Typhoon',
    kind: 'UN agency',
    published: '2026-12-16',
    coverage: 'Eastern Visayas, Bicol & Central Luzon',
    docRef: 'SAMPLE-UNICEF-PHL-HA-01',
    summary:
      'Initial assessment of the situation of children and families, with a focus on health, water, sanitation and hygiene, and child protection.',
  },
  {
    id: 'S-ACAPS',
    org: 'ACAPS',
    orgShort: 'ACAPS',
    title: 'Sample Briefing Note — Philippines: Severe Tropical Cyclone',
    kind: 'Independent analysis',
    published: '2026-12-15',
    coverage: 'Eastern Visayas, Bicol & Central Luzon',
    docRef: 'SAMPLE-ACAPS-BN-PHL-1215',
    summary:
      'Overview of the cyclone, anticipated humanitarian impact, access constraints and key information gaps, based on secondary data available as of 15 December 2026.',
  },
  {
    id: 'S-PAGASA',
    org: 'Philippine Atmospheric, Geophysical and Astronomical Services Administration',
    orgShort: 'PAGASA',
    title: 'Sample Tropical Cyclone Bulletin — Final',
    kind: 'Government',
    published: '2026-12-14',
    coverage: 'Eastern Visayas, Bicol & Central Luzon',
    docRef: 'SAMPLE-PAGASA-TCB-FINAL',
    summary:
      'Final bulletin summarising the track, intensity and observed rainfall of the tropical cyclone as it crossed Eastern Visayas, Bicol and Central Luzon.',
  },
]

export const SOURCE_BY_ID: Record<string, Source> = Object.fromEntries(SOURCES.map((s) => [s.id, s]))
