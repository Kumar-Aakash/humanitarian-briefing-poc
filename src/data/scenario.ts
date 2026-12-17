/** Fixed, deterministic scenario timeline (all times UTC). */
export const SCENARIO = {
  /** Date the member agency issued the alert. */
  alertIssued: '2026-12-15',
  /** Alert submitted to the platform (16 Dec 2026, 14:15 PHT). */
  alertReceived: Date.UTC(2026, 11, 16, 6, 15),
  briefingGenerated: Date.UTC(2026, 11, 16, 7, 58),
  decisionWindowCloses: Date.UTC(2026, 11, 19, 6, 15),
  reviewTargetMinutes: 15,
}

export const ALERT = {
  reference: 'DEMO-ALERT-PHL-1215',
  fileName: 'Sample_Crisis_Alert_Philippines_Typhoon.pdf',
  fileSize: '6 KB',
  pages: 2,
  submittedBy: 'Visayas Community Response Network',
  submittedByNote: 'fictional member agency',
  crisisType: 'Tropical cyclone',
  secondaryHazards: 'Flooding and landslides',
  severity: 'High',
  country: 'Philippines',
  countryCode: 'PH',
  regions: ['Eastern Visayas', 'Bicol', 'Central Luzon'],
  affected: '850,000',
  displaced: '125,000',
  needs: ['Emergency shelter', 'Food', 'Clean water', 'Sanitation', 'Healthcare'],
  alertDate: '15 December 2026',
  summary:
    'A severe tropical cyclone has brought destructive winds, intense rainfall, flooding and landslides to Eastern Visayas, Bicol and Central Luzon. Flooded roads, damaged bridges and disrupted communications are limiting access to several remote communities.',
}

export const BRIEFING_TITLE = 'Philippines Severe Typhoon Emergency'
export const BRIEFING_SUBTITLE = 'Eastern Visayas, Bicol and Central Luzon'
