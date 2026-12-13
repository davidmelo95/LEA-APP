import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from './server.js';

test('serves LEA 2.0 on GET / and the classic version on GET /legacy', async () => {
  const app = createApp();
  const server = http.createServer(app);

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /text\/html/);
    const html = await res.text();
    assert.match(html, /Juego de aprendizaje — Leah/);

    const legacyRes = await fetch(`http://127.0.0.1:${port}/legacy`);
    assert.equal(legacyRes.status, 200);
    assert.match(legacyRes.headers.get('content-type') || '', /text\/html/);
    const legacyHtml = await legacyRes.text();
    assert.match(legacyHtml, /Juego de aprendizaje — Leah/);
    assert.match(legacyHtml, /¡A jugar y aprender!/);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
