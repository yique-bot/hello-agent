const test = require("node:test");
const assert = require("node:assert/strict");
const { greet } = require("../hello");

test("greet returns a friendly message", () => {
  assert.strictEqual(greet(), "Hello, world!");
});

