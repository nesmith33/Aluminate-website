const pages={home:'Home',capabilities:'Capabilities',finishes:'Finishes',masterworks:'Masterworks',about:'About',contact:'Contact'};
const page=document.body.dataset.page||'home';
const header=`<header><a class="logo" href="/"><img src="/logo-dark.png" alt="ALUMINATE" class="brand-logo"><span class="header-tagline">CREATIVE MASTERY.<br>ENGINEERED.</span></a><button class="menu" aria-label="Toggle navigation" aria-expanded="false">☰</button><nav>${Object.entries(pages).map(([k,v])=>`<a ${page===k?'aria-current="page"':''} href="/${k==='home'?'':k}">${v}</a>`).join('')}<a class="btn" href="/contact">START A PROJECT ↗</a></nav></header>`;
const footer=`<footer class="footer"><div><div class="footer-brand"><img src="/logo-dark.png" alt="ALUMINATE" class="brand-logo"></div></div><div><p>Explore</p>${Object.entries(pages).map(([k,v])=>`<a class="link" style="margin-right:15px" href="/${k==='home'?'':k}">${v}</a>`).join('')}<a class="link" style="margin-right:15px" href="/industry-insights">Industry Insights</a></div><div><p>Premium digitally printed beverage cans for ambitious brands.</p><p>© 2026 Aluminate LLC · Powered by Lagersmith</p></div></footer>`;
document.getElementById('header').innerHTML=header;document.getElementById('footer').innerHTML=footer;
document.querySelector('.menu').addEventListener('click',e=>{let n=document.querySelector('nav');n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',n.classList.contains('open'))});
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.07});document.querySelectorAll('.reveal').forEach(e=>obs.observe(e));

 // Keep campaign details on first-party navigation without writing browser storage.
(() => {
  const formId = 'KsXZgMgdK0fq60jqeZfX';
  const frame = document.getElementById('inline-' + formId);
  const layer = window.dataLayer = window.dataLayer || [];
  const keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term',
    'utm_id','utm_source_platform','gclid','gbraid','wbraid','gad_source','gad_campaignid'];
  const query = new URLSearchParams(location.search);
  const campaign = keys.filter(key => {
    const value = query.get(key);
    return value && value.length <= 512 && !/[@\x00-\x1f]/.test(value);
  });
  function decorate(url) {
    for (const key of campaign) url.searchParams.set(key, query.get(key));
    return url.href;
  }
  if (campaign.length) {
    for (const link of document.links) {
      if (link.origin !== location.origin || link.hasAttribute('download') ||
          link.getAttribute('href').startsWith('#') || !["/","/capabilities","/finishes","/masterworks","/about","/contact","/industry-insights","/how-to-create-a-nutrition-facts-label-for-a-beverage","/choosing-the-right-aluminum-can-liner"].includes(link.pathname)) continue;
      const url = new URL(link.href);
      if (!keys.some(key => url.searchParams.has(key))) link.href = decorate(url);
    }
  }
  if (frame) {
    const widget = new URL(frame.src);
    if (widget.origin === 'https://api.leadconnectorhq.com' && widget.pathname === '/widget/form/' + formId) {
      if (campaign.length) {
        frame.loading = "eager";
        frame.src = decorate(widget);
      }
      let recorded = false;
      window.addEventListener('message', event => {
        if (recorded || event.origin !== widget.origin || event.source !== frame.contentWindow) return;
        let data = event.data;
        if (typeof data === 'string') {
          try { data = JSON.parse(data); } catch { return; }
        }
        if (!data || data.success === false || data.error || (data.formId && data.formId !== formId)) return;
        const type = Array.isArray(data) ? data[0] : data.type || data.event;
        // Require an explicit completion. Never count clicks, resize or sticky-contact updates.
        if (!['form-submitted','ghl-form-submit','ghl_form_submit'].includes(type)) return;
        recorded = true;
        layer.push({event:'aluminate_inquiry_success', form_id:formId});
      });
    }
  }
  // Preview builds retain local dataLayer events without activating production tags.
  const id = 'GTM-P35FP986';
  if (!['www.aluminatecans.com','aluminatecans.com'].includes(location.hostname) ||
      document.querySelector('script[src*="googletagmanager.com/gtm.js?id=' + id + '"]')) return;
  layer.push({'gtm.start':Date.now(), event:'gtm.js'});
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
  document.head.appendChild(tag);
})();
