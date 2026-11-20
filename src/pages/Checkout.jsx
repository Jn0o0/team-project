import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Lock, Package, CreditCard, CheckCircle2, ShoppingBag, AlertCircle } from "lucide-react";
import {
  getLocalCart,
  submitCheckoutOrder,
} from "../services/shopService";

function formatPrice(val) {
  if (typeof val !== "number" || isNaN(val)) return "$0.00";
  return val.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Form inputs initialized to empty strings
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    apt: "",
    city: "",
    postalCode: "",
    state: "",
    country: "",
    paymentMethod: "card",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    nameOnCard: "",
    billingSameAsShipping: true,
  });

  // Sync cart from local storage
  useEffect(() => {
    setCart(getLocalCart());

    const handleUpdate = () => {
      setCart(getLocalCart());
    };

    window.addEventListener("voltra_update", handleUpdate);
    return () => window.removeEventListener("voltra_update", handleUpdate);
  }, []);

  function handleFieldChange(field, val) {
    setErrorMessage("");
    setFormData((prev) => ({ ...prev, [field]: val }));
  }

  // Financial calculations
  const subtotal = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (item.quantity || 1),
    0
  );
  const totalItemsCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const shippingCost = 0;
  const taxRate = 0.08;
  const estimatedTax = subtotal * taxRate;
  const total = subtotal + shippingCost + estimatedTax;

  // Submit order handler
  async function handlePlaceOrder(e) {
    if (e) e.preventDefault();
    setErrorMessage("");

    if (cart.length === 0) {
      setErrorMessage("Your cart is empty. Please add items before placing an order.");
      return;
    }

    const requiredFields = [
      { key: "email", label: "Email address" },
      { key: "firstName", label: "First name" },
      { key: "lastName", label: "Last name" },
      { key: "phone", label: "Phone number" },
      { key: "address", label: "Street address" },
      { key: "city", label: "City" },
      { key: "postalCode", label: "Postal code" },
      { key: "state", label: "State / Region" },
      { key: "country", label: "Country" },
    ];

    if (formData.paymentMethod === "card") {
      requiredFields.push(
        { key: "cardNumber", label: "Card number" },
        { key: "cardExpiry", label: "Expiry date" },
        { key: "cardCvc", label: "Security code" },
        { key: "nameOnCard", label: "Name on card" }
      );
    }

    const missing = requiredFields.filter((f) => !formData[f.key] || !formData[f.key].trim());
    if (missing.length > 0) {
      setErrorMessage(`Please fill in all required fields: ${missing.map((m) => m.label).join(", ")}.`);
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitCheckoutOrder({
        customer: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
        },
        shippingAddress: {
          address: formData.address,
          apt: formData.apt,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country,
        },
        paymentMethod: formData.paymentMethod === "card" ? "Credit / Debit Card" : "PayPal",
        items: [...cart],
        pricing: {
          subtotal,
          tax: estimatedTax,
          total,
        },
      });

      setOrderConfirmed({
        orderId: result.orderId,
        estimatedDelivery: result.estimatedDelivery,
        customer: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
        },
        shippingAddress: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
        },
        total: total,
      });

      setCart([]);
    } catch (err) {
      setErrorMessage("An error occurred while processing your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-white pb-24">
      <div className="mx-auto max-w-7xl px-6 pt-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-600">Checkout</span>
        </nav>

        {/* Header & steps */}
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Make it yours
        </h1>

        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-blue-600">
          <span>1 Your details</span>
          <span className="text-gray-300">—</span>
          <span>2 Payment</span>
          <span className="text-gray-300">—</span>
          <span>3 Review</span>
        </div>

        {/* Security badge */}
        <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-blue-100/80 bg-blue-50/70 p-3.5 text-xs text-blue-600">
          <Lock size={15} className="shrink-0" />
          <span>Secure 256-bit SSL encrypted checkout. Your personal data is protected.</span>
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-red-700">
            <AlertCircle size={16} className="shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Content */}
        {orderConfirmed ? (
          // Order confirmed
          <div className="mt-12 mx-auto max-w-xl rounded-3xl border border-gray-100 bg-white p-10 text-center shadow-[0_2px_16px_rgba(0,0,0,0.02)]">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ring-8 ring-emerald-50">
              <CheckCircle2 size={44} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Thank You! Order Confirmed!
            </h2>
            <p className="mt-2 text-xs text-gray-500">
              Your order number is{" "}
              <strong className="text-slate-900">{orderConfirmed.orderId}</strong>
            </p>

            <div className="mt-6 rounded-2xl border border-gray-100 bg-slate-50/80 p-5 text-left text-xs text-gray-600 space-y-2">
              <div className="flex justify-between border-b border-gray-200 pb-2 font-semibold text-slate-900">
                <span>Total Paid:</span>
                <span className="text-blue-600 font-bold text-sm">
                  {formatPrice(orderConfirmed.total)}
                </span>
              </div>
              <p>
                <strong>Recipient:</strong> {orderConfirmed.customer.name} ({orderConfirmed.customer.email})
              </p>
              <p>
                <strong>Delivery Address:</strong> {orderConfirmed.shippingAddress.address},{" "}
                {orderConfirmed.shippingAddress.city}, {orderConfirmed.shippingAddress.state}
              </p>
              <p>
                <strong>Estimated Arrival:</strong> {orderConfirmed.estimatedDelivery}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center">
              <Link
                to="/"
                className="rounded-lg bg-blue-600 px-6 py-3 text-xs font-semibold text-white hover:bg-blue-700 transition"
              >
                Continue Shopping
              </Link>
              <Link
                to="/favorites"
                className="rounded-lg border border-gray-200 bg-white px-5 py-3 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                View Favorites
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          // Empty cart
          <div className="mt-12 mx-auto max-w-md rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-xs">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <ShoppingBag size={38} className="stroke-[1.5]" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Your Cart is Empty</h2>
            <p className="mt-2 text-xs text-gray-500">
              No products found in checkout. Add items to your favorites or cart first to place an order.
            </p>
            <div className="mt-6 flex flex-col gap-3 justify-center sm:flex-row">
              <Link
                to="/"
                className="rounded-lg bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 transition"
              >
                Browse Products
              </Link>
              <Link
                to="/favorites"
                className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                View Favorites
              </Link>
            </div>
          </div>
        ) : (
          // Checkout layout
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            {/* Form */}
            <form onSubmit={handlePlaceOrder} className="lg:col-span-7">
              {/* 01 Contact details */}
              <section>
                <h2 className="text-base font-bold text-slate-900">
                  01 Contact details
                </h2>

                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Email address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      placeholder="name@example.com"
                      required
                      className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        First name *
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => handleFieldChange("firstName", e.target.value)}
                        placeholder="First name"
                        required
                        className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Last name *
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => handleFieldChange("lastName", e.target.value)}
                        placeholder="Last name"
                        required
                        className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Phone number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange("phone", e.target.value)}
                      placeholder="Phone number"
                      required
                      className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                    />
                  </div>
                </div>
              </section>

              {/* 02 Shipping address */}
              <section className="mt-8">
                <h2 className="text-base font-bold text-slate-900">
                  02 Shipping address
                </h2>

                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Street address *
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleFieldChange("address", e.target.value)}
                      placeholder="Street address or P.O. Box"
                      required
                      className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Apartment, suite, etc. (optional)
                    </label>
                    <input
                      type="text"
                      value={formData.apt}
                      onChange={(e) => handleFieldChange("apt", e.target.value)}
                      placeholder="Apartment, suite, unit (optional)"
                      className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        City *
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => handleFieldChange("city", e.target.value)}
                        placeholder="City"
                        required
                        className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Postal code *
                      </label>
                      <input
                        type="text"
                        value={formData.postalCode}
                        onChange={(e) => handleFieldChange("postalCode", e.target.value)}
                        placeholder="Postal code"
                        required
                        className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        State / Region *
                      </label>
                      <input
                        type="text"
                        value={formData.state}
                        onChange={(e) => handleFieldChange("state", e.target.value)}
                        placeholder="State / Region"
                        required
                        className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Country *
                      </label>
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) => handleFieldChange("country", e.target.value)}
                        placeholder="Country"
                        required
                        className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-blue-100/80 bg-blue-50/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-blue-900">
                      <Package size={15} className="text-blue-600 shrink-0" />
                      <span>Standard shipping · Free</span>
                    </div>
                    <p className="mt-1 text-[11px] text-gray-500">
                      Estimated delivery: Nov 28–Dec 1 · Free shipping
                    </p>
                  </div>
                </div>
              </section>

              {/* 03 Payment method */}
              <section className="mt-8">
                <h2 className="text-base font-bold text-slate-900">
                  03 Payment method
                </h2>

                <div className="mt-4 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleFieldChange("paymentMethod", "card")}
                      className={`flex h-11 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                        formData.paymentMethod === "card"
                          ? "bg-blue-50 text-blue-600 border border-blue-200/80"
                          : "bg-blue-50/40 text-blue-600/70 hover:bg-blue-50"
                      }`}
                    >
                      <CreditCard size={15} />
                      <span>Credit / debit card</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleFieldChange("paymentMethod", "paypal")}
                      className={`flex h-11 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                        formData.paymentMethod === "paypal"
                          ? "bg-blue-50 text-blue-600 border border-blue-200/80"
                          : "bg-blue-50/40 text-blue-600/70 hover:bg-blue-50"
                      }`}
                    >
                      <span className="h-3.5 w-3.5 rounded-full border border-blue-400 inline-block"></span>
                      <span>PayPal</span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Card number *
                    </label>
                    <input
                      type="text"
                      value={formData.cardNumber}
                      onChange={(e) => handleFieldChange("cardNumber", e.target.value)}
                      placeholder="16-digit card number"
                      required
                      className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Expiry date *
                      </label>
                      <input
                        type="text"
                        value={formData.cardExpiry}
                        onChange={(e) => handleFieldChange("cardExpiry", e.target.value)}
                        placeholder="MM / YY"
                        required
                        className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Security code *
                      </label>
                      <input
                        type="text"
                        value={formData.cardCvc}
                        onChange={(e) => handleFieldChange("cardCvc", e.target.value)}
                        placeholder="CVC"
                        required
                        className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Name on card *
                    </label>
                    <input
                      type="text"
                      value={formData.nameOnCard}
                      onChange={(e) => handleFieldChange("nameOnCard", e.target.value)}
                      placeholder="Name as printed on card"
                      required
                      className="mt-1.5 h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition focus:border-blue-600 placeholder:text-gray-400"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={formData.billingSameAsShipping}
                      onChange={(e) =>
                        handleFieldChange("billingSameAsShipping", e.target.checked)
                      }
                      className="accent-blue-600 rounded"
                    />
                    <span>Billing address is the same as shipping</span>
                  </label>

                  <p className="text-[11px] text-gray-400 pt-1">
                    * All fields marked with an asterisk are required.
                  </p>
                </div>
              </section>
            </form>

            {/* Order summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-28 rounded-2xl border border-gray-100 bg-slate-50/80 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Order summary
                </h3>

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
                        <h4 className="truncate text-xs font-semibold text-slate-900" title={item.title || item.name}>
                          {item.title || item.name}
                        </h4>
                        <p className="mt-0.5 text-[11px] text-gray-400">
                          {item.specs || "Standard"} · Qty {item.quantity || 1}
                        </p>
                        <p className="mt-1 text-xs font-bold text-slate-900">
                          {formatPrice((Number(item.price) || 0) * (item.quantity || 1))}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-2.5 border-t border-gray-200/80 pt-4 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal · {totalItemsCount} items</span>
                    <span className="font-semibold text-slate-900">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-slate-900">Free</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Estimated tax (8%)</span>
                    <span className="font-semibold text-slate-900">
                      {formatPrice(estimatedTax)}
                    </span>
                  </div>

                  <div className="flex justify-between border-t border-gray-200/80 pt-3 text-base font-bold text-slate-900">
                    <span>Total</span>
                    <span className="text-xl font-extrabold text-slate-900">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting || cart.length === 0}
                  className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting
                    ? "Processing..."
                    : `Place order · ${formatPrice(total)}`}
                </button>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-gray-400">
                  <Lock size={12} />
                  <span>Secure checkout · USD</span>
                </p>

                <p className="mt-3 text-center text-[11px] leading-relaxed text-gray-400">
                  By placing this order, you agree to our terms and privacy policy.
                </p>

                <Link
                  to="/favorites"
                  className="mt-3 block w-full rounded-lg bg-blue-50/80 py-2.5 text-center text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                >
                  ← Back to favorites
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
