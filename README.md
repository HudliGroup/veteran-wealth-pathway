# VWP website redesign — complete source package
Updated locally, with no Netlify Agent Runner or deployment credits used.

## Preview
Open `dist/index.html`, or from this folder run `python3 -m http.server 8000 --directory dist` and open localhost:8000. No dependency installation required. All forms are in preview mode by default; they do not transmit or store submissions in local preview. Articles and calculators work offline.

## Deploy when ready
Use a Git-based build deployment of the **entire extracted project** (not only the `dist` folder), with the root `netlify.toml`. The build enables Netlify forms. Enable form detection in Netlify, verify `vwp-rent-buy-analysis` and `vwp-tour-request`, and set a form notification to Blake's verified team email for each. No email address is published in the front end. Review pricing before publishing; normal hosting/deploy usage may consume credits.

For HubSpot, follow `campaign/ACTIVATION_GUIDE.md` to configure the form, subscription type, secret environment variables, approved sender, and 30-week workflow. The package contains the original 30-article CSV and server-side consent bridge; it does not contain secrets, live CRM contacts or an activated workflow. Tour requests do not enroll people in marketing. Test with a controlled contact before launch.

## What changed
- Eight requested navigation destinations, mobile menu and analysis CTA.
- Five contextual tour links: three community cards, Deal of the Day, Featured Builder. Requests prefill the source and property or builder.
- Mortgage, affordability and rent-vs-buy calculators; 30 original article pages displayed in dialogs and a rotating weekly editorial selection.
- Added statewide benefits, resource center, regional guidance and official savings links. Builder opportunities remain illustrative / to verify, not advertised live offers.
- Public name is Veteran Wealth Pathway. The header uses a VWP text wordmark.

## Testing
`node scripts/test-lead.mjs` tests the HubSpot bridge using mock requests. No real leads are sent during local QA. Test form capture and HubSpot in the deployed environment before launch.
