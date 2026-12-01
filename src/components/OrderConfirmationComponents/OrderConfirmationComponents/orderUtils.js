// Helpers shared by the Order Confirmation page and its components.

// Same key shopService.submitCheckoutOrder saves orders under (newest first).
export const ORDERS_KEY = "voltra_orders_v4";
export const TAX_RATE = 0.08;

export function readOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function formatPrice(val) {
  if (typeof val !== "number" || isNaN(val)) return "$0.00";
  return val.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

// Illustrative window (order date + 6 to 9 days), same as the Checkout copy.
export function getDeliveryWindow(base) {
  const start = addDays(base, 6);
  const end = addDays(base, 9);
  const month = (d) => d.toLocaleDateString("en-US", { month: "long" });
  const startLabel = `${month(start)} ${start.getDate()}`;
  const endLabel =
    start.getMonth() === end.getMonth()
      ? `${end.getDate()}`
      : `${month(end)} ${end.getDate()}`;
  return `${startLabel} – ${endLabel}`;
}
