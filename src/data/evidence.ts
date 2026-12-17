import type { EvidenceRecord } from '../types'

/**
 * Illustrative evidence records extracted from the fictional sample sources.
 * Figures are internally consistent:
 *   Affected:   NDRRMC 420k (EV) + 280k (Bicol) + 150k (CL) = 850k   |   OCHA reports 445k for EV (not in total)
 *   Displaced:  65k + 40k + 20k = 125k
 *   Houses:     16,000 + 10,500 + 6,000 = 32,500
 *   Centres:    150 + 110 + 60 = 320
 * No figures beyond the scenario dataset are introduced.
 */
export const EVIDENCE: EvidenceRecord[] = [
  {
    id: 'PH-001',
    sourceId: 'S-NDRRMC-SR',
    metric: 'People affected (national total)',
    value: '850,000',
    geography: 'National',
    excerpt:
      'A total of [[850,000 people]] have been affected across three regions: Eastern Visayas 420,000, Bicol 280,000 and Central Luzon 150,000.',
    location: 'p. 1 · Summary of affected population',
    note: 'The national total uses the NDRRMC regional figure of 420,000 for Eastern Visayas.',
  },
  {
    id: 'PH-002',
    sourceId: 'S-DROMIC-DISP',
    metric: 'People displaced (national total)',
    value: '125,000',
    geography: 'National',
    excerpt:
      'A total of [[125,000 persons]] are currently displaced, inside and outside evacuation centres, across the three affected regions.',
    location: 'p. 1 · Status of displaced population',
  },
  {
    id: 'PH-003',
    sourceId: 'S-NDRRMC-IDA',
    metric: 'Houses damaged (national total)',
    value: '32,500',
    geography: 'National',
    excerpt: 'A total of [[32,500 houses]] have been reported partially or totally damaged.',
    location: 'p. 1 · Housing',
  },
  {
    id: 'PH-004',
    sourceId: 'S-DROMIC-EC',
    metric: 'Evacuation centres open (national total)',
    value: '320',
    geography: 'National',
    excerpt:
      '[[320 evacuation centres]] are currently open, providing temporary accommodation and emergency assistance to displaced families.',
    location: 'p. 1 · Evacuation centres',
  },
  {
    id: 'PH-005',
    sourceId: 'S-NDRRMC-RA',
    metric: 'People affected',
    value: '420,000',
    geography: 'Eastern Visayas',
    excerpt:
      'Eastern Visayas (Region VIII): [[420,000 people]] affected, the highest of the three regions, with extensive damage in coastal municipalities.',
    location: 'p. 2 · Table 1, Affected population by region',
    note: 'Compiled from municipal reports. Several coastal municipalities had not yet reported at the time of publication.',
  },
  {
    id: 'PH-006',
    sourceId: 'S-OCHA',
    metric: 'People affected',
    value: '445,000',
    geography: 'Eastern Visayas',
    excerpt:
      'Partner rapid assessments in coastal municipalities indicate that an estimated [[445,000 people]] have been affected in Eastern Visayas.',
    location: 'p. 2 · Regional overview',
    note: 'OCHA notes that this estimate includes partner assessments not yet reflected in the government total.',
  },
  {
    id: 'PH-007',
    sourceId: 'S-DROMIC-RA',
    metric: 'People affected',
    value: '280,000',
    geography: 'Bicol',
    excerpt:
      'In Bicol Region (Region V), [[280,000 people]] have been affected by flooding and landslides.',
    location: 'p. 1 · Affected population',
  },
  {
    id: 'PH-008',
    sourceId: 'S-NDRRMC-RA',
    metric: 'People affected',
    value: '150,000',
    geography: 'Central Luzon',
    excerpt:
      'Central Luzon (Region III): [[150,000 people]] affected, mainly in low-lying communities exposed to river flooding.',
    location: 'p. 3 · Table 1, Affected population by region',
  },
  {
    id: 'PH-009',
    sourceId: 'S-WFP',
    metric: 'Pre-crisis food security information',
    value: 'Pre-crisis assessment',
    geography: 'Eastern Visayas, Bicol & Central Luzon',
    excerpt:
      'This assessment describes [[pre-crisis food security conditions]] across Eastern Visayas, Bicol and Central Luzon, based on household surveys and market monitoring conducted in September 2026.',
    location: 'p. 2 · Key findings',
    note: 'Assessment published on 20 October 2026, before the typhoon. No post-disaster food security assessment was found in the sample dataset.',
  },
  {
    id: 'PH-010',
    sourceId: 'S-UNICEF',
    metric: 'Health facility damage assessment',
    value: 'Incomplete',
    geography: 'Bicol',
    excerpt:
      'Health facility damage assessments in Bicol [[remain incomplete]], as several affected communities cannot be reached due to landslides and damaged bridges.',
    location: 'p. 3 · Health',
  },
  {
    id: 'PH-011',
    sourceId: 'S-DROMIC-DISP',
    metric: 'People displaced, by region',
    value: '65,000 · 40,000 · 20,000',
    geography: 'Eastern Visayas, Bicol & Central Luzon',
    excerpt:
      'Displaced persons by region: [[Eastern Visayas 65,000; Bicol 40,000; Central Luzon 20,000]].',
    location: 'p. 2 · Table 2, Displaced persons by region',
  },
  {
    id: 'PH-012',
    sourceId: 'S-IOM',
    metric: 'People displaced',
    value: '65,000',
    geography: 'Eastern Visayas',
    excerpt:
      'Displacement tracking teams recorded approximately [[65,000 individuals]] displaced in Eastern Visayas, most of them sheltering in schools and community halls.',
    location: 'p. 1 · Key figures',
  },
  {
    id: 'PH-013',
    sourceId: 'S-NDRRMC-IDA',
    metric: 'Houses damaged, by region',
    value: '16,000 · 10,500 · 6,000',
    geography: 'Eastern Visayas, Bicol & Central Luzon',
    excerpt:
      'Damaged houses by region: [[Eastern Visayas 16,000; Bicol 10,500; Central Luzon 6,000]].',
    location: 'p. 2 · Table 1, Housing damage by region',
  },
  {
    id: 'PH-014',
    sourceId: 'S-DROMIC-EC',
    metric: 'Evacuation centres open, by region',
    value: '150 · 110 · 60',
    geography: 'Eastern Visayas, Bicol & Central Luzon',
    excerpt:
      'Open evacuation centres by region: [[Eastern Visayas 150; Bicol 110; Central Luzon 60]].',
    location: 'p. 2 · Table 1, Evacuation centres by region',
  },
  {
    id: 'PH-015',
    sourceId: 'S-PAGASA',
    metric: 'Regions on the cyclone track',
    value: 'Eastern Visayas, Bicol & Central Luzon',
    geography: 'Eastern Visayas, Bicol & Central Luzon',
    excerpt:
      'After making landfall over Eastern Samar, the tropical cyclone [[crossed Eastern Visayas, Bicol and Central Luzon]], bringing destructive winds, intense rainfall and storm surge to coastal areas.',
    location: 'p. 1 · Track and intensity',
  },
  {
    id: 'PH-016',
    sourceId: 'S-ACAPS',
    metric: 'Health facility status',
    value: 'Not available',
    geography: 'Bicol',
    excerpt:
      'Information on damage to health infrastructure in Bicol [[is not yet available]] for several affected communities.',
    location: 'p. 3 · Information gaps',
  },
  {
    id: 'PH-017',
    sourceId: 'S-ALERT',
    metric: 'People affected (as stated in alert)',
    value: '850,000',
    geography: 'Eastern Visayas, Bicol & Central Luzon',
    excerpt:
      'Preliminary illustrative assessments indicate that approximately [[850,000 people]] have been affected, with an estimated 125,000 displaced from their homes. Approximately 32,500 houses have sustained damage, while 320 evacuation centres are providing temporary accommodation and emergency assistance.',
    location: 'Section 2 · Scale of the crisis',
    note: 'The alert figure matches the NDRRMC national total published the same day.',
  },
  {
    id: 'PH-018',
    sourceId: 'S-OCHA',
    metric: 'People affected (national total, as cited)',
    value: '850,000',
    geography: 'National',
    excerpt:
      'The Government reports [[850,000 people]] affected nationally. Partner estimates for Eastern Visayas are higher and are not yet reflected in the government total.',
    location: 'p. 1 · Situation overview',
    note: 'OCHA attributes the national figure to NDRRMC, so it is not an independent corroboration.',
  },
]

export const EVIDENCE_BY_ID: Record<string, EvidenceRecord> = Object.fromEntries(
  EVIDENCE.map((e) => [e.id, e]),
)
