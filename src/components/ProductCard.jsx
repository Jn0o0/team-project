import { useState } from "react";
import { Heart } from "lucide-react";

function formatPrice(value) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function ProductCard({ product }) {
  const [isFav, setIsFav] = useState(false);

  const discount =
    ((product.oldPrice - product.price) / product.oldPrice) * 100;

  return (
    <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-4">
      
      <div className="relative flex h-56 items-center justify-center rounded-xl bg-slate-50">
        <span className="absolute left-3 top-3 text-xs font-semibold text-blue-600">
          −{discount.toFixed(2)}%
        </span>

        <button
          onClick={() => setIsFav(!isFav)}
          aria-label="Toggle favorite"
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full ${
            isFav ? "bg-blue-50 text-blue-600" : "bg-white text-gray-700"
          }`}
        >
          <Heart size={22} fill={isFav ? "currentColor" : "none"} />
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="h-40 object-contain"
        />
      </div>

      
      <p className="mt-4 text-xs uppercase tracking-wide text-gray-500">
        {product.brand}
      </p>
      <h3 className="mt-1 min-h-12 font-semibold text-slate-900">
        {product.name}
      </h3>
      <p className="mt-2 text-xs text-gray-600">★ {product.rating}</p>

      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-slate-900">
          {formatPrice(product.price)}
        </span>
        <span className="text-xs text-gray-500 line-through">
          {formatPrice(product.oldPrice)}
        </span>
      </div>

      <button className="mt-4 h-12 w-full rounded-lg bg-blue-600 font-semibold text-white transition hover:bg-blue-700">
        Add to cart
      </button>
    </article>
  );
}

export default ProductCard;