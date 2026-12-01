import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getLocalCart, saveLocalCart } from "../services/shopService";
import Button from "../components/Button";
import CartItem from "../components/CartComponents/CartItem";
import EmptyCart from "../components/CartComponents/EmptyCart";
import OrderSummary from "../components/CartComponents/OrderSummary";
import PromoForm from "../components/CartComponents/PromoForm";
import Reassurances from "../components/CartComponents/Reassurances";
import RemoveDialog from "../components/CartComponents/RemoveDialog";
import Toast from "../components/CartComponents/Toast";
import {
  MAX_QUANTITY,
  SHIPPING_COST,
  TAX_RATE,
} from "../components/CartComponents/cartUtils";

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

  function handlePromoChange(value) {
    setPromo(value);
    setPromoMessage("");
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

  if (cart.length === 0) return <EmptyCart />;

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

            <PromoForm
              promo={promo}
              message={promoMessage}
              onChange={handlePromoChange}
              onSubmit={handlePromoSubmit}
            />

            <Button
              to_page="/shop"
              variant="light"
              className="w-full self-start sm:w-[220px]"
            >
              ← Continue shopping
            </Button>
          </div>

          <OrderSummary
            itemsLabel={itemsLabel}
            subtotal={subtotal}
            estimatedTax={estimatedTax}
            total={total}
          />
        </div>

        <Reassurances />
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
