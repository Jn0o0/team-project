import { Lock } from "lucide-react";
import Button from "../Button";
import SummaryRow from "./SummaryRow";
import { SHIPPING_COST, TAX_RATE, formatPrice } from "./cartUtils";

export default function OrderSummary({ itemsLabel, subtotal, estimatedTax, total }) {
  return (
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
  );
}
