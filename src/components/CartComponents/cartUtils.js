// Pricing rules shared by the Cart page and its components.
// Same rules as the Checkout page, so both totals always match.
export const SHIPPING_COST = 0;
export const TAX_RATE = 0.08;
export const MAX_QUANTITY = 10;

export function formatPrice(val) {
  if (typeof val !== "number" || isNaN(val)) return "$0.00";
  return val.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
