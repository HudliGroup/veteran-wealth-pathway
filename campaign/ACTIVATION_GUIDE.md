# VWP lead capture and 30-week drip campaign

## What is ready
- The website has a static Netlify-detectable form, named `vwp-rent-buy-analysis`. All verified requests go to the Netlify Forms inbox. Form submissions contain names, email, optional housing figures and timeline, explicit permission to respond, and separate optional consent to weekly marketing emails. No disability rating, credit information, government documents or financial account data are requested.
- The Netlify platform-signed `formSubmitted` event invokes the server-side HubSpot bridge only when the lead gave both permissions. A mock unit test confirms it does not forward non-opt-in leads; the integration has not been tested against a live account. It transfers only the name, email and consent, not housing amounts.
- The private ChatGPT preview intentionally does not send or store submissions. The Netlify Git/build deployment runs the build command to enable live form handling.

## Activate in Netlify
1. Deploy the **whole repository** as a Netlify project, with `netlify.toml` at the root, the publish directory `dist` and included functions directory. Use a Git/build deployment, not a drag-and-drop of just the static files; drag/drop does not include the form event function. No external dependency installation is needed; Node 20+.
2. In Netlify enable form detection and redeploy if needed. Verify the detected form named `vwp-rent-buy-analysis`. Configure a secure team notification or monitor the Forms dashboard for all personalized-analysis requests. Assign someone to respond to these requests even when the weekly-email box is unchecked.
3. Review access controls, retention and privacy policy with your brokerage. Limit form access to authorized staff. Delete unnecessary submissions as appropriate. Do not make the site public until the end-to-end test passes.

## Activate in HubSpot
1. Create a marketing email subscription type for VWP weekly educational emails and a dedicated form for consenting VWP leads. Include the contact properties `firstname`, `lastname`, `email` and appropriate processing and communication consent. Create an appropriately scoped server-side access token for the Forms API.
2. Set these four environment variables in Netlify (Functions scope), **never in the front-end or source repository**:
   - HUBSPOT_PORTAL_ID
   - HUBSPOT_FORM_ID (GUID of the dedicated form)
   - HUBSPOT_ACCESS_TOKEN (secret)
   - HUBSPOT_SUBSCRIPTION_TYPE_ID
3. In HubSpot create and approve 30 automated marketing email drafts using the CSV's Email Subject and Email Body columns (ordered by Week). Add the verified sender, business physical mailing address, unsubscribe link and compliant brokerage identity/footer; use the actual VWP business name and contact channel. Remove any placeholder content. Optional: use the article graphics from the earlier campaign kit.
4. Configure the workflow to enroll on submission of the dedicated VWP form **and** active subscription/consent for the VWP educational emails. Confirm Marketing Contact permissions, plan/action limits, and double opt-in settings where applicable. Disable automatic re-enrollment to avoid restarting the campaign on repeated submissions. Re-check opt-in and suppression before every send, and stop for unsubscribe, bounced/invalid address or withdrawal of consent.
5. Send Week 1 after confirmation and then one email per week for 30 weeks; rotate VA benefits, rent/buy and wealth. If a confirmed personalized analysis is delivered separately, avoid embedding private financial details in the marketing stream. Approve sender and content before switching on the workflow.
6. Conduct two tests with a controlled test email address: one opted-in inquiry and one without marketing opt-in. Verify both in Netlify, only the opted-in contact in the dedicated HubSpot form, correct subscription and one enrollment. Confirm the unsubscribe link and verify withdrawal prevents later send. In test mode use a draft or test-only workflow rather than enrolling any actual leads.
7. Monitor the function logs (status only; no PII) and Netlify submissions. A failed bridge does not erase the original request. Reconcile opted-in submissions before reprocessing to avoid duplicate enrollment; do not manually send marketing to contacts without consent. Only activate the campaign once QA is complete.

## Suggested optional immediate inquiry acknowledgment (separate from marketing)
Subject: We received your VWP rent vs. buy request

Thank you for reaching out to Veteran Wealth Pathway. We received your request for a personalized rent-versus-buy comparison. We'll use the details you provided to explore your homeownership options and follow up about your request. There is no obligation to buy.

Veteran Wealth Pathway

## Documentation
- https://docs.netlify.com/manage/forms/setup/
- https://docs.netlify.com/build/functions/trigger-on-events/
- https://developers.hubspot.com/docs/api-reference/legacy/marketing/forms/v3-legacy/submit-data-authenticated
- https://knowledge.hubspot.com/forms/form-automations

## Tour-request follow-up
The new `vwp-tour-request` Netlify form captures property/community interest, source section, name, email, optional telephone and preferred time. Set a form email notification to Blake's verified Netlify team email. Do not enroll tour requests into the marketing workflow; they are separate from the optional analysis form opt-in.
