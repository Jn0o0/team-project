
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { Search } from "lucide-react";

const API_URL = "https://dummyjson.com/products?limit=0";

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

const electronicsCategories = [
  "smartphones",
  "laptops",
  "tablets",
  "mobile-accessories",
];

const excludedProducts = [
  "Beats Flex Wireless Earphones",
  "Selfie Stick",
  "Selfie Lamp",
  "Monopod",
  "iPhone 12 Silicone Case with MagSafe - Brown",
];

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [category, setCategory] = useState("All electronics");
  const [brands, setBrands] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        const electronics = data.products
          .filter((product) =>
            electronicsCategories.includes(product.category),
          )
          .filter((product) => {
            const title = product.title.toLowerCase();

            return !excludedProducts.some((item) =>
              title.includes(item.toLowerCase()),
            );
          })
          .map((product) => {
            const discount = product.discountPercentage || 0;

            const oldPrice =
              discount < 100
                ? Number(
                    (
                      product.price /
                      (1 - discount / 100)
                    ).toFixed(2),
                  )
                : product.price;

            return {
              id: product.id,
              name: product.title,
              image: product.thumbnail,
              brand: product.brand || "Unknown",
              price: product.price,
              oldPrice,
              rating: product.rating,
              stock: product.stock,
              category: product.category,
              discountPercentage: discount,
            };
          });

        setProducts(electronics);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
          setError("Failed to load products. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, []);

  function toggleBrand(brand) {
    setBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((item) => item !== brand)
        : [...prev, brand],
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
    setSort("featured");
  }

  function matchesCategory(product) {
    const title = product.name.toLowerCase();

    switch (category) {
      case "Smartphones":
        return product.category === "smartphones";

      case "Laptops":
        return product.category === "laptops";

      case "Tablets":
        return product.category === "tablets";

      case "Headphones":
        return (
          product.category === "mobile-accessories" &&
          /headphone|earbud|earphone|airpods|headset/i.test(title)
        );

      case "Smartwatches":
        return (
          product.category === "mobile-accessories" &&
          /smartwatch|smart watch/i.test(title)
        );

      case "Accessories":
        return (
          product.category === "mobile-accessories" &&
          !/headphone|earbud|earphone|airpods|headset|smartwatch|smart watch/i.test(
            title,
          )
        );

      default:
        return true;
    }
  }

  const visibleProducts = products
    .filter((product) => {
      const text = search.trim().toLowerCase();

      const matchesBrand =
        brands.length === 0 || brands.includes(product.brand);

      const matchesPrice =
        product.price >= minPrice &&
        product.price <= maxPrice;

      const matchesRating = product.rating >= minRating;

      const matchesStock =
        !inStockOnly || product.stock > 0;

      const matchesSearch =
        text === "" ||
        product.name.toLowerCase().includes(text) ||
        product.brand.toLowerCase().includes(text);

      return (
        matchesCategory(product) &&
        matchesBrand &&
        matchesPrice &&
        matchesRating &&
        matchesStock &&
        matchesSearch
      );
    })
    .sort((a, b) => {
      if (sort === "price-asc") {
        return a.price - b.price;
      }

      if (sort === "price-desc") {
        return b.price - a.price;
      }

      if (sort === "rating") {
        return b.rating - a.rating;
      }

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
            Good tech. Great choices.
          </h1>

          <p className="mt-4 text-lg text-gray-500">
            Find the right device for everything you do.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="h-fit rounded-2xl bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">
              Filters
            </h2>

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

            <h3 className="mt-6 text-sm font-semibold text-slate-900">
              Brand
            </h3>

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
                    setMinPrice(
                      Math.min(Number(e.target.value), maxPrice)
                    )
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
                    setMaxPrice(
                      Math.max(Number(e.target.value), minPrice)
                    )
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
                onChange={() =>
                  setInStockOnly((prev) => !prev)
                }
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
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    Sort: {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 flex h-12 items-center gap-3 rounded-lg bg-slate-50 px-4">
              <Search
                size={18}
                className="shrink-0 text-gray-500"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products or brands"
                className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
              />
            </div>

            {loading && (
              <p className="mt-8 text-center text-gray-500">
                Loading products...
              </p>
            )}

            {!loading && error && (
              <p className="mt-8 text-center text-red-500">
                {error}
              </p>
            )}

            {!loading && !error && visibleProducts.length === 0 && (
              <p className="mt-8 text-center text-gray-500">
                No products found.
              </p>
            )}

            {!loading && !error && visibleProducts.length > 0 && (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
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
