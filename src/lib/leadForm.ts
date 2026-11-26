import { SITE } from "@/lib/site";

/**
 * Embedded Check Cherry lead form + conversion detection (added 2026-11-26).
 *
 * Same approach as the Magic Mirror Brooklyn landing pages, which have
 * counted real leads this way since 2026-10-06: the Check Cherry widget saves
 * a lead by POSTing to /api/v1/leads(.json). We count a lead only when that
 * request completes with HTTP 2xx, so a half-filled or failed form never
 * counts, and at most once per page view.
 *
 * On a lead: GA4 `generate_lead`, plus the Google Ads conversion
 * "NJ Flower Walls Website Lead". On localhost nothing is sent to Google; the
 * script only records `window.__njfwLead` so the flow can be tested safely.
 *
 * The fetch/XHR hooks are installed BEFORE the widget script is injected, so
 * the widget's own request is always seen.
 */
export const LEAD_FORM_SCRIPT = `(function(){
  var ADS_ID=${JSON.stringify(SITE.ads.id)}, ADS_LABEL=${JSON.stringify(SITE.ads.leadLabel)};
  var LOCAL=/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname);
  function fireLead(src){
    if(window.__njfwLead)return;window.__njfwLead=src;
    if(LOCAL||typeof window.gtag!=='function')return;
    window.gtag('event','generate_lead',{lead_source:src,page_path:location.pathname});
    if(ADS_ID&&ADS_LABEL)window.gtag('event','conversion',{send_to:ADS_ID+'/'+ADS_LABEL});
  }
  function isLeadPost(m,u){return /^post$/i.test(m||'')&&/\\/api\\/v1\\/leads(\\.json)?(\\?|$)/.test(String(u||''));}
  try{var _f=window.fetch;if(_f&&!_f.__njfw){window.fetch=function(i,o){var u=typeof i==='string'?i:(i&&i.url),m=(o&&o.method)||(i&&i.method)||'GET',p=_f.apply(this,arguments);if(isLeadPost(m,u)){p.then(function(r){if(r&&r.ok)fireLead('form');},function(){});}return p;};window.fetch.__njfw=1;}}catch(e){}
  try{var X=XMLHttpRequest.prototype;if(!X.__njfw){var _o=X.open,_s=X.send;X.__njfw=1;
    X.open=function(m,u){this.__njfwLead=isLeadPost(m,u);return _o.apply(this,arguments);};
    X.send=function(){if(this.__njfwLead){var x=this;this.addEventListener('load',function(){if(x.status>=200&&x.status<300)fireLead('form');});}return _s.apply(this,arguments);};}}catch(e){}
  if(!document.getElementById('cc-widgets')){
    var s=document.createElement('script');s.id='cc-widgets';s.async=true;
    s.src=${JSON.stringify(`${SITE.booking.host}/api/checkcherry_widgets`)};
    document.body.appendChild(s);
  }
})();`;

/** data-props for the widget div, exactly as Check Cherry's embed code writes it. */
export const LEAD_FORM_PROPS = JSON.stringify({
  apiKey: SITE.booking.widgetApiKey,
  host: SITE.booking.host,
  contactFormId: SITE.booking.contactFormId,
});
