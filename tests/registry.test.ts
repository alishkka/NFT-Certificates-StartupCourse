import assert from "node:assert/strict";
import test from "node:test";
import { hashEmail, normalizePhone, searchRegistry, sortCertificates } from "../lib/registry.ts";

const entries = [
  { asset: "a", recipientName: "Alex Morgan", nameAliases: ["Алекс Морган"], phone: "+7 700 000 00 00", email: "alex@example.com" },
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

test("email search is exact and case-insensitive", () => {
  assert.equal(searchRegistry(entries, " Alex@Example.com ")[0]?.asset, "a");
  assert.equal(searchRegistry(entries, "@example.com").length, 0);
});

test("certificates sort by date, name and number", () => {
  const list = [
    { issueDate: "2026-01-02", recipientName: "B", certificateNumber: "10" },
    { issueDate: "2026-03-01", recipientName: "A", certificateNumber: "9" },
  ];
  assert.equal(sortCertificates(list, "newest")[0].recipientName, "A");
  assert.equal(sortCertificates(list, "oldest")[0].recipientName, "B");
  assert.equal(sortCertificates(list, "name")[0].recipientName, "A");
  assert.equal(sortCertificates(list, "number")[0].certificateNumber, "9");
});

test("a registry entry can be found by email hash alone", () => {
  const hashed = [{ asset: "c", recipientName: "C D", emailHash: hashEmail("grad@example.com") }];
  assert.equal(searchRegistry(hashed, "Grad@Example.com")[0]?.asset, "c");
  assert.equal(searchRegistry(hashed, "other@example.com").length, 0);
});
