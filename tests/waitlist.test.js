const test = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../api/waitlist');
const fs = require('node:fs');

test('waitlist only confirms an acknowledged write and rejects invalid input', async t => {
  const signup = { role:'user', name:'Test', country:'Nigeria', city:'Lagos', phone:'+2340000000000' };
  const send = async body => {
    const res = { setHeader(){}, status(n){this.code=n;return this}, json(data){return [this.code,data.ok]} };
    return handler({method:'POST',headers:{},body},res);
  };
  const upstream = t.mock.method(global,'fetch',async () => Response.json({ok:false}));
  assert.deepEqual(await send({...signup,phone:''}),[400,false]);
  assert.deepEqual(await send({...signup,website:'spam'}),[400,false]);
  assert.equal(upstream.mock.callCount(),0);
  assert.deepEqual(await send(signup),[502,false]);
  upstream.mock.mockImplementation(async()=>new Response('Unavailable',{status:503}));
  assert.deepEqual(await send(signup),[502,false]);
  upstream.mock.mockImplementation(async()=>{throw new Error('timeout')});
  assert.deepEqual(await send(signup),[503,false]);
  upstream.mock.mockImplementation(async()=>Response.json({ok:true}));
  assert.deepEqual(await send(signup),[200,true]);
});

test('public pages only depend on scripts allowed by the deployed policy',()=>{
  for (const file of [...require('../src/pages.json').pages.map(p=>p.out),'wall.html','wall-admin.html']) {
    const html=fs.readFileSync(file,'utf8');
    assert.doesNotMatch(html,/<script\b(?![^>]*\b(?:src=|type="application\/(?:ld\+)?json"))[^>]*>/i,file);
    for (const [,src] of html.matchAll(/<script[^>]* src="\/?([^"]+)"/g)) {
      if (!src.startsWith('_vercel/')) new Function(fs.readFileSync(src,'utf8'));
    }
  }
});
