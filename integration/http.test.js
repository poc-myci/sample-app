import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import { app } from '../src/app.js';

let url;
before(async () => {
  app.listen(0);
  await once(app, 'listening');
  url = `http://localhost:${app.address().port}`;
});
after(() => {
  app.close();
  app.closeAllConnections();
});

const get = async (path) => {
  const response = await fetch(url + path);
  return [response.status, await response.text()];
};

test('greets the name in the query', async () => assert.deepEqual(await get('/?name=Ana'), [200, 'Hello, Ana\n']));
test('reports that it is healthy', async () => assert.deepEqual(await get('/health'), [200, 'ok\n']));
test('has no bucket outside of an environment', async () => assert.deepEqual(await get('/bucket'), [200, 'none\n']));
test('does not know other paths', async () => assert.equal((await get('/nope'))[0], 404));
