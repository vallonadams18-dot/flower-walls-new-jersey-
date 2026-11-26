/**
 * Lead source tracking for Check Cherry links (added 2026-11-26).
 *
 * Check Cherry saves UTM tags that arrive on its booking/contact URLs, so
 * every lead it records can say where it came from. Rather than editing the
 * ~30 places that render a Check Cherry link, this one inline script tags the
 * link at the moment it is clicked:
 *
 *   - If the visitor landed on this site with utm_* / gclid / gbraid / wbraid
 *     (e.g. from a Google Ads click), those are remembered for 30 days and
 *     passed through to Check Cherry unchanged.
 *   - Otherwise the link gets utm_source=flowerwallsnewjersey.com and
 *     utm_medium=website, i.e. an organic/direct visitor.
 *   - utm_content is always the page the click happened on, so leads show
 *     which page converted.
 *   - Params already on a link are never overwritten.
 *   - A GA4 `booking_click` event fires when GA4 is loaded.
 *
 * The client portal sign-in link is skipped: it is not a lead.
 * Nothing here stores personal data; only campaign tags and the page path.
 */
export const LEAD_TRACKING_SCRIPT = `(function(){
  var KEYS=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid'];
  var STORE='njfw_attr', TTL=30*24*3600*1000;
  function load(){try{var v=JSON.parse(localStorage.getItem(STORE)||'null');if(v&&Date.now()-v.t<TTL)return v.p;}catch(e){}return null;}
  try{
    var q=new URLSearchParams(location.search),p={},any=false;
    KEYS.forEach(function(k){var v=q.get(k);if(v){p[k]=v.slice(0,200);any=true;}});
    if(any)localStorage.setItem(STORE,JSON.stringify({t:Date.now(),p:p}));
  }catch(e){}
  function tag(a,e){
    if(!a||!a.href)return;
    var orig=a.dataset.njfwOrig||a.getAttribute('href');
    var u;try{u=new URL(orig,location.href);}catch(e){return;}
    if(!/(^|\\.)checkcherry\\.com$/.test(u.hostname))return;
    if(/^\\/users\\//.test(u.pathname))return;
    var s=load()||{utm_source:'flowerwallsnewjersey.com',utm_medium:'website'};
    if(!s.utm_content)s.utm_content=location.pathname;
    Object.keys(s).forEach(function(k){if(!u.searchParams.has(k))u.searchParams.set(k,s[k]);});
    a.dataset.njfwOrig=orig;a.href=u.toString();
    if(e&&e.type==='click'&&typeof window.gtag==='function'){window.gtag('event','booking_click',{link_url:u.origin+u.pathname,page_path:location.pathname});}
  }
  function h(e){var t=e.target;var a=t&&t.closest?t.closest('a[href]'):null;if(a)tag(a,e);}
  ['mousedown','touchstart','keydown','click'].forEach(function(ev){document.addEventListener(ev,h,{capture:true,passive:true});});
})();`;
