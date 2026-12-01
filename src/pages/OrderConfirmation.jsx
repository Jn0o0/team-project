import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const [orders] = useState(readOrders);
  const order = orderId
    ? orders.find((o) => o.orderId === orderId)
    : orders[0];

  // Arriving from a long checkout page: start at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
