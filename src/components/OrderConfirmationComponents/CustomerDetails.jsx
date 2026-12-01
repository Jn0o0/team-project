import DetailBlock from "./DetailBlock";

export default function CustomerDetails({ order }) {
  const customer = order.customer || {};
  const address = order.shippingAddress || {};

  const addressLine1 = [address.address, address.apt].filter(Boolean).join(", ");
  const addressLine2 = [
    address.city,
    [address.state, address.postalCode].filter(Boolean).join(" "),
  ]
    .filter(Boolean)
    .join(", ");

  const paymentLines = order.paymobOrderId
    ? [
        order.paymentMethod,
        order.paymobTransactionId
          ? `Paymob Tx #${order.paymobTransactionId}`
          : `Paymob Order #${order.paymobOrderId}`,
      ]
    : [order.paymentMethod, "Simulated · No real charge"];

  return (
    <aside className="flex flex-col gap-6 rounded-2xl bg-[#F5F7FA] p-6">
      <DetailBlock
        title="Shipping to"
        lines={[customer.name, addressLine1, addressLine2, address.country]}
      />
      <DetailBlock title="Contact" lines={[customer.email, customer.phone]} />
      <DetailBlock title="Payment" lines={paymentLines} />
    </aside>
  );
}
