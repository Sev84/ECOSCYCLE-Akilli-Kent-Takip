
const m = {"target": "Web_Touch_R09_PointerTap_20261216.data.unityweb", "n": 38272300, "sha256": "9a2604d32f773e7fd2e5054d3515ea9bf98f3cad4121b242820615ecc49ac0ee", "parts": [{"path": "Web_Touch_R09_PointerTap_20261216.data.unityweb.p1-0c1c8a37e6b2.bin", "n": 19136150, "sha256": "0c1c8a37e6b209ce3512ba75a971969e28aaf9bf87c9d7a911b47cac05655704"}, {"path": "Web_Touch_R09_PointerTap_20261216.data.unityweb.p2-0d20816b6bb4.bin", "n": 19136150, "sha256": "0d20816b6bb4053aa586cbab402ed43fa3128c53885f7ee5bda8c65eac338e4d"}]};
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
        if(!res.ok) throw Error('Part response '+res.status);
        const b=await res.arrayBuffer();
        if(b.byteLength!==part.n) throw Error('Part length');
        const h=await crypto.subtle.digest('SHA-256',b);
        const hex=Array.from(new Uint8Array(h), x=>x.toString(16).padStart(2,'0')).join('');
        if(hex!==part.sha256) throw Error('Part integrity');
        controller.enqueue(new Uint8Array(b));
        if(next===m.parts.length) controller.close();
      } catch(err) {controller.error(err);}
    },
    cancel(){abort.abort();}
  }, {highWaterMark:0});
  e.respondWith(Promise.resolve(new Response(stream,{headers:{
    'Content-Type':'application/octet-stream','Content-Length':String(m.n),'Cache-Control':'no-store'
  }})));
});
