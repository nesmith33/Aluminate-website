module.exports = async (req,res) => {
  res.setHeader('Cache-Control','private, no-store');
  if(process.env.VERCEL_ENV==='preview' && req.method==='GET' && req.query.check==='c38e9068bfb7471599cd') {
    const token=process.env.GHL_FORMS_READ_TOKEN;
    if(!token) return res.status(503).json({connected:false});
    const r=await fetch('https://services.leadconnectorhq.com/forms/submissions?locationId=1BTfzTeobJ9Rjj1eSLYY&formId=KsXZgMgdK0fq60jqeZfX&startAt=2026-12-21&endAt=2026-12-22&limit=1&page=1',{headers:{Authorization:'Bearer '+token,Version:'2021-07-28'}});
    return res.json({status:r.status,connected:r.ok && (await r.json()).submissions?.[0]?.formId==='KsXZgMgdK0fq60jqeZfX'});
  }
  const ref = req.body?.ref;
  const fail = status => res.status(status).json({verified:false});
  if(req.method !== 'POST' || req.headers['sec-fetch-site'] !== 'same-origin' ||
     typeof ref !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(ref)) return fail(400);
  const token = process.env.GHL_FORMS_READ_TOKEN;
  if(!token) return fail(503);
  const formId = 'KsXZgMgdK0fq60jqeZfX';
  const date = offset => new Date(Date.now()+offset*86400000).toISOString().slice(0,10);
  try {
    for(let page=1;page<=5;page++){
      const query = new URLSearchParams({formId,locationId:'1BTfzTeobJ9Rjj1eSLYY',startAt:date(-1),endAt:date(1),limit:100,page});
      const response = await fetch('https://services.leadconnectorhq.com/forms/submissions?'+query,{
        headers:{Authorization:'Bearer '+token,Version:'2021-07-28'},signal:AbortSignal.timeout(4000)
      });
      if(!response.ok) return fail(502);
      const {submissions,meta} = await response.json();
      const verified = submissions.some(s=>{
        const age = Date.now()-Date.parse(s.createdAt);
        if(s.formId!==formId || !s.id || !(age>=0 && age<1800000)) return false;
        try {
          const url = new URL(s.others.eventData.page.url);
          return url.origin==='https://'+req.headers.host && ['/contact','/contact.html'].includes(url.pathname)
            && url.searchParams.get('inquiry_ref')===ref;
        } catch { return false; }
      });
      if(verified) return res.json({verified:true});
      if(!meta?.nextPage) break;
    }
    return fail(200);
  } catch { return fail(502); }
};