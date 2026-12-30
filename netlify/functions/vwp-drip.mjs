// Netlify verifies the signature of platform event invocations (formSubmitted).
// Only explicitly opted-in requests are transmitted to the configured HubSpot form.
// No public fetch handler is exposed and no personal data is logged.
const OPT_IN_TEXT = 'Yes, I also want weekly VWP educational emails about VA loan benefits, rent vs. buy, and building wealth through homeownership. I can unsubscribe at any time.';
const CONTACT_TEXT = 'I request a personalized analysis and agree that Veteran Wealth Pathway may email me about this request.';
export async function forwardOptIn(data, env=process.env, send=fetch) {
  if (!data || data.source !== 'vwp-personalized-rent-buy' || data.contact_consent !== 'yes' || data.drip_opt_in !== 'yes' || data['bot-field']) return {status:'ignored'};
  const email=String(data.email||'').trim();
  const first=String(data.firstname||'').trim().slice(0,80),last=String(data.lastname||'').trim().slice(0,80);
  if (!first || !last || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return {status:'invalid'};
  const portal=env.HUBSPOT_PORTAL_ID,form=env.HUBSPOT_FORM_ID,token=env.HUBSPOT_ACCESS_TOKEN,sub=Number(env.HUBSPOT_SUBSCRIPTION_TYPE_ID);
  if (!portal || !/^\d+$/.test(portal) || !form || !/^[a-f0-9-]{36}$/i.test(form) || !token || !Number.isInteger(sub)||sub<=0) return {status:'not-configured'};
  const body={
    fields:[{name:'firstname',value:first},{name:'lastname',value:last},{name:'email',value:email}],
    context:{pageName:'VWP personalized rent vs. buy analysis'},
    legalConsentOptions:{consent:{consentToProcess:true,text:CONTACT_TEXT,communications:[{value:true,subscriptionTypeId:sub,text:OPT_IN_TEXT}]}}
  };
  const url='https://api.hsforms.com/submissions/v3/integration/secure/submit/'+encodeURIComponent(portal)+'/'+encodeURIComponent(form);
  const result=await send(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!result.ok)throw new Error('HubSpot form submission failed: HTTP '+result.status);
  return {status:'forwarded'};
}
export default {
  async formSubmitted(event) {
    const result=await forwardOptIn(event.data);
    console.log('VWP campaign event: '+result.status);
  }
};
