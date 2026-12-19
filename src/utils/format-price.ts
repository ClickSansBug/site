/**
 * Formats an amount in francs with a straight apostrophe as thousands
 * separator ("1'500"), exactly like the design. Intl is not used on purpose:
 * fr-CH produces a typographic apostrophe (’).
 */
export function formatPrice(amount: number): string {
  return String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
}
