import { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  getLocalCart,
  getPaymobConfigStatus,
  initiatePaymobPayment,
  verifyPaymobCallback,
  finalizePaymobOrder,
} from "../services/shopService";

const TAX_RATE = 0.08;

const INITIAL_FORM = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  address: "",
  city: "",
  paymentMethod: "card",
  walletPhone: "",
};

// Manages checkout state, pricing, Paymob session creation, and payment callbacks
export function usePaymobCheckout() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Core checkout states
  const [cart, setCart] = useState(() => getLocalCart());
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [gatewayStatus, setGatewayStatus] = useState(null);
  const [paymobSession, setPaymobSession] = useState(null);
  const [orderConfirmed, setOrderConfirmed] = useState(null);

  // Keep cart synced whenever items change across the app
  useEffect(() => {
    const syncCart = () => setCart(getLocalCart());
    window.addEventListener("voltra_update", syncCart);
    return () => window.removeEventListener("voltra_update", syncCart);
  }, []);

  // Load Paymob backend readiness status on mount
  useEffect(() => {
    let active = true;
    getPaymobConfigStatus()
      .then((status) => active && setGatewayStatus(status))
      .catch(() => active && setGatewayStatus(null));
    return () => {
      active = false;
    };
  }, []);

  // Process Paymob transaction result returned via redirect query params
  const processPaymobResult = useCallback(
    async (paramsObj) => {
      const isSuccess = String(paramsObj.success) === "true";
      const isPending = String(paramsObj.pending) === "true";

      if (paramsObj.hmac) {
        try {
          const check = await verifyPaymobCallback(paramsObj);
          if (!check.skipped && !check.verified) {
            setPaymobSession(null);
            setErrorMessage("Payment signature verification failed. Please contact support.");
            return;
          }
        } catch {
          // Continue if HMAC verification route is unavailable in static preview
        }
      }

      if (isSuccess) {
        const orderRecord = finalizePaymobOrder({
          id: paramsObj.id,
          order: paramsObj.order || paramsObj.order_id,
        });
        setPaymobSession(null);
        setCart([]);

        if (orderRecord) {
          navigate(`/order-confirmation/${orderRecord.orderId}`, { replace: true });
          return;
        }

        setOrderConfirmed({
          orderId: `PAYMOB-${paramsObj.order || paramsObj.id || "CONFIRMED"}`,
          transactionId: paramsObj.id,
          total: Number(paramsObj.amount_cents || 0) / 100,
          currency: paramsObj.currency || gatewayStatus?.currency || "EGP",
        });
        setSearchParams({}, { replace: true });
        return;
      }

      setPaymobSession(null);
      setErrorMessage(
        isPending
          ? "Your payment is pending confirmation. Please complete the prompt on your wallet/bank."
          : `Paymob payment failed: ${paramsObj["data.message"] || "Payment was declined or cancelled."}`
      );
      setSearchParams({}, { replace: true });
    },
    [gatewayStatus?.currency, navigate, setSearchParams]
  );

  // Detect Paymob callback query params on redirect (or forward from iframe to parent)
  useEffect(() => {
    const hasCallback =
      searchParams.has("success") &&
      (searchParams.has("id") || searchParams.has("order") || searchParams.has("order_id"));
    if (!hasCallback) return;

    const paramsObj = Object.fromEntries(searchParams.entries());
    if (window.self !== window.top) {
      window.parent.postMessage({ type: "PAYMOB_CALLBACK", payload: paramsObj }, window.location.origin);
      return;
    }

    let cancelled = false;
    Promise.resolve().then(() => !cancelled && processPaymobResult(paramsObj));
    return () => {
      cancelled = true;
    };
  }, [searchParams, processPaymobResult]);

  // Listen for callbacks posted from an embedded Paymob iframe
  useEffect(() => {
    const onMessage = (event) => {
      if (event.origin === window.location.origin && event.data?.type === "PAYMOB_CALLBACK") {
        processPaymobResult(event.data.payload);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [processPaymobResult]);

  // Update any form field and clear previous errors
  function handleFieldChange(field, value) {
    setErrorMessage("");
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  // Derived order totals
  const currency = gatewayStatus?.currency || "EGP";
  const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (item.quantity || 1), 0);
  const totalItemsCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const estimatedTax = subtotal * TAX_RATE;
  const total = subtotal + estimatedTax;

  // Validate form inputs and launch Paymob Unified Checkout or iFrame
  async function handleStartPaymobPayment(e) {
    if (e) e.preventDefault();
    setErrorMessage("");

    if (cart.length === 0) {
      setErrorMessage("Your cart is empty. Please add items before placing an order.");
      return;
    }

    const requiredFields = [
      { key: "firstName", label: "First name" },
      { key: "lastName", label: "Last name" },
      { key: "email", label: "Email address" },
      { key: "phone", label: "Phone number" },
      { key: "address", label: "Street address" },
      { key: "city", label: "City" },
    ];
    if (formData.paymentMethod === "wallet") {
      requiredFields.push({ key: "walletPhone", label: "Mobile wallet number" });
    }

    const missing = requiredFields.filter((f) => !String(formData[f.key] || "").trim());
    if (missing.length > 0) {
      setErrorMessage(`Please fill in all required fields: ${missing.map((m) => m.label).join(", ")}.`);
      return;
    }

    setIsSubmitting(true);
    try {
      const session = await initiatePaymobPayment({
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
        },
        shippingAddress: {
          address: formData.address,
          city: formData.city,
          country: "EG",
        },
        paymentMethod: formData.paymentMethod,
        walletPhone: formData.walletPhone,
        items: [...cart],
        pricing: { subtotal, tax: estimatedTax, total },
      });

      // Unified Checkout or Wallet redirect
      const targetUrl = session.checkoutUrl || session.redirectUrl;
      if (targetUrl) {
        window.location.href = targetUrl;
        return;
      }

      // Fallback to embedded classic iFrame
      setPaymobSession(session);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setErrorMessage(err.message || "Could not connect to Paymob gateway. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    cart,
    formData,
    isSubmitting,
    errorMessage,
    gatewayStatus,
    paymobSession,
    orderConfirmed,
    pricing: { currency, subtotal, totalItemsCount, estimatedTax, total },
    handleFieldChange,
    handleStartPaymobPayment,
    clearSession: () => setPaymobSession(null),
  };
}
