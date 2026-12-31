const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');

test('wall fallback reports success only when Formspree accepts the message', async () => {
  const source = readFileSync(require.resolve('../api/wall/submit.js'), 'utf8');
  for (const outcome of ['accepted', 'rejected', 'offline']) {
    let endpoint, payload;
    const sandbox = {
      module: {}, process: { env: {} },
      async fetch(url, options) {
        endpoint = url;
        payload = JSON.parse(options.body);
        if (outcome === 'offline') throw new Error('offline');
        return { ok: outcome === 'accepted' };
      }
    };
    vm.runInNewContext(source, sandbox);
    const response = {
      setHeader() {},
      status(code) { this.code = code; return this; },
      send(body) { this.data = JSON.parse(body); }
    };
    await sandbox.module.exports({ method: 'POST', body: { name: 'Test', message: 'Hello' } }, response);
    assert.equal(endpoint, 'https://formspree.io/f/xjgqdokd');
    assert.equal(payload.message, 'Hello');
    assert.equal(response.code, outcome === 'accepted' ? 200 : 502);
    assert.equal(Boolean(response.data.ok), outcome === 'accepted');
  }
});
