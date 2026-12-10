import assert from "node:assert/strict";
import test from "node:test";
import { normalizePhone, searchRegistry } from "../lib/registry.ts";

const entries = [
  { asset: "a", recipientName: "Alex Morgan", nameAliases: ["Алекс Морган"], phone: "+7 700 000 00 00" },
  { asset: "b", recipientName: "Пётр Семёнов" },
];

test("phone formats are equivalent", () => {
  assert.equal(normalizePhone("8 (700) 000-00-00"), "77000000000");
  assert.equal(searchRegistry(entries, "87000000000")[0]?.asset, "a");
  assert.equal(searchRegistry(entries, "+7 700 000 00 01").length, 0);
  assert.equal(normalizePhone("12345"), "");
});

test("name search ignores order, case and ё", () => {
  assert.equal(searchRegistry(entries, "morgan ALEX")[0]?.asset, "a");
  assert.equal(searchRegistry(entries, "Морган Алекс")[0]?.asset, "a");
  assert.equal(searchRegistry(entries, "Семенов Петр")[0]?.asset, "b");
});

test("partial queries do not browse the registry", () => {
  assert.equal(searchRegistry(entries, "Alex").length, 0);
  assert.equal(searchRegistry(entries, "Al Mor").length, 0);
  assert.equal(searchRegistry(entries, "").length, 0);
});
