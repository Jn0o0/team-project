import { Link } from "react-router-dom";
import { Heart, Check } from "lucide-react";

function formatPrice(val) {
  if (typeof val !== "number" || isNaN(val)) return "$0.00";
  return val.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

// Empty state shown when no products are saved in favorites
export function FavoritesEmptyState() {
  return (
    <div className="mt-10 flex min-h-[440px] items-center justify-center rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-[0_2px_16px_rgba(0,0,0,0.02)]">
      <div className="flex flex-col items-center">
        <div className="relative mb-8 flex h-40 w-56 items-center justify-center">
          <svg className="absolute left-6 top-4 h-4 w-4 text-sky-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14 9L23 11L14 13L12 22L10 13L1 11L10 9L12 0Z" />
          </svg>
          <svg className="absolute right-4 bottom-8 h-3 w-3 text-sky-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14 9L23 11L14 13L12 22L10 13L1 11L10 9L12 0Z" />
          </svg>

          <div
            className="absolute left-8 h-32 w-24 -rotate-12 rounded-xl border-2 border-slate-300 bg-white p-2 shadow-xs"
            style={{ transform: "rotate(-12deg)" }}
          >
            <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50/50">
              <div className="h-16 w-9 rounded-md border border-slate-300 bg-white" />
            </div>
          </div>

          <div
            className="absolute right-8 h-32 w-24 rotate-12 rounded-xl border-2 border-slate-300 bg-white p-2 shadow-xs"
            style={{ transform: "rotate(12deg)" }}
          >
            <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50/50">
              <div className="relative flex h-14 w-12 items-center justify-center">
                <div className="h-10 w-10 rounded-full border-2 border-slate-400 border-b-transparent" />
                <div className="absolute left-0 bottom-1 h-4 w-2.5 rounded-sm bg-slate-400" />
                <div className="absolute right-0 bottom-1 h-4 w-2.5 rounded-sm bg-slate-400" />
              </div>
            </div>
          </div>

          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md ring-4 ring-blue-50">
            <Heart className="h-7 w-7 text-blue-500" strokeWidth={2.2} />
          </div>
        </div>

        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Your next favorites are out there.
        </h2>
        <p className="mt-2.5 max-w-md text-xs leading-relaxed text-gray-500">
          Tap the heart on any product to save the tech you love. It&apos;ll be waiting right here.
        </p>

        <Link
          to="/"
          className="mt-6 rounded-lg bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 active:scale-[0.99]"
        >
          Explore Products
        </Link>
      </div>
    </div>
  );
}

// Single saved product card with discount badge, heart toggle, and Add to Cart
export function FavoriteProductCard({ product, isAdded, onToggleHeart, onAddToCart }) {
  const discount =
    product.discountPercentage ||
    (product.oldPrice && product.oldPrice > product.price
      ? ((product.oldPrice - product.price) / product.oldPrice) * 100
      : null);

  return (
    <article className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition hover:shadow-md">
      <div className="relative flex h-56 w-full items-center justify-center rounded-xl bg-slate-50/70 p-4 overflow-hidden">
        {discount && (
          <span className="absolute left-3 top-3 text-[11px] font-semibold text-blue-600">
            −{Number(discount).toFixed(2)}%
          </span>
        )}

        <button
          onClick={() => onToggleHeart(product)}
          aria-label="Remove from favorites"
          title="Remove from favorites"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-blue-600 shadow-2xs transition hover:bg-blue-50 active:scale-90 cursor-pointer"
        >
          <Heart size={18} fill="currentColor" stroke="none" />
        </button>

        <img
          src={product.image || product.thumbnail}
          alt={product.title || product.name}
          className="h-40 w-40 object-contain transition group-hover:scale-105 duration-200"
          loading="lazy"
        />
      </div>

      <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
        {product.brand || "TECH"}
      </p>

      <h3
        className="mt-1 line-clamp-2 min-h-[38px] text-xs font-semibold text-slate-900"
        title={product.title || product.name}
      >
        {product.title || product.name}
      </h3>

      <div className="mt-2 flex items-center gap-1 text-[11px] text-gray-500">
        <span className="text-amber-400">★</span>
        <span>{product.rating || "4.5"}</span>
      </div>

      <div className="mt-2.5 flex items-baseline gap-2">
        <span className="text-base font-bold text-slate-900">
          {formatPrice(product.price)}
        </span>
        {product.oldPrice && (
          <span className="text-xs text-gray-400 line-through">
            {formatPrice(product.oldPrice)}
          </span>
        )}
      </div>

      <button
        onClick={() => onAddToCart(product)}
        className={`mt-4 flex h-10 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition active:scale-[0.99] cursor-pointer ${
          isAdded
            ? "bg-emerald-600 text-white"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        {isAdded ? (
          <>
            <Check size={14} />
            <span>Added to cart!</span>
          </>
        ) : (
          <span>Add to cart</span>
        )}
      </button>
    </article>
  );
}
