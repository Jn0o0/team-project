/* global process, Buffer */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const PAYMOB_BASE_URL = "https://accept.paymob.com";

/**
 * Loads key=value pairs from .env into process.env without overriding existing vars.
 */
export function loadEnvFile(rootDir = process.cwd()) {
  const envPath = path.join(rootDir, ".env");
  if (!fs.existsSync(envPath)) return;

  const content = fs.readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;

    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env) || process.env[key] === "") {
      process.env[key] = value;
    }
  }
}

function getPaymobConfig() {
  loadEnvFile();
  return {
    apiKey: (process.env.PAYMOB_API_KEY || "").trim(),
    secretKey: (process.env.PAYMOB_SECRET_KEY || "").trim(),
    publicKey: (process.env.PAYMOB_PUBLIC_KEY || "").trim(),
    cardIntegrationId: (process.env.PAYMOB_CARD_INTEGRATION_ID || "").trim(),
    walletIntegrationId: (process.env.PAYMOB_WALLET_INTEGRATION_ID || "").trim(),
    iframeId: (process.env.PAYMOB_IFRAME_ID || "").trim(),
    hmacSecret: (process.env.PAYMOB_HMAC_SECRET || "").trim(),
    currency: (process.env.PAYMOB_CURRENCY || "EGP").trim() || "EGP",
  };
}

async function paymobPost(url, body, extraHeaders = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...extraHeaders },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail =
      data?.detail ||
      data?.message ||
      (typeof data === "object" ? JSON.stringify(data) : "Paymob API error");
    const err = new Error(`Paymob error (${response.status}): ${detail}`);
    err.statusCode = response.status;
    throw err;
  }

  return data;
}

function buildBillingData(customer = {}, shipping = {}) {
  return {
    apartment: shipping.apt?.trim() || "NA",
    email: customer.email?.trim() || "customer@example.com",
    floor: "NA",
    first_name: customer.firstName?.trim() || "Customer",
    street: shipping.address?.trim() || "NA",
    building: "NA",
    phone_number: customer.phone?.trim() || "+201000000000",
    shipping_method: "PKG",
    postal_code: shipping.postalCode?.trim() || "00000",
    city: shipping.city?.trim() || "Cairo",
    country: shipping.country?.trim() || "EG",
    last_name: customer.lastName?.trim() || "User",
    state: shipping.state?.trim() || shipping.city?.trim() || "Cairo",
  };
}

function buildIntentionItems(items, amountCents) {
  if (!Array.isArray(items) || items.length === 0) return [];

  const mapped = items.map((item) => ({
    name: String(item.title || item.name || "Product").slice(0, 50),
    amount: Math.max(1, Math.round((Number(item.price) || 0) * 100)),
    description: String(item.brand || item.specs || "Voltra Tech Product").slice(0, 100),
    quantity: Math.max(1, Number(item.quantity) || 1),
  }));

  const itemsTotal = mapped.reduce((sum, item) => sum + item.amount * item.quantity, 0);
  if (itemsTotal === amountCents) return mapped;
  if (amountCents > itemsTotal) {
    mapped.push({
      name: "Estimated Tax (8%)",
      amount: amountCents - itemsTotal,
      description: "Order tax",
      quantity: 1,
    });
    return mapped;
  }

  return [];
}

/**
 * Primary flow: Paymob Intention API (v1) + Unified Checkout using Secret Key & Public Key.
 */
async function createUnifiedIntention(cfg, orderPayload, amountCents, merchantOrderId) {
  const paymentMethod = orderPayload.paymentMethod === "wallet" ? "wallet" : "card";
  const selectedIds = [];

  if (paymentMethod === "wallet") {
    if (!cfg.walletIntegrationId) {
      throw Object.assign(
        new Error("Missing PAYMOB_WALLET_INTEGRATION_ID in .env (from Paymob Dashboard -> Payment Integrations)."),
        { statusCode: 400 }
      );
    }
    selectedIds.push(Number(cfg.walletIntegrationId));
  } else {
    if (!cfg.cardIntegrationId) {
      throw Object.assign(
        new Error("Missing PAYMOB_CARD_INTEGRATION_ID in .env (from Paymob Dashboard -> Payment Integrations)."),
        { statusCode: 400 }
      );
    }
    selectedIds.push(Number(cfg.cardIntegrationId));
  }

  const billingData = buildBillingData(orderPayload.customer, orderPayload.shippingAddress);
  const intentionBody = {
    amount: amountCents,
    currency: cfg.currency,
    payment_methods: selectedIds,
    items: buildIntentionItems(orderPayload.items, amountCents),
    billing_data: billingData,
    customer: {
      first_name: billingData.first_name,
      last_name: billingData.last_name,
      email: billingData.email,
      extras: { phone: billingData.phone_number },
    },
    special_reference: merchantOrderId,
  };

  if (orderPayload.returnUrl) {
    intentionBody.redirection_url = orderPayload.returnUrl;
  }

  const res = await paymobPost(`${PAYMOB_BASE_URL}/v1/intention/`, intentionBody, {
    Authorization: `Token ${cfg.secretKey}`,
  });

  const checkoutUrl =
    `${PAYMOB_BASE_URL}/unifiedcheckout/?publicKey=${encodeURIComponent(cfg.publicKey)}` +
    `&clientSecret=${encodeURIComponent(res.client_secret)}`;

  return {
    success: true,
    mode: "unified",
    merchantOrderId,
    paymobOrderId: res.intention_order_id || res.id,
    currency: cfg.currency,
    clientSecret: res.client_secret,
    checkoutUrl,
  };
}

/**
 * Legacy Classic Accept API flow (API Key + iFrame ID).
 */
async function createClassicPayment(cfg, orderPayload, amountCents, merchantOrderId) {
  const paymentMethod = orderPayload.paymentMethod === "wallet" ? "wallet" : "card";
  const integrationId =
    paymentMethod === "wallet" ? cfg.walletIntegrationId : cfg.cardIntegrationId;

  if (!integrationId) {
    const missingKey =
      paymentMethod === "wallet" ? "PAYMOB_WALLET_INTEGRATION_ID" : "PAYMOB_CARD_INTEGRATION_ID";
    throw Object.assign(new Error(`Missing ${missingKey} in .env.`), { statusCode: 400 });
  }

  if (paymentMethod === "card" && !cfg.iframeId) {
    throw Object.assign(new Error("Missing PAYMOB_IFRAME_ID in .env."), { statusCode: 400 });
  }

  const authRes = await paymobPost(`${PAYMOB_BASE_URL}/api/auth/tokens`, { api_key: cfg.apiKey });
  const orderRes = await paymobPost(`${PAYMOB_BASE_URL}/api/ecommerce/orders`, {
    auth_token: authRes.token,
    delivery_needed: "false",
    amount_cents: String(amountCents),
    currency: cfg.currency,
    merchant_order_id: merchantOrderId,
    items: [],
  });

  const paymentKeyRes = await paymobPost(`${PAYMOB_BASE_URL}/api/acceptance/payment_keys`, {
    auth_token: authRes.token,
    amount_cents: String(amountCents),
    expiration: 3600,
    order_id: orderRes.id,
    currency: cfg.currency,
    integration_id: Number(integrationId),
    billing_data: buildBillingData(orderPayload.customer, orderPayload.shippingAddress),
  });

  if (paymentMethod === "wallet") {
    const walletPhone = (orderPayload.walletPhone || orderPayload.customer?.phone || "").trim();
    if (!walletPhone) {
      throw Object.assign(new Error("Wallet phone number is required."), { statusCode: 400 });
    }
    const walletRes = await paymobPost(`${PAYMOB_BASE_URL}/api/acceptance/payments/pay`, {
      source: { identifier: walletPhone, subtype: "WALLET" },
      payment_token: paymentKeyRes.token,
    });
    const redirectUrl =
      walletRes.redirect_url || walletRes.iframe_redirection_url || null;
    if (!redirectUrl && String(walletRes.success) !== "true") {
      const detail =
        walletRes?.data?.message || walletRes?.detail || "Wallet payment could not be initiated.";
      throw Object.assign(new Error(`Paymob wallet error: ${detail}`), { statusCode: 400 });
    }
    return {
      success: true,
      mode: "wallet",
      merchantOrderId,
      paymobOrderId: orderRes.id,
      currency: cfg.currency,
      redirectUrl,
    };
  }

  return {
    success: true,
    mode: "card",
    merchantOrderId,
    paymobOrderId: orderRes.id,
    currency: cfg.currency,
    paymentToken: paymentKeyRes.token,
    iframeUrl: `${PAYMOB_BASE_URL}/api/acceptance/iframes/${cfg.iframeId}?payment_token=${paymentKeyRes.token}`,
  };
}

/**
 * Entry point: uses Unified Intention API when Secret/Public keys are set, otherwise Classic API.
 */
export async function createPaymobPayment(orderPayload) {
  const cfg = getPaymobConfig();
  const totalAmount = Number(orderPayload?.pricing?.total || 0);
  const amountCents = Math.round(totalAmount * 100);

  if (!Number.isFinite(amountCents) || amountCents <= 0) {
    throw Object.assign(new Error("Order total must be greater than zero."), { statusCode: 400 });
  }

  const merchantOrderId =
    orderPayload.merchantOrderId ||
    `ORD-2026-${Math.floor(100000 + Math.random() * 900000)}`;

  if (cfg.secretKey && cfg.publicKey) {
    try {
      return await createUnifiedIntention(cfg, orderPayload, amountCents, merchantOrderId);
    } catch (err) {
      // Some Paymob wallet integrations (e.g. UIG) work only on Classic Acceptance API
      const canFallbackClassic =
        orderPayload.paymentMethod === "wallet" && cfg.apiKey && err.statusCode === 404;
      if (!canFallbackClassic) throw err;
    }
  }

  if (cfg.apiKey) {
    return createClassicPayment(cfg, orderPayload, amountCents, merchantOrderId);
  }

  throw Object.assign(new Error("Paymob credentials are missing in .env."), { statusCode: 500 });
}

/**
 * Verifies Paymob callback query parameters using SHA-512 HMAC when PAYMOB_HMAC_SECRET is set.
 */
export function verifyPaymobHmac(params) {
  const cfg = getPaymobConfig();
  if (!cfg.hmacSecret || !params?.hmac) {
    return { verified: false, skipped: true };
  }

  const hmacKeys = [
    "amount_cents",
    "created_at",
    "currency",
    "error_occured",
    "has_parent_transaction",
    "id",
    "integration_id",
    "is_3d_secure",
    "is_auth",
    "is_capture",
    "is_refunded",
    "is_standalone_payment",
    "is_voided",
    "order",
    "owner",
    "pending",
    "source_data.pan",
    "source_data.sub_type",
    "source_data.type",
    "success",
  ];

  const concatenated = hmacKeys.map((key) => String(params[key] ?? "")).join("");
  const computed = crypto
    .createHmac("sha512", cfg.hmacSecret)
    .update(concatenated)
    .digest("hex");

  const expectedBuf = Buffer.from(computed, "utf8");
  const receivedBuf = Buffer.from(String(params.hmac), "utf8");
  const verified =
    expectedBuf.length === receivedBuf.length &&
    crypto.timingSafeEqual(expectedBuf, receivedBuf);

  return { verified, skipped: false };
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

/**
 * Shared HTTP middleware handler used by both Vite dev server and standalone paymobServer.
 */
export async function handlePaymobApiRequest(req, res) {
  const url = new URL(req.url, "http://localhost");
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/api/paymob/config-status") {
    const cfg = getPaymobConfig();
    const usesUnified = Boolean(cfg.secretKey && cfg.publicKey);
    return sendJson(res, 200, {
      mode: usesUnified ? "unified" : "classic",
      hasSecretKey: Boolean(cfg.secretKey),
      hasPublicKey: Boolean(cfg.publicKey),
      hasApiKey: Boolean(cfg.apiKey),
      hasCardIntegration: usesUnified
        ? Boolean(cfg.cardIntegrationId)
        : Boolean(cfg.cardIntegrationId && cfg.iframeId),
      hasWalletIntegration: Boolean(cfg.walletIntegrationId),
      currency: cfg.currency,
    });
  }

  if (req.method === "POST" && pathname === "/api/paymob/create-payment") {
    try {
      const body = await readJsonBody(req);
      const result = await createPaymobPayment(body);
      return sendJson(res, 200, result);
    } catch (err) {
      return sendJson(res, err.statusCode || 500, {
        success: false,
        error: err.message || "Failed to initialize Paymob payment",
      });
    }
  }

  if (req.method === "POST" && pathname === "/api/paymob/verify-hmac") {
    try {
      const body = await readJsonBody(req);
      const result = verifyPaymobHmac(body);
      return sendJson(res, 200, result);
    } catch (err) {
      return sendJson(res, 400, {
        verified: false,
        error: err.message || "Invalid verification request",
      });
    }
  }

  return sendJson(res, 404, { error: "Not found" });
}
