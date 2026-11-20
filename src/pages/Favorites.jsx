import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Check, ArrowRight } from "lucide-react";
import {
  getLocalFavorites,
  toggleLocalFavorite,
  addToLocalCart,
} from "../services/shopService";

function formatPrice(val) {
  if (typeof val !== "number" || isNaN(val)) return "$0.00";
  return val.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [addedIds, setAddedIds] = useState([]);

  // Sync favorites with local storage
  useEffect(() => {
    setFavorites(getLocalFavorites());

    const handleUpdate = () => {
      setFavorites(getLocalFavorites());
    };

    window.addEventListener("voltra_update", handleUpdate);
    return () => window.removeEventListener("voltra_update", handleUpdate);
  }, []);

  function handleToggleHeart(product) {
    toggleLocalFavorite(product);
  }

  function handleAddToCart(product) {
    addToLocalCart(product, 1);
    setAddedIds((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((i) => i !== product.id));
    }, 1500);
  }

  const isEmpty = favorites.length === 0;

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-7xl px-6 pt-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-600 font-normal">My Favorites</span>
        </nav>

        {/* Header */}
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          My Favorites
        </h1>
        <p className="mt-2.5 text-sm text-gray-500">
          Your favorite tech, all in one place.
        </p>

        {/* Actions bar */}
        <div className="mt-6 flex items-center justify-between">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-600">
            {favorites.length} saved products
          </span>

          <div className="flex items-center gap-3">
            {!isEmpty && (
              <Link
                to="/checkout"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                <span>Go to Checkout</span>
                <ArrowRight size={13} />
              </Link>
            )}

            <Link
              to="/"
              className="rounded-lg bg-blue-50/80 px-4 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Content */}
        {isEmpty ? (
          // Empty state
          <div className="mt-10 flex min-h-[440px] items-center justify-center rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-[0_2px_16px_rgba(0,0,0,0.02)]">
            <div className="flex flex-col items-center">
              <div className="relative mb-8 flex h-40 w-56 items-center justify-center">
                <svg
                  className="absolute left-6 top-4 h-4 w-4 text-sky-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0L14 9L23 11L14 13L12 22L10 13L1 11L10 9L12 0Z" />
                </svg>

                <svg
                  className="absolute right-4 bottom-8 h-3 w-3 text-sky-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0L14 9L23 11L14 13L12 22L10 13L1 11L10 9L12 0Z" />
                </svg>

                <div
                  className="absolute left-8 h-32 w-24 -rotate-12 rounded-xl border-2 border-slate-300 bg-white p-2 shadow-xs"
                  style={{ transform: "rotate(-12deg)" }}
                >
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50/50">
                    <div className="h-16 w-9 rounded-md border border-slate-300 bg-white"></div>
                  </div>
                </div>

                <div
                  className="absolute right-8 h-32 w-24 rotate-12 rounded-xl border-2 border-slate-300 bg-white p-2 shadow-xs"
                  style={{ transform: "rotate(12deg)" }}
                >
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50/50">
                    <div className="relative flex h-14 w-12 items-center justify-center">
                      <div className="h-10 w-10 rounded-full border-2 border-slate-400 border-b-transparent"></div>
                      <div className="absolute left-0 bottom-1 h-4 w-2.5 rounded-sm bg-slate-400"></div>
                      <div className="absolute right-0 bottom-1 h-4 w-2.5 rounded-sm bg-slate-400"></div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md ring-4 ring-blue-50">
                  <svg
                    className="h-7 w-7 text-blue-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </div>
              </div>

              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Your next favorites are out there.
              </h2>
              <p className="mt-2.5 max-w-md text-xs leading-relaxed text-gray-500">
                Tap the heart on any product to save the tech you love. It'll be
                waiting right here.
              </p>

              <Link
                to="/"
                className="mt-6 rounded-lg bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 active:scale-[0.99]"
              >
                Explore Products
              </Link>
            </div>
          </div>
        ) : (
          // Product grid
          <div className="mt-6">
            <p className="text-xs text-gray-400">
              A collection that's uniquely yours. Tap a heart to remove a product.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {favorites.map((product) => {
                const discount =
                  product.discountPercentage ||
                  (product.oldPrice && product.oldPrice > product.price
                    ? ((product.oldPrice - product.price) / product.oldPrice) * 100
                    : null);

                const isAdded = addedIds.includes(product.id);

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition hover:shadow-md"
                  >
                    <div className="relative flex h-56 w-full items-center justify-center rounded-xl bg-slate-50/70 p-4 overflow-hidden">
                      {discount && (
                        <span className="absolute left-3 top-3 text-[11px] font-semibold text-blue-600">
                          −{Number(discount).toFixed(2)}%
                        </span>
                      )}

                      <button
                        onClick={() => handleToggleHeart(product)}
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
                      <span className="text-xs text-gray-600">★</span>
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
                      onClick={() => handleAddToCart(product)}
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
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
