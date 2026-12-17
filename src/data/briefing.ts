import type { Block, Section } from '../types'

const c = (id: string) => ({ c: id })

/** The briefing note. Paragraphs mix prose with claim references ({ c: claimId }). */
export const SECTIONS: Section[] = [
  {
    id: 'summary',
    title: 'Executive Summary',
    blocks: [
      { type: 'kpis' },
      {
        type: 'lead',
        id: 'sum-1',
        inl: [
          'A severe tropical cyclone has caused widespread humanitarian disruption across Eastern Visayas, Bicol and Central Luzon in the Philippines, bringing destructive winds, intense rainfall, widespread flooding and landslides.',
        ],
      },
      {
        type: 'p',
        id: 'sum-2',
        inl: [
          'Preliminary illustrative assessments estimate that ',
          c('total-affected'),
          ' people have been affected across ',
          c('regions'),
          ' regions, including ',
          c('displaced-total'),
          ' displaced individuals. Approximately ',
          c('houses-total'),
          ' houses have sustained damage, and ',
          c('centres-total'),
          ' evacuation centres are supporting affected communities. Sources differ on the scale of impact in Eastern Visayas; the national total uses the provisional working estimate for that region.',
        ],
      },
      { type: 'notice', id: 'N-EV-AFFECTED' },
      {
        type: 'p',
        id: 'sum-3',
        inl: [
          'Emergency shelter, food assistance, safe drinking water, sanitation and healthcare remain the primary humanitarian priorities. Flooded roads, damaged bridges and disrupted communication networks are limiting humanitarian access to several remote communities.',
        ],
      },
    ],
  },
  {
    id: 'pre-crisis',
    title: 'Pre-Crisis Situation',
    blocks: [
      {
        type: 'p',
        id: 'pre-1',
        inl: [
          'Before the cyclone, several vulnerable communities were already exposed to recurring seasonal flooding, livelihood insecurity and limited access to essential services. Coastal and rural populations were particularly vulnerable due to their dependence on agriculture, fisheries and local infrastructure.',
        ],
      },
      {
        type: 'p',
        id: 'pre-2',
        inl: [
          'Food insecurity was already a concern in parts of the affected regions. The most recent food security information is a WFP ',
          c('food-insecure'),
          ' published on 20 October 2026. It predates the typhoon and does not reflect post-disaster conditions.',
        ],
      },
      { type: 'notice', id: 'N-FOOD' },
      {
        type: 'p',
        id: 'pre-3',
        inl: [
          'The cyclone has intensified these existing vulnerabilities, increasing humanitarian needs and placing additional pressure on local response systems.',
        ],
      },
    ],
  },
  {
    id: 'national',
    title: 'National Impact',
    blocks: [
      {
        type: 'p',
        id: 'nat-1',
        inl: [
          'The cyclone has caused significant population displacement, housing damage, agricultural losses and disruption to essential services across the affected regions. Approximately ',
          c('houses-total'),
          ' houses have sustained damage to date.',
        ],
      },
      {
        type: 'p',
        id: 'nat-2',
        inl: [
          'Damage to transport infrastructure and communication networks has complicated emergency response operations. ',
          c('centres-total'),
          ' evacuation centres are providing temporary accommodation, but the ',
          c('displaced-total'),
          ' displaced people and wider affected communities continue to require food, safe drinking water, sanitation facilities and healthcare assistance.',
        ],
      },
      { type: 'timeline' },
    ],
  },
  {
    id: 'regional',
    title: 'Regional Impact',
    blocks: [
      {
        type: 'p',
        id: 'reg-1',
        inl: [
          'Impact varies considerably between regions. Eastern Visayas accounts for the largest share of the affected population, although estimates for the region differ between sources.',
        ],
      },
      { type: 'regional-table' },
      {
        type: 'p',
        id: 'reg-ev',
        inl: [
          { b: 'Eastern Visayas. ' },
          'The most severely affected region, with extensive residential and infrastructure damage from coastal flooding and strong winds. The provisional working estimate is ',
          c('ev-affected'),
          ' people affected. ',
          c('ev-displaced'),
          ' people are displaced, ',
          c('ev-houses'),
          ' houses are damaged and ',
          c('ev-centres'),
          ' evacuation centres are open. Access to safe drinking water is disrupted. Priority needs are emergency shelter, clean water, food and healthcare.',
        ],
      },
      {
        type: 'p',
        id: 'reg-bic',
        inl: [
          { b: 'Bicol. ' },
          'Widespread flooding and landslides have affected ',
          c('bic-affected'),
          ' people and displaced ',
          c('bic-displaced'),
          ', with agricultural damage and livelihood disruption. ',
          c('bic-houses'),
          ' houses are damaged and ',
          c('bic-centres'),
          ' evacuation centres are open. Several communities remain difficult to access, and healthcare facility damage assessments are incomplete. Priority needs are food, healthcare, shelter and sanitation.',
        ],
      },
      { type: 'notice', id: 'N-BICOL-HEALTH' },
      {
        type: 'p',
        id: 'reg-cl',
        inl: [
          { b: 'Central Luzon. ' },
          'Flooding in low-lying communities has affected ',
          c('cl-affected'),
          ' people and temporarily displaced ',
          c('cl-displaced'),
          ', damaging agricultural land and ',
          c('cl-houses'),
          ' houses and disrupting essential services. ',
          c('cl-centres'),
          ' evacuation centres are open. Priority needs are food assistance, clean water and livelihood support.',
        ],
      },
    ],
  },
  {
    id: 'needs',
    title: 'Priority Humanitarian Needs',
    blocks: [
      { type: 'h3', id: 'h-shelter', text: 'Emergency shelter and temporary accommodation', icon: 'shelter' },
      {
        type: 'p',
        id: 'need-shelter',
        inl: [
          'With ',
          c('houses-total'),
          ' houses damaged and ',
          c('displaced-total'),
          ' people displaced, emergency shelter, temporary accommodation and non-food items are an immediate priority.',
        ],
      },
      { type: 'h3', id: 'h-food', text: 'Food assistance and nutritional support', icon: 'food' },
      {
        type: 'p',
        id: 'need-food',
        inl: [
          'Damage to agricultural land, together with disrupted fisheries and markets, points to increased need for food assistance and nutritional support. Post-disaster food needs have not yet been assessed.',
        ],
      },
      { type: 'h3', id: 'h-water', text: 'Safe drinking water and sanitation', icon: 'water' },
      {
        type: 'p',
        id: 'need-wash',
        inl: [
          'Access to safe drinking water is disrupted, particularly in Eastern Visayas. Sanitation facilities in evacuation centres and flooded communities require urgent support to reduce the risk of waterborne disease.',
        ],
      },
      { type: 'h3', id: 'h-health', text: 'Emergency healthcare and medical supplies', icon: 'health' },
      {
        type: 'p',
        id: 'need-health',
        inl: [
          'Affected communities require emergency healthcare and medical supplies. Health facility damage in Bicol is ',
          c('bic-health'),
          ', so the full extent of health service disruption is unknown.',
        ],
      },
      { type: 'h3', id: 'h-protection', text: 'Protection of vulnerable populations', icon: 'protection' },
      {
        type: 'p',
        id: 'need-protection',
        inl: [
          'Children, older people, persons with disabilities and women in crowded evacuation centres face heightened protection risks.',
        ],
      },
      { type: 'h3', id: 'h-access', text: 'Restoration of essential services and humanitarian access', icon: 'access' },
      {
        type: 'p',
        id: 'need-access',
        inl: [
          'Flooded roads, damaged bridges and disrupted communication networks limit access to several remote communities. Restoring access and essential services is needed to reach remote communities and complete assessments.',
        ],
      },
    ],
  },
  {
    id: 'gaps',
    title: 'Data Gaps & Uncertainties',
    blocks: [
      {
        type: 'p',
        id: 'gap-1',
        inl: [
          'The following limitations were identified while preparing this briefing. They remain visible in the approved version so that the decision-making panel can weigh the evidence accordingly.',
        ],
      },
      { type: 'gaps' },
      {
        type: 'p',
        id: 'gap-method',
        inl: [
          { b: 'Method. ' },
          'Figures are reported as published by each source. Where sources disagree, both figures are shown and the working estimate is stated; where data is missing, no estimate is made. This briefing presents evidence only and contains no funding recommendation.',
        ],
      },
    ],
  },
]

export const KPI_CLAIMS: { id: string; label: string; sub: string; prefix?: string; display?: string }[] = [
  { id: 'total-affected', label: 'People affected', sub: 'Provisional · sources differ for Eastern Visayas' },
  { id: 'displaced-total', label: 'People displaced', sub: 'Inside and outside evacuation centres' },
  { id: 'houses-total', label: 'Houses damaged', sub: 'Partially or totally' },
  { id: 'centres-total', label: 'Evacuation centres open', sub: 'Across 3 regions' },
]

export const REGIONAL_ROWS = [
  { region: 'Eastern Visayas', code: 'Region VIII', affected: 'ev-affected', displaced: 'ev-displaced', houses: 'ev-houses', centres: 'ev-centres' },
  { region: 'Bicol', code: 'Region V', affected: 'bic-affected', displaced: 'bic-displaced', houses: 'bic-houses', centres: 'bic-centres' },
  { region: 'Central Luzon', code: 'Region III', affected: 'cl-affected', displaced: 'cl-displaced', houses: 'cl-houses', centres: 'cl-centres' },
]

export const REGIONAL_TOTALS = { affected: 'total-affected', displaced: 'displaced-total', houses: 'houses-total', centres: 'centres-total' }

/** Claims shown in the regional table, in reading order. */
export const TABLE_CLAIM_IDS: string[] = [
  ...REGIONAL_ROWS.flatMap((r) => [r.affected, r.displaced, r.houses, r.centres]),
  ...Object.values(REGIONAL_TOTALS),
]

/** Claim IDs in reading order, used to number citation markers. */
export const CLAIM_ORDER: string[] = (() => {
  const order: string[] = []
  const add = (id: string) => {
    if (!order.includes(id)) order.push(id)
  }
  const walk = (b: Block) => {
    if (b.type === 'kpis') KPI_CLAIMS.forEach((k) => add(k.id))
    else if (b.type === 'regional-table') TABLE_CLAIM_IDS.forEach(add)
    else if (b.type === 'p' || b.type === 'lead')
      b.inl.forEach((s) => typeof s === 'object' && 'c' in s && add(s.c))
  }
  SECTIONS.forEach((s) => s.blocks.forEach(walk))
  return order
})()

/** Event dates are ISO (yyyy-mm-dd) and formatted for the active locale. */
export const TIMELINE = [
  { date: '2026-12-13', text: 'PAGASA raises tropical cyclone wind signals for Eastern Visayas and Bicol' },
  { date: '2026-12-14', text: 'Landfall over Eastern Samar; system crosses Bicol overnight' },
  { date: '2026-12-15', text: 'Flooding in Central Luzon; NDRRMC, DSWD DROMIC and ACAPS reports published; member alert issued' },
  { date: '2026-12-16', text: 'UN OCHA situation update, UNICEF assessment and IOM snapshot published; briefing note prepared' },
]
