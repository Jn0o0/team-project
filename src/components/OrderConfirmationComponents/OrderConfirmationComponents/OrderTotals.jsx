import SummaryRow from "./SummaryRow";
import { formatPrice } from "./orderUtils";

export default function OrderTotals({ subtotal, tax, total, isPaid }) {
  return (
    <>
      <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
      <SummaryRow label="Shipping" value="Free" />
      <SummaryRow label="Tax" value={formatPrice(tax)} />

      <div className="flex items-start justify-between text-gray-900">
        <span className="text-lg font-semibold leading-normal">
          {isPaid ? "Total paid" : "Total paid (simulated)"}
        </span>
        <span className="text-[22px] font-bold leading-normal">
          {formatPrice(total)}
        </span>
      </div>
    </>
  );
}
