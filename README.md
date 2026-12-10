# Private lending landing page – Xperto Hypothèques

Static landing page (Quebec French) for Serujan Kanesalingam's debt-consolidation / creative refinancing offer.

## Files
- `index.html` – page markup
- `styles.css` – brand styles (navy `#071A44`, indigo `#1C1968`, blue `#155EEF`, gold `#C9A45C`, Manrope)
- `script.js` – VSL play button, FAQ accordion, sticky mobile CTA

## Funnel
Menu → hero (photo) → stats → VSL → lender strip → pain → cost of waiting → **savings calculator** → solution → fit filter → 4 steps → **qualifying survey** (`#admissibilite`, LeadGenPrime survey `eHEMEBLiexVV2uEUenDK`) → testimonials → about → FAQ → final CTA.

All CTAs open a 4-question eligibility popup (owner? debt? income? ready for 15 min?). Only qualified visitors are sent to the survey. The calculator's "Prendre rendez-vous" button opens the same popup via the `#button-UFNr-E_soT0` bridge.

Partner lender logos: add them to `LENDER_LOGOS` at the top of `script.js`.

## Deploy
No build step. Deploy the folder as-is on Vercel, Netlify or GitHub Pages.
