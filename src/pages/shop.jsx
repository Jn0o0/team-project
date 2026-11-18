import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { Search } from "lucide-react";

const categories = [
  "All electronics",
  "Smartphones",
  "Laptops",
  "Tablets",
  "Headphones",
  "Smartwatches",
  "Accessories",
];

const brandOptions = ["Apple", "Samsung", "Huawei"];
const MAX_PRICE = 2000;
const ratingOptions = [
  { label: "All ratings", value: 0 },
  { label: "4 stars & up", value: 4 },
  { label: "3 stars & up", value: 3 },
];
const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top rated", value: "rating" },
];
function Shop() {
  const [products] = useState([]);
  const [category, setCategory] = useState("All electronics");
  const [brands, setBrands] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  function toggleBrand(brand) {
    setBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  }

  function resetFilters() {
    setCategory("All electronics");
    setBrands([]);
    setMinPrice(0);
    setMaxPrice(MAX_PRICE);
    setMinRating(0);
    setInStockOnly(false);
    setSearch("");
  }

  const visibleProducts = products
    .filter((product) => {
      const text = search.trim().toLowerCase();

      const matchesCategory =
        category === "All electronics" || product.category === category;
      const matchesBrand =
        brands.length === 0 || brands.includes(product.brand);
      const matchesPrice =
        product.price >= minPrice && product.price <= maxPrice;
      const matchesRating = product.rating >= minRating;
      const matchesStock = !inStockOnly || product.inStock;
      const matchesSearch =
        text === "" ||
        product.name.toLowerCase().includes(text) ||
        product.brand.toLowerCase().includes(text);

      return (
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesRating &&
        matchesStock &&
        matchesSearch
      );
    })
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <main>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <p className="text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Shop all</span>
          </p>
          <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
            Good tech<br/> Great choices
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Find the right device for everything you do.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="h-fit rounded-2xl bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Filters</h2>

            <button
              onClick={resetFilters}
              className="mt-4 text-xs font-medium text-blue-600 hover:underline"
            >
              Reset all
            </button>

            <h3 className="mt-6 text-sm font-semibold text-slate-900">
              Category
            </h3>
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

            <h3 className="mt-6 text-sm font-semibold text-slate-900">
              Price range
            </h3>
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
            <h3 className="mt-6 text-sm font-semibold text-slate-900">
              Rating
            </h3>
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
                onChange={() => setInStockOnly(!inStockOnly)}
                className="accent-blue-600"
              />
              In stock only
            </label>
          </aside>

          <div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {visibleProducts.length} products
              </p>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-12 rounded-lg border border-gray-200 bg-white px-4 text-sm text-slate-900 outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    Sort: {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 flex h-12 items-center gap-3 rounded-lg bg-slate-50 px-4">
              <Search size={18} className="shrink-0 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products or brands"
                className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
              />
            </div>

            {visibleProducts.length === 0 && (
              <p className="mt-6 text-gray-500">No products found.</p>
            )}

            {visibleProducts.length > 0 && (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Shop;
