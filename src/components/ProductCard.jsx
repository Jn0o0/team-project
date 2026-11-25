import { useState, useEffect } from "react";
import { Heart, Check } from "lucide-react";
import {
  isProductFavorited,
  toggleLocalFavorite,
  addToLocalCart,
} from "../services/shopService";
import { Link } from "react-router-dom";

function formatPrice(value) {
  if (typeof value !== "number" || isNaN(value)) return "$0.00";
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

function ProductCard({ product }) {
  const [isFav, setIsFav] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    setIsFav(isProductFavorited(product.id));

    const handleUpdate = () => {
      setIsFav(isProductFavorited(product.id));
    };

    window.addEventListener("voltra_update", handleUpdate);

    return () => {
      window.removeEventListener("voltra_update", handleUpdate);
    };
  }, [product.id]);

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? ((product.oldPrice - product.price) / product.oldPrice) * 100
      : 0;

  function handleToggleFav() {
    toggleLocalFavorite(product);
  }

  function handleAddToCart() {
    addToLocalCart(product, 1);

    setIsAdded(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  }

  return (
    <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-4">
      <div className="relative flex h-56 items-center justify-center rounded-xl bg-slate-50">
        {discount > 0 && (
          <span className="absolute left-3 top-3 text-xs font-semibold text-blue-600">
            −{discount.toFixed(2)}%
          </span>
        )}

        <button
          onClick={handleToggleFav}
          aria-label="Toggle favorite"
          title={isFav ? "Remove from favorites" : "Add to favorites"}
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full transition cursor-pointer ${
            isFav
              ? "bg-blue-50 text-blue-600 shadow-2xs"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          <Heart
            size={22}
            fill={isFav ? "currentColor" : "none"}
            stroke="currentColor"
            className={isFav ? "text-blue-600" : "text-gray-700"}
          />
        </button>

        <Link to={`/product/${product.id}`}>
          <img
            src={product.image || product.thumbnail}
            alt={product.name || product.title}
            className="h-40 object-contain cursor-pointer"
          />
        </Link>
      </div>

      <p className="mt-4 text-xs uppercase tracking-wide text-gray-500">
        {product.brand}
      </p>

      <h3 className="mt-1 min-h-12 font-semibold text-slate-900 line-clamp-2">
        <Link
          to={`/product/${product.id}`}
          className="hover:text-blue-600"
        >
          {product.name || product.title}
        </Link>
      </h3>

      <p className="mt-2 text-xs text-gray-600">★ {product.rating}</p>

      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-slate-900">
          {formatPrice(product.price)}
        </span>

        {product.oldPrice && (
          <span className="text-xs text-gray-500 line-through">
            {formatPrice(product.oldPrice)}
          </span>
        )}
      </div>

      <button
        onClick={handleAddToCart}
        className={`mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg font-semibold text-white transition ${
          isAdded ? "bg-emerald-600" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isAdded ? (
          <>
            <Check size={18} />
            Added to cart!
          </>
        ) : (
          "Add to cart"
        )}
      </button>
    </article>
  );
}

export default ProductCard;
