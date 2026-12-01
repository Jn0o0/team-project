import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";
import {
  FavoritesEmptyState,
  FavoriteProductCard,
} from "../components/FavoritesComponents/FavoritesSections";

// Favorites page synced with localStorage via the useFavorites hook
export default function Favorites() {
  // Custom hook handles favorites sync, heart toggle, and Add to Cart feedback
  const {
    favorites,
    addedIds,
    isEmpty,
    handleToggleHeart,
    handleAddToCart,
  } = useFavorites();

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-7xl px-6 pt-10">
        {/* Breadcrumb navigation */}
        <nav className="flex items-center gap-2 text-xs text-gray-500">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-600 font-normal">My Favorites</span>
        </nav>

        {/* Page heading */}
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          My Favorites
        </h1>
        <p className="mt-2.5 text-sm text-gray-500">
          Your favorite tech, all in one place.
        </p>

        {/* Saved count badge and navigation actions */}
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

        {/* Empty illustration or saved products grid */}
        {isEmpty ? (
          <FavoritesEmptyState />
        ) : (
          <div className="mt-6">
            <p className="text-xs text-gray-400">
              A collection that&apos;s uniquely yours. Tap a heart to remove a product.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {favorites.map((product) => (
                <FavoriteProductCard
                  key={product.id}
                  product={product}
                  isAdded={addedIds.includes(product.id)}
                  onToggleHeart={handleToggleHeart}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
