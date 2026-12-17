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
  i18n/        react-i18next setup, locale formatting, binding of scenario data to translations
  locales/     en/ and fr/ translation files: ui.json (interface) and content.json (scenario)
sample-data/   sample alert PDFs (English and French) and their generator
```

Every quantitative claim in `data/claims.ts` links to one or more records in `data/evidence.ts`. Totals reconcile (affected 420k + 280k + 150k = 850k; displaced 65k + 40k + 20k = 125k; houses 16,000 + 10,500 + 6,000 = 32,500; evacuation centres 150 + 110 + 60 = 320). The only discrepancy (UN OCHA's 445,000 for Eastern Visayas) is intentional, explained in the briefing and not included in the national total.

## Languages

English (default) and French, switched from the **EN / FR** control in the header. The choice is saved in `localStorage` (`evidence-desk.language`) and can be changed at any stage: progress, the selected figure, edited figures and approval status are kept. Text edits are kept per language, because the two versions of a sentence differ.

- Interface text lives in `src/locales/{en,fr}/ui.json`; scenario content (alert, briefing, claims, notices, evidence metadata, research stages) in `content.json`. The data files under `src/data` keep ids, figures, statuses and evidence links (their English text is only a fallback); `src/i18n/bindContent.ts` connects their display fields to the translation files.
- Numbers and dates follow the locale (`850,000` / `850 000`, `15 Dec 2026` / `15 déc. 2026`). Figures a reviewer types in either style are treated as the same number.
- Source documents are English originals. In French their titles and excerpts are shown as published, labelled *Extrait original (anglais)*, with a separate *Traduction non officielle*. The member alert is the exception: it exists in both languages, so French mode shows its French version.
- Sample alerts: `sample-data/Sample_Crisis_Alert_Philippines_Typhoon.pdf` and `sample-data/Exemple_Alerte_Crise_Philippines_Typhon.pdf` (`python sample-data/make_alert_pdf.py <out.pdf> en|fr`).
