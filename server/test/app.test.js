import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import app from "../src/app.js";

test("Express API serves category requests for the Vercel server service", async t => {
  const server = createServer(app);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/api/category/books`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.category, "books");
  assert.equal(data.count, 5);
});
