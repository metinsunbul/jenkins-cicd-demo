const test = require('node:test');
const assert = require('node:assert');
const app = require(' ./app');
test('health endpoint should return UP', async () > {
const server = app.listen(0);
await new Promise((resolve) > server.once('listening', resolve));
const { port } = server.address();
const res = await fetch(`http: /localhost:${port}/health`);
assert.strictEqual(res.status, 200);
assert.strictEqual((await res.json()).status, 'UP');
server.close();
});
