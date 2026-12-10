import { sha256 } from "@noble/hashes/sha2.js";

// Lookup in the issuer's registry by email, full name or phone number.
// Emails, names and phones are never written on-chain; the registry only maps them to an NFT address.

export type RegistryEntry = {
  asset: string;
  recipientName: string;
  /** Other spellings of the same name (e.g. Cyrillic). */
  nameAliases?: string[];
  phone?: string;
  email?: string;
  /** SHA-256 of the lowercased email, so a real address is not published in the code. */
  emailHash?: string;
};

export const hashEmail = (email: string) =>
  Array.from(sha256(new TextEncoder().encode(email.trim().toLowerCase())), (b) => b.toString(16).padStart(2, "0")).join("");

const nameTokens = (value: string) =>
  value.toLowerCase().replace(/ё/g, "е").split(/[^\p{L}]+/u).filter(Boolean);

/** Digits only; the local "8 7xx…" form is treated as "+7 7xx…". Returns "" if not a phone. */
export function normalizePhone(value: string): string {
  if (!/^\+?[\d\s()-]+$/.test(value.trim())) return "";
  const digits = value.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return "";
  return digits.length === 11 && digits.startsWith("8") ? `7${digits.slice(1)}` : digits;
}

/**
 * Exact matching only: a full email, a full phone number, or at least two whole words of the name
 * (any order). Partial queries return nothing so the registry cannot be browsed.
 */
export function searchRegistry<T extends RegistryEntry>(entries: T[], query: string): T[] {
  const email = query.trim().toLowerCase();
  if (email.includes("@")) {
    const hash = hashEmail(email);
    return entries.filter((e) => e.email?.trim().toLowerCase() === email || e.emailHash === hash);
  }

  const phone = normalizePhone(query);
  if (phone) return entries.filter((e) => e.phone && normalizePhone(e.phone) === phone);

  const wanted = nameTokens(query);
  if (wanted.length < 2) return [];
  return entries.filter((e) =>
    [e.recipientName, ...(e.nameAliases ?? [])].some((name) => {
      const have = nameTokens(name);
      return wanted.every((token) => have.includes(token));
    }),
  );
}

export type SortKey = "newest" | "oldest" | "name" | "number";

export function sortCertificates<T extends { issueDate: string; recipientName: string; certificateNumber: string }>(list: T[], key: SortKey): T[] {
  return [...list].sort((a, b) => {
    if (key === "name") return a.recipientName.localeCompare(b.recipientName);
    if (key === "number") return a.certificateNumber.localeCompare(b.certificateNumber, undefined, { numeric: true });
    return key === "newest" ? b.issueDate.localeCompare(a.issueDate) : a.issueDate.localeCompare(b.issueDate);
  });
}
