import { Link } from "react-router-dom";
import {
  Lock,
  Package,
  CreditCard,
  Smartphone,
  CheckCircle2,
  ShoppingBag,
  AlertCircle,
  ShieldCheck,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";

const INPUT_CLASS =
  "mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400";

function formatPrice(val, currency = "EGP") {
  if (typeof val !== "number" || isNaN(val)) return "0.00";
  return val.toLocaleString("en-US", { style: "currency", currency });
}

function TextField({ label, value, onChange, placeholder, type = "text", required = true }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={INPUT_CLASS}
      />
    </div>
  );
}

// Security badge, missing-ID warning, and validation error banner
export function CheckoutStatusBanners({ gatewayStatus, paymentMethod, errorMessage }) {
  const missingCardSetup =
    gatewayStatus && paymentMethod === "card" && !gatewayStatus.hasCardIntegration;
  const missingWalletSetup =
    gatewayStatus && paymentMethod === "wallet" && !gatewayStatus.hasWalletIntegration;

  return (
    <>
      <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-blue-100/80 bg-blue-50/70 p-3.5 text-xs text-blue-600">
        <Lock size={15} className="shrink-0" />
        <span>
          Powered by <strong>Paymob</strong> · 256-bit SSL encrypted checkout. Card details are entered directly in Paymob&apos;s secure gateway.
        </span>
      </div>

      {(missingCardSetup || missingWalletSetup) && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
          <AlertCircle size={16} className="mt-0.5 shrink-0 text-amber-600" />
          <div>
            <p className="font-semibold">Paymob Integration ID required in .env</p>
            <p className="mt-1 text-[11px] leading-relaxed">
              Your Secret &amp; Public keys are saved. Add{" "}
              <code>
                {paymentMethod === "card"
                  ? "PAYMOB_CARD_INTEGRATION_ID"
                  : "PAYMOB_WALLET_INTEGRATION_ID"}
              </code>{" "}
              from Paymob Dashboard &rarr; Developers &rarr; Payment Integrations into <code>.env</code>.
            </p>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-red-700">
          <AlertCircle size={16} className="shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}
    </>
  );
}

// Customer contact, simplified shipping address, and Paymob payment method form
export function CheckoutForm({ formData, onFieldChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="lg:col-span-7">
      <section>
        <h2 className="text-base font-bold text-slate-900">01 Contact details</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="First name *"
            value={formData.firstName}
            onChange={(v) => onFieldChange("firstName", v)}
            placeholder="First name"
          />
          <TextField
            label="Last name *"
            value={formData.lastName}
            onChange={(v) => onFieldChange("lastName", v)}
            placeholder="Last name"
          />
          <TextField
            label="Email address *"
            type="email"
            value={formData.email}
            onChange={(v) => onFieldChange("email", v)}
            placeholder="name@example.com"
          />
          <TextField
            label="Phone number *"
            type="tel"
            value={formData.phone}
            onChange={(v) => onFieldChange("phone", v)}
            placeholder="+20 100 000 0000"
          />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-base font-bold text-slate-900">02 Shipping address</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <TextField
              label="Street address *"
              value={formData.address}
              onChange={(v) => onFieldChange("address", v)}
              placeholder="Street address or building"
            />
          </div>
          <TextField
            label="City *"
            value={formData.city}
            onChange={(v) => onFieldChange("city", v)}
            placeholder="Cairo"
          />
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-blue-100/80 bg-blue-50/60 px-4 py-3 text-xs font-semibold text-blue-900">
          <Package size={15} className="text-blue-600 shrink-0" />
          <span>Free standard shipping · 3–5 business days</span>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-base font-bold text-slate-900">03 Payment via Paymob</h2>
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onFieldChange("paymentMethod", "card")}
              className={`flex h-12 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                formData.paymentMethod === "card"
                  ? "bg-blue-50 text-blue-600 border border-blue-300"
                  : "bg-slate-50 text-slate-600 border border-gray-200 hover:bg-blue-50/50"
              }`}
            >
              <CreditCard size={15} />
              <span>Online Card (Visa / Mastercard / Meeza)</span>
            </button>
            <button
              type="button"
              onClick={() => onFieldChange("paymentMethod", "wallet")}
              className={`flex h-12 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                formData.paymentMethod === "wallet"
                  ? "bg-blue-50 text-blue-600 border border-blue-300"
                  : "bg-slate-50 text-slate-600 border border-gray-200 hover:bg-blue-50/50"
              }`}
            >
              <Smartphone size={15} />
              <span>Mobile Wallet (Vodafone / Orange / e&amp;)</span>
            </button>
          </div>

          {formData.paymentMethod === "card" ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs text-slate-600">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <ShieldCheck size={16} className="text-blue-600 shrink-0" />
                <span>Paymob Unified Checkout</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-gray-500">
                Clicking <strong>Pay with Paymob</strong> opens Paymob&apos;s encrypted checkout page with 3D Secure verification.
              </p>
            </div>
          ) : (
            <TextField
              label="Mobile wallet number *"
              type="tel"
              value={formData.walletPhone}
              onChange={(v) => onFieldChange("walletPhone", v)}
              placeholder="010xxxxxxxx"
            />
          )}
        </div>
      </section>
    </form>
  );
}

// Sticky order summary panel with pricing breakdown and Paymob submit button
export function OrderSummarySidebar({ cart, pricing, isSubmitting, onPay }) {
  const { currency, subtotal, totalItemsCount, estimatedTax, total } = pricing;

  return (
    <aside className="lg:col-span-5">
      <div className="sticky top-28 rounded-2xl border border-gray-100 bg-slate-50/80 p-6">
        <h3 className="text-base font-bold text-slate-900">Order summary</h3>
        <div className="mt-4 space-y-3">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3.5 rounded-xl border border-gray-100 bg-white p-3.5 shadow-2xs"
            >
              <img
                src={item.image || item.thumbnail}
                alt={item.title || item.name}
                className="h-14 w-14 rounded-lg bg-slate-50 object-contain p-1"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  {item.brand || "TECH"}
                </p>
                <h4 className="truncate text-xs font-semibold text-slate-900">
                  {item.title || item.name}
                </h4>
                <p className="mt-0.5 text-[11px] text-gray-400">
                  {item.specs || "Standard"} · Qty {item.quantity || 1}
                </p>
                <p className="mt-1 text-xs font-bold text-slate-900">
                  {formatPrice((Number(item.price) || 0) * (item.quantity || 1), currency)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-2.5 border-t border-gray-200/80 pt-4 text-xs">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal · {totalItemsCount} items</span>
            <span className="font-semibold text-slate-900">{formatPrice(subtotal, currency)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Shipping</span>
            <span className="font-semibold text-slate-900">Free</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Estimated tax (8%)</span>
            <span className="font-semibold text-slate-900">{formatPrice(estimatedTax, currency)}</span>
          </div>
          <div className="flex justify-between border-t border-gray-200/80 pt-3 text-base font-bold text-slate-900">
            <span>Total</span>
            <span className="text-xl font-extrabold text-slate-900">{formatPrice(total, currency)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onPay}
          disabled={isSubmitting || cart.length === 0}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? "Connecting to Paymob..." : `Pay with Paymob · ${formatPrice(total, currency)}`}
        </button>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-gray-400">
          <Lock size={12} />
          <span>Secure Paymob Checkout · {currency}</span>
        </p>

        <Link
          to="/favorites"
          className="mt-4 block w-full rounded-lg bg-blue-50/80 py-2.5 text-center text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
        >
          &larr; Back to favorites
        </Link>
      </div>
    </aside>
  );
}

// Fallback confirmation view when returning directly from Paymob
export function OrderConfirmedSection({ order }) {
  return (
    <div className="mt-12 mx-auto max-w-xl rounded-3xl border border-gray-100 bg-white p-10 text-center shadow-[0_2px_16px_rgba(0,0,0,0.02)]">
      <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ring-8 ring-emerald-50">
        <CheckCircle2 size={44} />
      </div>
      <h2 className="text-2xl font-bold text-slate-900">Payment Successful! Order Confirmed</h2>
      <p className="mt-2 text-xs text-gray-500">
        Order ID: <strong className="text-slate-900">{order.orderId}</strong>
        {order.transactionId && (
          <> · Paymob Tx: <strong className="text-slate-900">#{order.transactionId}</strong></>
        )}
      </p>
      <div className="mt-6 rounded-2xl border border-gray-100 bg-slate-50/80 p-5 text-left text-xs text-gray-600 flex justify-between font-semibold text-slate-900">
        <span>Total Paid via Paymob:</span>
        <span className="text-blue-600 font-bold text-sm">
          {formatPrice(order.total, order.currency)}
        </span>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center">
        <Link to="/shop" className="rounded-lg bg-blue-600 px-6 py-3 text-xs font-semibold text-white hover:bg-blue-700 transition">
          Continue Shopping
        </Link>
        <Link to="/favorites" className="rounded-lg border border-gray-200 bg-white px-5 py-3 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition">
          View Favorites
        </Link>
      </div>
    </div>
  );
}

// Embedded Paymob Classic iFrame view when PAYMOB_IFRAME_ID is used
export function PaymobIframeSection({ session, total, onBack }) {
  return (
    <div className="mt-8 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-slate-50 px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-gray-50 transition cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Edit details</span>
          </button>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Paymob Secure Card Checkout</h2>
            <p className="text-[11px] text-gray-500">
              Order #{session.merchantOrderId} · Amount: <strong>{formatPrice(total, session.currency)}</strong>
            </p>
          </div>
        </div>
        <a
          href={session.iframeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
        >
          <span>Open in new tab</span>
          <ExternalLink size={13} />
        </a>
      </div>
      <div className="bg-slate-50/40 p-2 sm:p-4">
        <iframe
          title="Paymob Secure Payment Gateway"
          src={session.iframeUrl}
          className="h-[640px] w-full rounded-xl border border-gray-100 bg-white"
          allow="payment *"
        />
      </div>
    </div>
  );
}

export function EmptyCartSection() {
  return (
    <div className="mt-12 mx-auto max-w-md rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-xs">
      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <ShoppingBag size={38} className="stroke-[1.5]" />
      </div>
      <h2 className="text-xl font-bold text-slate-900">Your Cart is Empty</h2>
      <p className="mt-2 text-xs text-gray-500">
        No products found in checkout. Add items to your favorites or cart first to place an order.
      </p>
      <div className="mt-6 flex flex-col gap-3 justify-center sm:flex-row">
        <Link to="/shop" className="rounded-lg bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 transition">
          Browse Products
        </Link>
        <Link to="/favorites" className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition">
          View Favorites
        </Link>
      </div>
    </div>
  );
}
