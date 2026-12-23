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
  // Engagement only. Never emit form_start or a lead from a click or visibility.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin !== location.origin || link.pathname !== '/contact' ||
        link.hasAttribute('download')) return;
    const label = link.textContent.trim().toUpperCase();
    const action = label.startsWith('REQUEST SAMPLES / QUOTE') ? 'samples_or_quote'
      : label.startsWith('REQUEST SAMPLES') ? 'samples'
      : label.startsWith('START') ? 'start_project' : 'contact';
    const placement = link.closest('header') ? 'header'
      : link.closest('footer') ? 'footer' : 'body';
    layer.push({event:'aluminate_contact_click', cta_action:action, cta_placement:placement});
  }, true);

  if (frame) {
    const visibility = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting && entry.intersectionRect.height > 0)) return;
      visibility.disconnect();
      layer.push({event:'aluminate_form_visible'});
    });
    visibility.observe(frame);
  }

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
    if (!query.has('inquiry_ref')) {
      try {
  const url = new URL(location.href);
  const ref = crypto.randomUUID();
  url.searchParams.set('inquiry_ref',ref);
  sessionStorage.setItem('aluminate.pending', JSON.stringify({ref,time:Date.now(),query:url.search}));
  history.replaceState(history.state,'',url);
} catch {}

    }
    const widget = new URL(frame.src);
    if (widget.origin === 'https://api.leadconnectorhq.com' && widget.pathname === '/widget/form/' + formId) {
      if (campaign.length) {
        frame.loading = "eager";
        frame.src = decorate(widget);
      }
      // Only the confirmation page verifies and records completed inquiries.
    }
  }
  // Preview builds retain local dataLayer events without activating production tags.
  const id = 'GTM-P35FP986';
  // QA branch only. Require a tagged Tag Assistant session on this project's preview.
  if (!/^aluminate-website-[a-z0-9]+-island-hour\.vercel\.app$/.test(location.hostname)) return;
  if (query.has('gtm_debug') && query.get('utm_campaign')==='phase2_validation') sessionStorage.setItem('phase2Debug','yes');
  if (sessionStorage.getItem('phase2Debug')!=='yes' ||
      document.querySelector('script[src*="googletagmanager.com/gtm.js?id=' + id + '"]')) return;
  // Opt-in QA only: keep the real page, GTM and form in the top-level document.
  if (query.get('utm_content') === 'narrow390' && window === window.top) {
    const narrow = () => {
      if (innerWidth <= 420) return;
      document.documentElement.style.cssText = 'width:390px;max-width:390px;overflow-x:hidden';
      document.body.style.cssText += ';width:390px;max-width:390px;';
      for (const sheet of document.styleSheets) {
        if (sheet.href !== location.origin + '/style.css') continue;
        for (const rule of sheet.cssRules) {
          if (rule instanceof CSSMediaRule && /^\\(max-width:\\s*\\d+px\\)$/.test(rule.conditionText) &&
              Number(rule.conditionText.match(/\\d+/)[0]) >= 390) rule.media.mediaText='all';
        }
      }
    };
    if (window.opener) window.resizeTo(390+outerWidth-innerWidth,760+outerHeight-innerHeight);
    setTimeout(narrow,300);
  }
  layer.push({'gtm.start':Date.now(), event:'gtm.js'});
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
  document.head.appendChild(tag);
})();
