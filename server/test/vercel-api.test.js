import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import handler from "../../api/index.js";

test("Vercel API function forwards rewritten category requests to Express", async t => {
  const server = createServer(handler);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());

  const address = server.address();
  const response = await fetch(
    `http://127.0.0.1:${address.port}/api/index?route=category%2Fbooks`
  );
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.category, "books");
  assert.equal(data.count, 5);
});
