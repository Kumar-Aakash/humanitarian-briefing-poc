# Evidence Desk — Humanitarian Briefing POC

Frontend-only proof of concept prepared for Start Network: crisis alert → simulated AI research → source-linked briefing note → human review and approval.

All sources, organisations' documents and figures are **fictional, illustrative sample data**. No backend, AI model or external service is used, and the app works fully offline (fonts are bundled).

## Run

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Requires Node 20.19+.

## Demo script (about 5 minutes)

1. **Crisis alert** — click **Try Sample Crisis Alert**. Show the extracted summary; click the document thumbnail to preview the alert. Click **Generate Briefing Note**.
2. **Research & analysis** — about 6 seconds: stages, regions, 12 sources collected and cross-checked, 3 quality issues flagged. (**Skip** jumps ahead.)
3. **Review workspace**
   - Click any underlined figure: the **Glass Box** panel shows source, date, coverage, excerpt, evidence ID and status. **View in source document** opens the mock source with the passage highlighted.
   - Click **420,000** (Eastern Visayas): the conflict comparison shows NDRRMC (420,000) vs UN OCHA (445,000) and explains that 420,000 is the provisional working estimate, not incorporated with the alternative.
   - Click **pre-crisis assessment** (WFP, 20 Oct 2026 — predates the typhoon) and **not yet available** (Bicol health facilities) for outdated and missing data.
   - **Edit content**: change prose inline. In the Glass Box, **Edit figure** on any number: it is flagged *Requires re-verification*, never silently verified.
   - Acknowledge the 3 uncertainty notices (left sidebar tracks progress), then **Approve Briefing**. Status becomes *Human Reviewed & Approved*, with a timestamp; uncertainties and re-verification flags stay in the document.
4. **Start new demo** / **Reset demo** repeats the flow.

## Structure

```
src/
  data/        mock dataset: sources, evidence records, claims + notices, briefing content, scenario
  state/       demo state (React context + reducer)
  screens/     IntakeScreen, ResearchScreen, ReviewScreen
  components/  shared UI, modals, review/ (document, figures, Glass Box panel, navigation, approval)
  lib/         status metadata, formatting, scenario time
```

Every quantitative claim in `data/claims.ts` links to one or more records in `data/evidence.ts`. Totals reconcile (affected 420k + 280k + 150k = 850k; displaced 65k + 40k + 20k = 125k; houses 16,000 + 10,500 + 6,000 = 32,500; evacuation centres 150 + 110 + 60 = 320). The only discrepancy (UN OCHA's 445,000 for Eastern Visayas) is intentional, explained in the briefing and not included in the national total.
