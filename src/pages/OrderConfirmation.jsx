import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import CustomerDetails from "../components/OrderConfirmationComponents/CustomerDetails";
import DeliveryEstimate from "../components/OrderConfirmationComponents/DeliveryEstimate";
import OrderItems from "../components/OrderConfirmationComponents/OrderItems";
import OrderNotFound from "../components/OrderConfirmationComponents/OrderNotFound";
import OrderTotals from "../components/OrderConfirmationComponents/OrderTotals";
import SuccessHeader from "../components/OrderConfirmationComponents/SuccessHeader";
import SupportSection from "../components/OrderConfirmationComponents/SupportSection";
import {
  TAX_RATE,
  readOrders,
} from "../components/OrderConfirmationComponents/orderUtils";
import {
  finalizePaymobOrder,
  verifyPaymobCallback,
} from "../services/shopService";

export default function OrderConfirmation() {
  const { orderId: paramOrderId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const queryOrderId = searchParams.get("orderId");
  const requestedOrderId = paramOrderId || queryOrderId;
  const hasPaymobCallback = searchParams.has("success");

  const [orders, setOrders] = useState(readOrders);
  const [isFinalizing, setIsFinalizing] = useState(hasPaymobCallback);
  const [paymentError, setPaymentError] = useState("");

  // Scroll to top on entry.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Finalize Paymob callback if Paymob redirected directly to /order-confirmation.
  useEffect(() => {
    if (!hasPaymobCallback) return;

    let cancelled = false;
    const paramsObj = Object.fromEntries(searchParams.entries());

    Promise.resolve().then(async () => {
      if (cancelled) return;

      if (String(paramsObj.success) !== "true") {
        setPaymentError(
          String(paramsObj.pending) === "true"
            ? "Paymob is still waiting for payment confirmation. Check your wallet or bank prompt, then refresh this page."
            : `Paymob did not confirm this payment${paramsObj["data.message"] ? `: ${paramsObj["data.message"]}` : "."}`
        );
        setIsFinalizing(false);
        return;
      }

      if (paramsObj.hmac) {
        try {
          const check = await verifyPaymobCallback(paramsObj);
          if (!check.skipped && !check.verified) {
            setPaymentError("We could not verify Paymob's payment response. Please contact support before trying to pay again.");
            setIsFinalizing(false);
            return;
          }
        } catch {
          // Proceed if HMAC route is unavailable in static preview.
        }
      }

      const savedOrder = finalizePaymobOrder({
        id: paramsObj.id,
        order: paramsObj.order || paramsObj.order_id,
      });

      if (cancelled) return;
      setOrders(readOrders());
      setIsFinalizing(false);

      const targetId = savedOrder?.orderId || requestedOrderId;
      if (targetId) {
        navigate(`/order-confirmation/${targetId}`, { replace: true });
      } else {
        setPaymentError("Payment was reported as successful, but the order details could not be restored on this device. Please contact support with your Paymob transaction ID.");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [hasPaymobCallback, navigate, requestedOrderId, searchParams]);

  if (isFinalizing) {
    return (
      <main className="min-h-[560px] bg-white pb-20">
        <div className="mx-auto max-w-[1000px] px-6 pt-20 text-center text-sm text-gray-500">
          Confirming your Paymob payment...
        </div>
      </main>
    );
  }

  if (paymentError) {
    return (
      <main className="min-h-[560px] bg-white pb-20">
        <div className="mx-auto max-w-[700px] px-6 pt-20 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Payment status</h1>
          <p className="mt-4 text-sm leading-6 text-slate-600">{paymentError}</p>
          <a className="mt-8 inline-flex rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white" href="/checkout">
            Return to checkout
          </a>
        </div>
      </main>
    );
  }

  const order = requestedOrderId
    ? orders.find((o) => o.orderId === requestedOrderId)
    : orders[0];

  if (!order) return <OrderNotFound />;

  const items = order.items || [];
  const customer = order.customer || {};

  const subtotal =
    order.pricing?.subtotal ??
    items.reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (item.quantity || 1),
      0,
    );
  const tax = order.pricing?.tax ?? subtotal * TAX_RATE;
  const total = order.pricing?.total ?? subtotal + tax;

  const firstName = customer.name?.trim().split(/\s+/)[0] || "there";
  const createdAt = new Date(order.createdAt);
  const placedOn = isNaN(createdAt) ? new Date() : createdAt;

  return (
    <main className="bg-white pb-20">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-8 px-6 pt-10 lg:pt-16">
        <SuccessHeader
          firstName={firstName}
          email={customer.email}
          orderId={order.orderId}
        />

        <DeliveryEstimate placedOn={placedOn} />

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <section className="flex flex-col gap-6">
            <OrderItems items={items} />
            <OrderTotals
              subtotal={subtotal}
              tax={tax}
              total={total}
              isPaid={Boolean(order.paymobOrderId)}
            />
          </section>

          <CustomerDetails order={order} />
        </div>

        <SupportSection />
      </div>
    </main>
  );
}
