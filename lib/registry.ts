// Lookup in the issuer's registry by full name or phone number.
// Names and phones are never written on-chain; the registry only maps them to an NFT address.

export type RegistryEntry = {
  asset: string;
  recipientName: string;
  /** Other spellings of the same name (e.g. Cyrillic). */
  nameAliases?: string[];
  phone?: string;
};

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
 * Exact matching only: a full phone number, or at least two whole words of the name
 * (any order). Partial queries return nothing so the registry cannot be browsed.
 */
export function searchRegistry<T extends RegistryEntry>(entries: T[], query: string): T[] {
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
