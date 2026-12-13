export function isValidWhatsAppNumber(n: string): boolean {
  return /^[1-9][0-9]{7,14}$/.test(n);
}

export function buildWhatsAppUrl(number: string, lines: string[]): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
}
