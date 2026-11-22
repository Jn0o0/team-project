import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  Headphones,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { getLocalCart, saveLocalCart } from "../services/shopService";
import Button from "../components/Button";

// Same pricing rules as the Checkout page, so both totals always match.
const SHIPPING_COST = 0;
const TAX_RATE = 0.08;
const MAX_QUANTITY = 10;

function formatPrice(val) {
  if (typeof val !== "number" || isNaN(val)) return "$0.00";
  return val.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function Toast({ message, tone, onDismiss }) {
  const border = tone === "success" ? "border-green-200" : "border-blue-200";
  const icon = tone === "success" ? "text-green-700" : "text-blue-600";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-[70] flex w-[420px] max-w-[calc(100vw-3rem)] items-center gap-3 rounded-xl border bg-white p-5 shadow-[0_8px_12px_rgba(18,26,41,0.1)] ${border}`}
    >
      <Check size={24} strokeWidth={1.75} className={`shrink-0 ${icon}`} />
      <p className="min-w-0 flex-1 text-sm font-medium leading-normal text-gray-900">
        {message}
      </p>
      <button
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="shrink-0 cursor-pointer text-gray-500 transition hover:text-gray-900"
      >
        <X size={24} strokeWidth={1.75} />
      </button>
    </div>
  );
}

function RemoveDialog({ onKeep, onConfirm }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onKeep();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onKeep]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 px-4"
      onClick={onKeep}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="remove-dialog-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[520px] rounded-[20px] border border-gray-200 bg-white p-8"
      >
        <h2
          id="remove-dialog-title"
          className="text-2xl font-semibold leading-normal text-gray-900"
        >
          Remove this item?
        </h2>
        <p className="mt-6 text-sm leading-normal text-gray-500">
          You can always find it again in our collection.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            autoFocus
            onClick={onKeep}
            className="flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[10px] bg-[#EFF6FF] px-3 text-sm font-semibold text-[#2563EB] transition-colors hover:bg-blue-100"
          >
            Keep item
          </button>
          <button
            onClick={onConfirm}
            className="flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[10px] bg-[#2563EB] px-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Remove item
          </button>
        </div>
      </div>
    </div>
  );
}

function QuantitySelector({ name, quantity, onChange }) {
  return (
    <div className="inline-flex items-center gap-[22px] rounded-lg border border-gray-200 bg-white p-2.5">
      <button
        onClick={() => onChange(-1)}
        disabled={quantity <= 1}
        aria-label={`Decrease quantity of ${name}`}
        className="cursor-pointer text-gray-900 transition hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:text-gray-900"
      >
        <Minus size={24} strokeWidth={1.5} />
      </button>
      <span
        className="min-w-4 text-center text-sm font-medium text-gray-900"
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        onClick={() => onChange(1)}
        disabled={quantity >= MAX_QUANTITY}
        aria-label={`Increase quantity of ${name}`}
        className="cursor-pointer text-gray-900 transition hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:text-gray-900"
      >
        <Plus size={24} strokeWidth={1.5} />
      </button>
    </div>
  );
}

function CartItem({ item, onQuantityChange, onRemove }) {
  const name = item.title || item.name;
  const quantity = item.quantity || 1;
  const lineTotal = (Number(item.price) || 0) * quantity;

  return (
    <li className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex gap-4">
        <div className="flex h-[106px] w-24 shrink-0 items-center justify-center rounded-[10px] bg-[#F5F7FA] p-2">
          <img
            src={item.image || item.thumbnail}
            alt={name}
            className="h-[90px] w-20 object-contain"
            loading="lazy"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-2 leading-normal">
          <p className="text-[10px] font-medium uppercase text-gray-500">
            {item.brand || "TECH"}
          </p>
          <h3 className="text-base font-semibold text-gray-900">{name}</h3>
          <p className="text-xs text-gray-500">
            {item.specs || "Standard"} · Qty {quantity}
          </p>
          <p className="text-lg font-bold text-gray-900">
            {formatPrice(lineTotal)}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <QuantitySelector
          name={name}
          quantity={quantity}
          onChange={(delta) => onQuantityChange(item.id, delta)}
        />
        <button
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${name} from cart`}
          className="flex cursor-pointer items-center gap-2 rounded-lg p-2 text-xs font-medium text-gray-500 transition hover:text-gray-900"
        >
          <Trash2 size={24} strokeWidth={1.5} />
          <span>Remove</span>
        </button>
      </div>
    </li>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between text-sm leading-normal">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  );
}

const reassurances = [
  { icon: ShieldCheck, label: "Authentic products" },
  { icon: Truck, label: "Free shipping over $100" },
  { icon: Headphones, label: "Friendly expert support" },
];

export default function Cart() {
  const [cart, setCart] = useState(() => getLocalCart());
  const [pendingRemoveId, setPendingRemoveId] = useState(null);
  const [toast, setToast] = useState(null);
  const [promo, setPromo] = useState("");
  const [promoMessage, setPromoMessage] = useState("");
  const toastTimer = useRef(null);

  // Keep in sync with the rest of the app (navbar, favorites, checkout).
  useEffect(() => {
    const handleUpdate = () => setCart(getLocalCart());
    window.addEventListener("voltra_update", handleUpdate);
    return () => window.removeEventListener("voltra_update", handleUpdate);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function showToast(message, tone = "info") {
    clearTimeout(toastTimer.current);
    setToast({ message, tone });
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  }

  function handleQuantityChange(id, delta) {
    const current = cart.find((item) => item.id === id);
    if (!current) return;

    const quantity = current.quantity || 1;
    const next = Math.min(MAX_QUANTITY, Math.max(1, quantity + delta));
    if (next === quantity) return;

    saveLocalCart(
      cart.map((item) => (item.id === id ? { ...item, quantity: next } : item)),
    );
    showToast("Item quantity updated.");
  }

  const closeDialog = useCallback(() => setPendingRemoveId(null), []);

  function handleConfirmRemove() {
    saveLocalCart(cart.filter((item) => item.id !== pendingRemoveId));
    setPendingRemoveId(null);
    showToast("Product removed from cart.");
  }

  function handlePromoSubmit(e) {
    e.preventDefault();
    setPromoMessage(
      promo.trim() ? "That promo code isn't valid." : "Enter a promo code first.",
    );
  }

  const itemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (item.quantity || 1),
    0,
  );
  const estimatedTax = subtotal * TAX_RATE;
  const total = subtotal + SHIPPING_COST + estimatedTax;
  const itemsLabel = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;

  if (cart.length === 0) {
    return (
      <main className="min-h-[560px] bg-white pb-20">
        <div className="mx-auto max-w-7xl px-6 pt-12 lg:pt-16">
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl">
            Your shopping cart
          </h1>

          <div className="mt-8 rounded-3xl border border-gray-200 bg-white p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F7FA] text-[#2563EB]">
              <ShoppingCart size={24} strokeWidth={1.75} />
            </div>
            <h2 className="mt-6 text-2xl font-semibold leading-normal text-gray-900">
              Your cart is waiting.
            </h2>
            <p className="mt-6 text-sm leading-normal text-gray-500">
              Find something you'll love and make your next upgrade a good one.
            </p>
            <Button to_page="/shop" className="mt-6 w-full">
              Explore products
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white pb-20">
      <div className="mx-auto max-w-7xl px-6 pt-10 lg:pt-16">
        <nav className="flex items-center gap-2 text-xs text-gray-500">
          <Link to="/" className="transition hover:text-blue-600">
            Home
          </Link>
          <span>/</span>
          <span>Your cart</span>
        </nav>

        <h1 className="mt-8 text-4xl font-bold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl">
          Your next upgrade is here<span className="lg:hidden">.</span>
        </h1>
        <p className="mt-8 text-base text-gray-500">
          Shopping cart · {itemsLabel}
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_392px] lg:items-start lg:gap-16">
          <div className="flex flex-col gap-5">
            <ul className="flex flex-col gap-5">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onQuantityChange={handleQuantityChange}
                  onRemove={setPendingRemoveId}
                />
              ))}
            </ul>

            <form
              onSubmit={handlePromoSubmit}
              className="flex flex-col gap-3 sm:flex-row sm:items-start"
            >
              <label className="flex flex-1 flex-col gap-2 text-sm font-medium leading-normal text-gray-900">
                Have a promo code?
                <input
                  type="text"
                  value={promo}
                  onChange={(e) => {
                    setPromo(e.target.value);
                    setPromoMessage("");
                  }}
                  placeholder="Enter code"
                  className="w-full rounded-[10px] border border-gray-200 bg-white p-3.5 text-sm font-normal text-gray-900 outline-none transition placeholder:text-gray-500 focus:border-blue-600"
                />
                {promoMessage && (
                  <span role="status" className="text-xs font-normal text-gray-500">
                    {promoMessage}
                  </span>
                )}
              </label>
              <button
                type="submit"
                className="h-12 w-full cursor-pointer rounded-[10px] bg-[#EFF6FF] px-5 text-sm font-semibold text-[#2563EB] transition-colors hover:bg-blue-100 sm:w-[120px] sm:shrink-0"
              >
                Apply
              </button>
            </form>

            <Button
              to_page="/shop"
              variant="light"
              className="w-full self-start sm:w-[220px]"
            >
              ← Continue shopping
            </Button>
          </div>

          <aside className="flex flex-col gap-6 rounded-2xl bg-[#F5F7FA] p-6">
            <h2 className="text-[22px] font-semibold leading-normal text-gray-900">
              Order summary
            </h2>

            <SummaryRow
              label={`Subtotal · ${itemsLabel}`}
              value={formatPrice(subtotal)}
            />
            <SummaryRow
              label="Shipping"
              value={SHIPPING_COST === 0 ? "Free" : formatPrice(SHIPPING_COST)}
            />
            <SummaryRow
              label={`Estimated tax (${TAX_RATE * 100}%)`}
              value={formatPrice(estimatedTax)}
            />

            <div className="h-px bg-gray-200" />

            <div className="flex items-start justify-between text-gray-900">
              <span className="text-lg font-semibold leading-normal">Total</span>
              <span className="text-[22px] font-bold leading-normal">
                {formatPrice(total)}
              </span>
            </div>

            <Button to_page="/checkout" className="w-full">
              Proceed to checkout
            </Button>

            <div className="flex items-center gap-2 text-xs leading-normal text-gray-500">
              <Lock size={24} strokeWidth={1.5} className="shrink-0" />
              <span>Secure checkout · USD</span>
            </div>
          </aside>
        </div>

        <ul className="mt-8 grid gap-4 rounded-2xl bg-[#EFF6FF] p-6 md:grid-cols-3 md:gap-6">
          {reassurances.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 text-[13px] font-medium leading-normal text-gray-900"
            >
              <Icon size={24} strokeWidth={1.5} className="shrink-0 text-[#2563EB]" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>

      {pendingRemoveId !== null && (
        <RemoveDialog onKeep={closeDialog} onConfirm={handleConfirmRemove} />
      )}

      {toast && (
        <Toast
          message={toast.message}
          tone={toast.tone}
          onDismiss={() => setToast(null)}
        />
      )}
    </main>
  );
}
