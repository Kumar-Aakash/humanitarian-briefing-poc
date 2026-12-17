export interface ResearchStage {
  id: string
  title: string
  detail: string
  durationMs: number
}

/** Simulated research pipeline. Bar runs 4.8 s. With the 0.6 s hand-off pause and two 0.3 s screen fades, Generate → review takes 6 s. */
export const RESEARCH_STAGES: ResearchStage[] = [
  { id: 'analyse', title: 'Analysing the crisis alert', detail: 'Extracting crisis type, location, scale and stated needs', durationMs: 600 },
  { id: 'regions', title: 'Identifying affected geographic regions', detail: 'Resolving regions, provinces and administrative boundaries', durationMs: 550 },
  { id: 'gather', title: 'Gathering humanitarian intelligence', detail: 'Collecting situation reports, assessments and baselines', durationMs: 950 },
  { id: 'cross', title: 'Cross-referencing trusted data sources', detail: 'Matching figures across agencies, dates and geographies', durationMs: 800 },
  { id: 'detect', title: 'Detecting conflicting or missing information', detail: 'Flagging discrepancies, outdated baselines and coverage gaps', durationMs: 650 },
  { id: 'compile', title: 'Compiling evidence and source references', detail: 'Linking every figure to its evidence record', durationMs: 550 },
  { id: 'generate', title: 'Generating the humanitarian briefing note', detail: 'Structuring sections for the decision-making panel', durationMs: 700 },
]

/** Sources revealed during the "gather" and "cross" stages, in order. */
export const RESEARCH_SOURCE_ORDER = [
  'S-NDRRMC-SR',
  'S-DROMIC-DISP',
  'S-OCHA',
  'S-NDRRMC-RA',
  'S-DROMIC-RA',
  'S-IOM',
  'S-NDRRMC-IDA',
  'S-DROMIC-EC',
  'S-UNICEF',
  'S-WFP',
  'S-ACAPS',
  'S-PAGASA',
]

export const REGION_CHIPS = [
  { name: 'Eastern Visayas', code: 'Region VIII', provinces: 6 },
  { name: 'Bicol', code: 'Region V', provinces: 6 },
  { name: 'Central Luzon', code: 'Region III', provinces: 7 },
]
