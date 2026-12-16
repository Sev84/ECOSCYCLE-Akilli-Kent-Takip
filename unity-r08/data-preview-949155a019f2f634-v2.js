
const m = {"target": "Web_Touch_R08_GroundLane_20261216.data.unityweb", "n": 38272369, "sha256": "949155a019f2f634e87a399cd133ec799f1fe8142a16d97015a401fa543f9bc0", "parts": [{"path": "Web_Touch_R08_GroundLane_20261216.data.unityweb.p1-bfc771a7a737.bin", "n": 19136185, "sha256": "bfc771a7a737cd8a225ad12ffac4283d41ce0c192f4cdfb1b2c54fe49b9bd4d8"}, {"path": "Web_Touch_R08_GroundLane_20261216.data.unityweb.p2-bcbb49a29bfb.bin", "n": 19136184, "sha256": "bcbb49a29bfbb59f76254e882bcdcc13e5dab8a70b32289b5e481f78f7ef3f86"}]};
const scopedURL = (path) => new URL(path,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if (r.method!=='GET' || r.url!==scopedURL(m.target) || r.headers.has('Range')) return;
  let next=0;
  const abort=new AbortController();
  const stream=new ReadableStream({
    async pull(controller) {
      try {
        const part=m.parts[next++];
        if(!part) {controller.close();return;}
        // Integrity takes one part, never both or the assembled asset.
        const res=await fetch(scopedURL(part.path), {
          cache:'no-store',redirect:'error',credentials:'same-origin',signal:abort.signal
        });
        // fetch() decodes HTTP Content-Encoding. Check the actual decoded bytes below.
        if(!res.ok) throw Error('Part response '+res.status);
        const b=await res.arrayBuffer();
        if(b.byteLength!==part.n) throw Error('Part length');
        const h=await crypto.subtle.digest('SHA-256',b);
        const hex=Array.from(new Uint8Array(h), x=>x.toString(16).padStart(2,'0')).join('');
        if(hex!==part.sha256) throw Error('Part integrity');
        controller.enqueue(new Uint8Array(b));
        if(next===m.parts.length) controller.close();
      } catch(err) {console.error('SMART-DROP R08 data delivery:',err?.message||String(err)); controller.error(err);}
    },
    cancel(){abort.abort();}
  }, {highWaterMark:1});
  e.respondWith(Promise.resolve(new Response(stream,{headers:{
    'Content-Type':'application/octet-stream','Content-Length':String(m.n),'Cache-Control':'no-store'
  }})));
});
