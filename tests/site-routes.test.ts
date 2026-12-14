import assert from "node:assert/strict";
import test from "node:test";
import { resolveRoute } from "../lib/site-routes.ts";

test("the domain root shows the landing page", () => {
  assert.deepEqual(resolveRoute("", "", true), { kind: "landing" });
  assert.deepEqual(resolveRoute("#unknown", "", true), { kind: "landing" });
});

test("site sections open by hash", () => {
  assert.deepEqual(resolveRoute("#news", "", true), { kind: "page", page: "news" });
  assert.deepEqual(resolveRoute("#/for-employers", "", true), { kind: "page", page: "for-employers" });
});

test("QR codes and product links still open the product", () => {
  assert.deepEqual(resolveRoute("#app", "", true), { kind: "product" });
  assert.deepEqual(resolveRoute("#verify", "", true), { kind: "product" });
  assert.deepEqual(resolveRoute("", "?certificate=abc", true), { kind: "product" });
});

test("builds without a landing page always open the product", () => {
  assert.deepEqual(resolveRoute("#news", "", false), { kind: "product" });
});
