import {
  categories,
  brandOptions,
  ratingOptions,
  MAX_PRICE,
} from "../../utils/shopHelpers";

export default function ShopFilters({
  category,
  setCategory,
  brands,
  toggleBrand,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  inStockOnly,
  setInStockOnly,
  resetFilters,
}) {
  return (
    <aside className="h-fit rounded-2xl bg-slate-50 p-6">
      <h2 className="text-xl font-semibold text-slate-900">Filters</h2>

      <button
        onClick={resetFilters}
        className="mt-4 text-xs font-medium text-blue-600 hover:underline"
      >
        Reset all
      </button>

      <h3 className="mt-6 text-sm font-semibold text-slate-900">Category</h3>

      <div className="mt-3 flex flex-col gap-3">
        {categories.map((item) => (
          <label
            key={item}
            className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
          >
            <input
              type="radio"
              name="category"
              value={item}
              checked={category === item}
              onChange={() => setCategory(item)}
              className="accent-blue-600"
            />

            {item}
          </label>
        ))}
      </div>

      <h3 className="mt-6 text-sm font-semibold text-slate-900">Brand</h3>

      <div className="mt-3 flex flex-col gap-3">
        {brandOptions.map((brand) => (
          <label
            key={brand}
            className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
          >
            <input
              type="checkbox"
              checked={brands.includes(brand)}
              onChange={() => toggleBrand(brand)}
              className="accent-blue-600"
            />

            {brand}
          </label>
        ))}
      </div>

      <h3 className="mt-6 text-sm font-semibold text-slate-900">Price range</h3>

      <p className="mt-3 text-sm text-gray-600">
        ${minPrice.toLocaleString()} — ${maxPrice.toLocaleString()}
      </p>

      <div className="mt-4 flex flex-col gap-4">
        <label className="text-xs text-gray-600">
          Min ${minPrice.toLocaleString()}
          <input
            type="range"
            min="0"
            max={MAX_PRICE}
            step="50"
            value={minPrice}
            onChange={(e) =>
              setMinPrice(Math.min(Number(e.target.value), maxPrice))
            }
            className="mt-2 block w-full accent-blue-600"
          />
        </label>

        <label className="text-xs text-gray-600">
          Max ${maxPrice.toLocaleString()}
          <input
            type="range"
            min="0"
            max={MAX_PRICE}
            step="50"
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(Math.max(Number(e.target.value), minPrice))
            }
            className="mt-2 block w-full accent-blue-600"
          />
        </label>
      </div>

      <h3 className="mt-6 text-sm font-semibold text-slate-900">Rating</h3>

      <div className="mt-3 flex flex-col gap-3">
        {ratingOptions.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
          >
            <input
              type="radio"
              name="rating"
              checked={minRating === option.value}
              onChange={() => setMinRating(option.value)}
              className="accent-blue-600"
            />

            {option.label}
          </label>
        ))}
      </div>

      <label className="mt-6 flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-900">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={() => setInStockOnly((prev) => !prev)}
          className="accent-blue-600"
        />
        In stock only
      </label>
    </aside>
  );
}
