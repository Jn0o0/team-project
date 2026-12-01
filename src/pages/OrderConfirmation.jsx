import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Check } from "lucide-react";
import Button from "../components/Button";

// Same key shopService.submitCheckoutOrder saves orders under (newest first).
const ORDERS_KEY = "voltra_orders_v4";
const TAX_RATE = 0.08;

function readOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function formatPrice(val) {
  if (typeof val !== "number" || isNaN(val)) return "$0.00";
  return val.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

// Illustrative window (order date + 6 to 9 days), same as the Checkout copy.
function getDeliveryWindow(base) {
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

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between text-sm leading-normal">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  );
}

function DetailBlock({ title, lines }) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-sm font-semibold leading-normal text-gray-900">
        {title}
      </h3>
      <div className="text-sm leading-normal text-gray-500">
        {lines.filter(Boolean).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}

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

  if (!order) {
    return (
      <main className="min-h-[560px] bg-white pb-20">
        <div className="mx-auto max-w-[1000px] px-6 pt-16 text-center">
          <h1 className="text-[32px] font-bold leading-[1.15] tracking-tight text-gray-900 md:text-5xl">
            We couldn't find that order.
          </h1>
          <p className="mt-5 text-base leading-normal text-gray-500">
            It may have been placed on another device, or your order history
            was cleared.
          </p>
          <Button to_page="/shop" className="mt-8">
            Continue shopping
          </Button>
        </div>
      </main>
    );
  }

  const items = order.items || [];
  const customer = order.customer || {};
  const address = order.shippingAddress || {};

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

  const steps = [
    {
      label: "Confirmed",
      note: placedOn.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      done: true,
    },
    { label: "Preparing", note: "Next step" },
    { label: "On its way", note: "Tracking to follow" },
  ];

  const addressLine1 = [address.address, address.apt].filter(Boolean).join(", ");
  const addressLine2 = [
    address.city,
    [address.state, address.postalCode].filter(Boolean).join(" "),
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <main className="bg-white pb-20">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-8 px-6 pt-10 lg:pt-16">
        {/* Success */}
        <section className="flex flex-col items-center gap-5 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#DCFCE7] text-green-700">
            <Check size={24} strokeWidth={1.75} />
          </div>
          <h1 className="text-[32px] font-bold leading-[1.15] tracking-tight text-gray-900 md:text-5xl">
            You’re all set, {firstName}.
          </h1>
          <p className="text-base leading-normal text-gray-500">
            Your next upgrade is on its way.
            {customer.email && (
              <> We’ve sent your confirmation to {customer.email}.</>
            )}
          </p>
          <p className="text-[13px] font-semibold uppercase leading-normal text-[#2563EB]">
            Order #{order.orderId}
          </p>
          {/* <p className="text-xs leading-normal text-gray-500">
            Demo order · Simulated payment · No charge made
          </p> */}
        </section>

        {/* Estimated delivery */}
        <section className="flex flex-col gap-4 rounded-2xl bg-[#EFF6FF] p-6 leading-normal">
          <p className="text-sm font-medium text-[#2563EB]">
            Estimated delivery
          </p>
          <p className="text-[22px] font-semibold text-gray-900 md:text-[28px]">
            {getDeliveryWindow(placedOn)}
          </p>
          <p className="text-[13px] text-gray-500">
            Illustrative delivery estimate. A shipping update follows when your
            order leaves us.
          </p>
          <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
            {steps.map((step) => (
              <li key={step.label} className="flex flex-col gap-1">
                <p
                  className={`text-[13px] font-semibold ${
                    step.done ? "text-[#2563EB]" : "text-gray-500"
                  }`}
                >
                  {step.done ? "●" : "○"} {step.label}
                </p>
                <p className="text-xs text-gray-500">{step.note}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Order + customer details */}
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <section className="flex flex-col gap-6">
            <h2 className="text-[22px] font-semibold leading-normal text-gray-900">
              Your order
            </h2>

            <ul className="flex flex-col gap-6">
              {items.map((item) => {
                const name = item.title || item.name;
                const quantity = item.quantity || 1;
                return (
                  <li key={item.id} className="flex gap-4">
                    <div className="flex h-[70px] w-16 shrink-0 items-center justify-center rounded-[10px] bg-[#F5F7FA] p-2">
                      <img
                        src={item.image || item.thumbnail}
                        alt={name}
                        className="h-[54px] w-12 object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex min-w-0 flex-col gap-2 leading-normal">
                      <p className="text-[10px] font-medium uppercase text-gray-500">
                        {item.brand || "TECH"}
                      </p>
                      <h3 className="text-sm font-semibold text-gray-900">
                        {name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {item.specs || "Standard"} · Qty {quantity}
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        {formatPrice((Number(item.price) || 0) * quantity)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
            <SummaryRow label="Shipping" value="Free" />
            <SummaryRow label="Tax" value={formatPrice(tax)} />

            <div className="flex items-start justify-between text-gray-900">
              <span className="text-lg font-semibold leading-normal">
                {order.paymobOrderId ? "Total paid" : "Total paid (simulated)"}
              </span>
              <span className="text-[22px] font-bold leading-normal">
                {formatPrice(total)}
              </span>
            </div>
          </section>

          <aside className="flex flex-col gap-6 rounded-2xl bg-[#F5F7FA] p-6">
            <DetailBlock
              title="Shipping to"
              lines={[
                customer.name,
                addressLine1,
                addressLine2,
                address.country,
              ]}
            />
            <DetailBlock
              title="Contact"
              lines={[customer.email, customer.phone]}
            />
            <DetailBlock
              title="Payment"
              lines={
                order.paymobOrderId
                  ? [
                      order.paymentMethod,
                      order.paymobTransactionId
                        ? `Paymob Tx #${order.paymobTransactionId}`
                        : `Paymob Order #${order.paymobOrderId}`,
                    ]
                  : [order.paymentMethod, "Simulated · No real charge"]
              }
            />
          </aside>
        </div>

        <Button to_page="/shop" arrow className="w-full">
          Continue shopping
        </Button>

        <section className="flex flex-col items-center gap-3">
          <p className="text-sm font-medium leading-normal text-gray-900">
            Questions about your order?
          </p>
          <Button to_page="/contact" variant="light" className="w-full md:w-[200px]">
            Contact support
          </Button>
        </section>
      </div>
    </main>
  );
}
