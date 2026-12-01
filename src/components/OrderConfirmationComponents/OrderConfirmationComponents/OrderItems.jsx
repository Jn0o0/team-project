import { formatPrice } from "./orderUtils";

export default function OrderItems({ items }) {
  return (
    <>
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
                <h3 className="text-sm font-semibold text-gray-900">{name}</h3>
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
    </>
  );
}
