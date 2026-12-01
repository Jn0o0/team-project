// Storage keys
const FAVORITES_KEY = "voltra_favorites";
const CART_KEY = "voltra_cart_v4";
const ORDERS_KEY = "voltra_orders_v4";
const PENDING_ORDER_KEY = "voltra_pending_order_v4";

// Favorites helpers
export function getLocalFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isProductFavorited(id) {
  const favorites = getLocalFavorites();
  return favorites.some((item) => item.id === id);
}

export function toggleLocalFavorite(product) {
  const favorites = getLocalFavorites();
  const existsIndex = favorites.findIndex((item) => item.id === product.id);
  let updated;

  if (existsIndex > -1) {
    updated = favorites.filter((item) => item.id !== product.id);
  } else {
    updated = [
      ...favorites,
      {
        id: product.id,
        title: product.name || product.title,
        name: product.name || product.title,
        brand: product.brand || "TECH",
        image: product.image || product.thumbnail,
        thumbnail: product.thumbnail || product.image,
        price: Number(product.price) || 0,
        oldPrice: product.oldPrice ? Number(product.oldPrice) : null,
        discountPercentage:
          product.discountPercentage ||
          (product.oldPrice && product.oldPrice > product.price
            ? ((product.oldPrice - product.price) / product.oldPrice) * 100
            : null),
        rating: product.rating || 4.5,
      },
    ];
  }

  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("voltra_update"));
  } catch (err) {
    console.error("Failed to save favorites:", err);
  }

  return updated;
}

export function saveLocalFavorites(items) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(items || []));
    window.dispatchEvent(new Event("voltra_update"));
  } catch (err) {
    console.error("Failed to save favorites:", err);
  }
}

export function getFavoritesCount() {
  return getLocalFavorites().length;
}

// Cart helpers
export function getLocalCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToLocalCart(product, quantity = 1) {
  const cart = getLocalCart();
  const existingIndex = cart.findIndex((item) => item.id === product.id);
  let updated;

  if (existingIndex > -1) {
    updated = [...cart];
    updated[existingIndex].quantity =
      (updated[existingIndex].quantity || 1) + quantity;
  } else {
    updated = [
      ...cart,
      {
        id: product.id,
        title: product.name || product.title,
        name: product.name || product.title,
        brand: product.brand || "TECH",
        image: product.image || product.thumbnail,
        thumbnail: product.thumbnail || product.image,
        price: Number(product.price) || 0,
        quantity: quantity,
        specs: product.specs || "Standard",
      },
    ];
  }

  try {
    localStorage.setItem(CART_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("voltra_update"));
  } catch (err) {
    console.error("Failed to save cart:", err);
  }

  return updated;
}

export function saveLocalCart(items) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items || []));
    window.dispatchEvent(new Event("voltra_update"));
  } catch (err) {
    console.error("Failed to save cart:", err);
  }
}

export function clearCart() {
  saveLocalCart([]);
}

function saveConfirmedOrder(orderRecord) {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const deduped = existing.filter((o) => o.orderId !== orderRecord.orderId);
    localStorage.setItem(ORDERS_KEY, JSON.stringify([orderRecord, ...deduped]));
  } catch (err) {
    console.error("Failed to save order record:", err);
  }

  saveLocalCart([]);
  window.dispatchEvent(new Event("voltra_update"));
}

// Order submission (legacy / direct)
export async function submitCheckoutOrder(orderData) {
  const orderId = `ORD-2026-${Math.floor(100000 + Math.random() * 900000)}`;
  const orderRecord = {
    orderId,
    createdAt: new Date().toISOString(),
    status: "Confirmed",
    customer: orderData.customer,
    shippingAddress: orderData.shippingAddress,
    paymentMethod: orderData.paymentMethod || "Card",
    items: orderData.items || [],
    pricing: orderData.pricing || {},
  };

  saveConfirmedOrder(orderRecord);

  return {
    success: true,
    orderId,
    estimatedDelivery: "Nov 28–Dec 1",
    order: orderRecord,
  };
}

// Paymob Gateway helpers
export async function getPaymobConfigStatus() {
  const res = await fetch("/api/paymob/config-status");
  if (!res.ok) {
    throw new Error("Could not reach Paymob backend service.");
  }
  return res.json();
}

export function getPendingPaymobOrder() {
  try {
    const raw = localStorage.getItem(PENDING_ORDER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearPendingPaymobOrder() {
  try {
    localStorage.removeItem(PENDING_ORDER_KEY);
  } catch (err) {
    console.error("Failed to clear pending order:", err);
  }
}

export async function initiatePaymobPayment(orderData) {
  const merchantOrderId = `ORD-2026-${Math.floor(100000 + Math.random() * 900000)}`;

  const res = await fetch("/api/paymob/create-payment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...orderData,
      merchantOrderId,
      returnUrl: `${window.location.origin}/checkout`,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.error || "Failed to initialize Paymob payment.");
  }

  const pendingRecord = {
    orderId: merchantOrderId,
    paymobOrderId: data.paymobOrderId,
    currency: data.currency || "EGP",
    customer: {
      name: `${orderData.customer.firstName} ${orderData.customer.lastName}`.trim(),
      email: orderData.customer.email,
      phone: orderData.customer.phone,
    },
    shippingAddress: orderData.shippingAddress,
    paymentMethod:
      orderData.paymentMethod === "wallet"
        ? "Paymob Mobile Wallet"
        : "Paymob Online Card",
    items: orderData.items || [],
    pricing: orderData.pricing || {},
  };

  try {
    localStorage.setItem(PENDING_ORDER_KEY, JSON.stringify(pendingRecord));
  } catch (err) {
    console.error("Failed to save pending Paymob order:", err);
  }

  return data;
}

export async function verifyPaymobCallback(queryParams) {
  const res = await fetch("/api/paymob/verify-hmac", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(queryParams),
  });
  return res.json();
}

export function finalizePaymobOrder(transactionInfo = {}) {
  const pending = getPendingPaymobOrder();
  if (!pending) return null;

  const orderRecord = {
    orderId: pending.orderId,
    paymobOrderId: transactionInfo.order || pending.paymobOrderId,
    paymobTransactionId: transactionInfo.id || null,
    createdAt: new Date().toISOString(),
    status: "Paid via Paymob",
    customer: pending.customer,
    shippingAddress: pending.shippingAddress,
    paymentMethod: pending.paymentMethod,
    items: pending.items,
    pricing: pending.pricing,
  };

  saveConfirmedOrder(orderRecord);
  clearPendingPaymobOrder();
  return orderRecord;
}
