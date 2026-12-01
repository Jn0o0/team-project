import { Trash2 } from "lucide-react";
import QuantitySelector from "./QuantitySelector";
import { formatPrice } from "./cartUtils";

export default function CartItem({ item, onQuantityChange, onRemove }) {
  const name = item.title || item.name;
  const quantity = item.quantity || 1;
  const lineTotal = (Number(item.price) || 0) * quantity;

  return (
    <li className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex gap-4">
        <div className="flex h-[106px] w-24 shrink-0 items-center justify-center rounded-[10px] bg-[#F5F7FA] p-2">
          <img
            src={item.image || item.thumbnail}
            alt={name}
            className="h-[90px] w-20 object-contain"
            loading="lazy"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-2 leading-normal">
          <p className="text-[10px] font-medium uppercase text-gray-500">
            {item.brand || "TECH"}
          </p>
          <h3 className="text-base font-semibold text-gray-900">{name}</h3>
          <p className="text-xs text-gray-500">
            {item.specs || "Standard"} · Qty {quantity}
          </p>
          <p className="text-lg font-bold text-gray-900">
            {formatPrice(lineTotal)}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <QuantitySelector
          name={name}
          quantity={quantity}
          onChange={(delta) => onQuantityChange(item.id, delta)}
        />
        <button
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${name} from cart`}
          className="flex cursor-pointer items-center gap-2 rounded-lg p-2 text-xs font-medium text-gray-500 transition hover:text-gray-900"
        >
          <Trash2 size={24} strokeWidth={1.5} />
          <span>Remove</span>
        </button>
      </div>
    </li>
  );
}
