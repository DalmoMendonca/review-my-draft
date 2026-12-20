/* Public reference/marketing pages only. No analytics until explicit consent. */
(() => {
  'use strict';
  const ID = 'G-XYVH6ZTBZH';
  const preference = 'dalmo_public_analytics_v1';
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical || navigator.globalPrivacyControl === true) return;
  let page;
  try { page = new URL(canonical.href); } catch { return; }
  if (page.hostname !== location.hostname || page.protocol !== 'https:') return;
  page.search = ''; page.hash = '';
  // Only the specific public document that loaded this script may be measured.
  const normalize = p => p.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/';
  if (normalize(location.pathname) !== normalize(page.pathname)) return;
  let choice = null;
  try { choice = localStorage.getItem(preference); } catch {}
  let active = false;
  const referrer = (() => { try { return new URL(document.referrer).origin + '/'; } catch { return ''; } })();
  function remember(value) { choice = value; try { localStorage.setItem(preference, value); } catch {} }
  function start() {
    if (active || choice !== 'allow' || navigator.globalPrivacyControl === true) return;
    active = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function() { window.dataLayer.push(arguments); };
    gtag('consent', 'default', {analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config', ID, {send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:location.hostname,cookie_flags:'SameSite=Lax;Secure',page_location:page.href,page_referrer:referrer});
    gtag('event', 'page_view', {page_location:page.href,page_referrer:referrer,page_title:document.title});
    const script = document.createElement('script'); script.async = true; script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; script.referrerPolicy='origin';
    document.head.append(script);
  }
  function deny() {
    remember('decline');
    window['ga-disable-' + ID] = true;
    if (active && window.gtag) gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    // Clear only this origin's Google Analytics cookies; do not touch app data.
    for(const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if(name === '_ga' || name === '_ga_' + ID.slice(2)) document.cookie=name+'=; Max-Age=0; path=/; Secure; SameSite=Lax';
    }
    active = false;
  }
  /* Only explicit, curated public project links. No user-entered content. */
  document.addEventListener('click', event => {
    if (!active || choice !== 'allow') return;
    const link = event.target instanceof Element && event.target.closest('a[data-public-project]');
    if (!link) return;
    const destination = new URL(link.href);
    destination.search = ''; destination.hash = '';
    gtag('event','project_open',{project_url:destination.href,page_location:page.href});
  });
  function mount() {
    const host = document.createElement('div');
    host.style.cssText = 'font:14px/1.5 system-ui,sans-serif; margin:18px auto; max-width:860px; padding:0 24px; color:inherit;';
    const details = document.createElement('details');
    const label = document.createElement('summary'); label.textContent = 'Analytics preferences'; label.style.cursor='pointer';
    const text = document.createElement('p'); text.textContent = 'Optional Google Analytics measures public page visits and project links. No analytics runs unless you allow it. You can change your choice here anytime.';
    const allow = document.createElement('button'); allow.type='button'; allow.textContent='Allow analytics'; allow.style.cssText='font:inherit; padding:7px 12px; margin-right:8px; cursor:pointer;';
    const decline = document.createElement('button'); decline.type='button'; decline.textContent='Decline'; decline.style.cssText='font:inherit; padding:7px 12px; cursor:pointer;';
    const status=document.createElement('span'); status.setAttribute('role','status'); status.style.marginLeft='10px';
    function render() { status.textContent=choice==='allow'?'Allowed':choice==='decline'?'Declined':'Not enabled'; }
    allow.addEventListener('click',()=>{remember('allow');start();render();details.open=false;});
    decline.addEventListener('click',()=>{deny();render();details.open=false;});
    details.append(label,text,allow,decline,status);
    host.append(details);
    (document.querySelector('footer') || document.body).append(host);
    details.open = choice === null;
    render();
    if(choice==='allow')start();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
