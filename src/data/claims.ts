import type { Claim, Notice } from '../types'

const regionalBreakdown = (id: string, region: string, value: string, label: string, recordId: string, extra?: Claim['evidence']): Claim => ({
  id,
  value,
  label: `${label}, ${region}`,
  geography: region,
  status: 'verified',
  evidence: [{ id: recordId, role: 'primary', highlight: `${region} ${value}` }, ...(extra ?? [])],
  assessment: 'Government regional breakdown. The three regional figures sum to the reported national total.',
})

/** Every quantitative claim in the briefing, each linked to one or more evidence records. */
export const CLAIMS: Claim[] = [
  // ── Headline / national ──────────────────────────────────────────────
  {
    id: 'total-affected',
    value: '850,000',
    label: 'People affected across the three regions',
    geography: 'National',
    status: 'conflicting',
    noticeId: 'N-EV-AFFECTED',
    evidence: [
      { id: 'PH-001', role: 'primary' },
      { id: 'PH-018', role: 'corroborating' },
      { id: 'PH-006', role: 'conflicting' },
      { id: 'PH-017', role: 'context' },
    ],
    assessment:
      'Government total built from the provisional working estimate of 420,000 for Eastern Visayas. UN OCHA reports 445,000 for that region; this alternative estimate has not been incorporated into the national total.',
  },
  {
    id: 'regions',
    value: 'three',
    label: 'Regions affected',
    geography: 'Eastern Visayas, Bicol & Central Luzon',
    status: 'verified',
    evidence: [
      { id: 'PH-001', role: 'primary', highlight: 'three regions' },
      { id: 'PH-015', role: 'corroborating' },
    ],
    assessment: 'All sources describe the same three regions. No other region reports significant impact in the sample dataset.',
  },
  {
    id: 'displaced-total',
    value: '125,000',
    label: 'People displaced',
    geography: 'National',
    status: 'verified',
    evidence: [
      { id: 'PH-002', role: 'primary' },
      { id: 'PH-011', role: 'corroborating' },
      { id: 'PH-017', role: 'context', highlight: '125,000 displaced' },
    ],
    assessment: 'DSWD DROMIC national figure. The regional breakdown (65,000 + 40,000 + 20,000) sums to the reported total.',
  },
  {
    id: 'houses-total',
    value: '32,500',
    label: 'Houses partially or totally damaged',
    geography: 'National',
    status: 'verified',
    evidence: [
      { id: 'PH-003', role: 'primary' },
      { id: 'PH-013', role: 'corroborating' },
    ],
    assessment: 'Government figure. The regional breakdown (16,000 + 10,500 + 6,000) sums to the reported total.',
  },
  {
    id: 'centres-total',
    value: '320',
    label: 'Evacuation centres open',
    geography: 'National',
    status: 'verified',
    evidence: [
      { id: 'PH-004', role: 'primary' },
      { id: 'PH-014', role: 'corroborating' },
    ],
    assessment: 'DSWD DROMIC figure. The regional breakdown (150 + 110 + 60) sums to the reported total.',
  },

  // ── Pre-crisis ──────────────────────────────────────────────────────
  {
    id: 'food-insecure',
    value: 'pre-crisis assessment',
    label: 'Most recent food security information',
    geography: 'Eastern Visayas, Bicol & Central Luzon',
    status: 'outdated',
    noticeId: 'N-FOOD',
    evidence: [{ id: 'PH-009', role: 'primary' }],
    assessment:
      'The only food security assessment in the sample dataset was published by WFP on 20 October 2026, before the typhoon. It is shown with its date so it is not mistaken for post-disaster conditions, and no figures are taken from it.',
  },

  // ── Regional ────────────────────────────────────────────────────────
  {
    id: 'ev-affected',
    value: '420,000',
    label: 'People affected, Eastern Visayas',
    geography: 'Eastern Visayas',
    status: 'conflicting',
    noticeId: 'N-EV-AFFECTED',
    evidence: [
      { id: 'PH-005', role: 'conflicting' },
      { id: 'PH-006', role: 'conflicting' },
    ],
    assessment:
      'Two credible sources report different figures. The NDRRMC figure of 420,000 is used as the provisional working estimate for regional and national totals. The UN OCHA estimate of 445,000 is shown for comparison but has not been incorporated.',
    conflictNote:
      'The briefing uses the NDRRMC figure of 420,000 as the provisional working estimate. The alternative estimate has not been incorporated into the national total.',
  },
  {
    id: 'bic-affected',
    value: '280,000',
    label: 'People affected, Bicol',
    geography: 'Bicol',
    status: 'verified',
    evidence: [
      { id: 'PH-007', role: 'primary' },
      { id: 'PH-001', role: 'corroborating', highlight: 'Bicol 280,000' },
    ],
    assessment: 'DSWD DROMIC and NDRRMC report the same figure.',
  },
  {
    id: 'cl-affected',
    value: '150,000',
    label: 'People affected, Central Luzon',
    geography: 'Central Luzon',
    status: 'verified',
    evidence: [
      { id: 'PH-008', role: 'primary' },
      { id: 'PH-001', role: 'corroborating', highlight: 'Central Luzon 150,000' },
    ],
    assessment: 'Consistent between the NDRRMC regional assessment and the national situation report.',
  },
  {
    ...regionalBreakdown('ev-displaced', 'Eastern Visayas', '65,000', 'People displaced', 'PH-011', [
      { id: 'PH-012', role: 'corroborating' },
    ]),
    assessment: 'DSWD DROMIC regional figure, matched by IOM displacement tracking in Eastern Visayas.',
  },
  regionalBreakdown('bic-displaced', 'Bicol', '40,000', 'People displaced', 'PH-011'),
  regionalBreakdown('cl-displaced', 'Central Luzon', '20,000', 'People displaced', 'PH-011'),
  regionalBreakdown('ev-houses', 'Eastern Visayas', '16,000', 'Houses damaged', 'PH-013'),
  regionalBreakdown('bic-houses', 'Bicol', '10,500', 'Houses damaged', 'PH-013'),
  regionalBreakdown('cl-houses', 'Central Luzon', '6,000', 'Houses damaged', 'PH-013'),
  regionalBreakdown('ev-centres', 'Eastern Visayas', '150', 'Evacuation centres open', 'PH-014'),
  regionalBreakdown('bic-centres', 'Bicol', '110', 'Evacuation centres open', 'PH-014'),
  regionalBreakdown('cl-centres', 'Central Luzon', '60', 'Evacuation centres open', 'PH-014'),

  // ── Needs ───────────────────────────────────────────────────────────
  {
    id: 'bic-health',
    value: 'not yet available',
    label: 'Health facility damage, Bicol',
    geography: 'Bicol',
    status: 'insufficient',
    noticeId: 'N-BICOL-HEALTH',
    evidence: [
      { id: 'PH-010', role: 'gap' },
      { id: 'PH-016', role: 'gap' },
    ],
    assessment:
      'Assessments are incomplete because of restricted access. The briefing does not estimate a figure or extrapolate from other regions.',
  },
]

export const CLAIM_BY_ID: Record<string, Claim> = Object.fromEntries(CLAIMS.map((c) => [c.id, c]))

/** Uncertainty notices the reviewer must acknowledge before approval. */
export const NOTICES: Notice[] = [
  {
    id: 'N-EV-AFFECTED',
    kind: 'conflicting',
    title: 'Conflicting affected population estimates — Eastern Visayas',
    body: 'Available sources report different affected population estimates for Eastern Visayas, ranging from 420,000 to 445,000. Further verification is recommended. The NDRRMC figure of 420,000 is used as the provisional working estimate; the UN OCHA estimate of 445,000 has not been incorporated into the national total of 850,000.',
    recommendation: 'Request the municipal breakdown from NDRRMC and the partner assessment method from UN OCHA before the totals are revised.',
    claimIds: ['ev-affected', 'total-affected'],
  },
  {
    id: 'N-FOOD',
    kind: 'outdated',
    title: 'Food security assessment predates the crisis (20 October 2026)',
    body: 'The available food security assessment predates the current crisis and may not accurately reflect post-disaster conditions. Food insecurity is likely to have increased following crop, livelihood and market losses.',
    recommendation: 'Treat as pre-crisis context only. Seek a post-disaster rapid food security assessment from WFP or the food security cluster.',
    claimIds: ['food-insecure'],
  },
  {
    id: 'N-BICOL-HEALTH',
    kind: 'insufficient',
    title: 'Healthcare infrastructure assessments incomplete — Bicol',
    body: 'Healthcare infrastructure damage assessments remain incomplete in several affected communities. Additional field-level verification is required. Restricted humanitarian access in parts of Bicol means health service disruption there cannot yet be quantified.',
    recommendation: 'Follow up with the health cluster and UNICEF once access to the affected municipalities is restored.',
    claimIds: ['bic-health'],
  },
]

export const NOTICE_BY_ID: Record<string, Notice> = Object.fromEntries(NOTICES.map((n) => [n.id, n]))
