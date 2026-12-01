import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "./cartUtils";

export default function QuantitySelector({ name, quantity, onChange }) {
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
