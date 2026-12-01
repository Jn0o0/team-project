import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import ShopFilters from "../components/ShopComponents/ShopFilters";
import ShopToolbar from "../components/ShopComponents/ShopToolbar";
import useShopProducts from "../hooks/useShopProducts";
import { MAX_PRICE, categories, matchesCategory } from "../utils/shopHelpers";

function Shop() {
  const { products, loading, error } = useShopProducts();
  const [brands, setBrands] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") || "";
  const categoryParam = searchParams.get("category");
  const category = categories.includes(categoryParam)
    ? categoryParam
    : "All electronics";

  function updateParam(key, value) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params, { replace: true });
  }

  function setSearch(value) {
    updateParam("q", value);
  }

  function setCategory(value) {
    updateParam("category", value === "All electronics" ? "" : value);
  }

  function toggleBrand(brand) {
    setBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((item) => item !== brand)
        : [...prev, brand],
    );
  }

  function resetFilters() {
    setSearchParams({}, { replace: true });
    setBrands([]);
    setMinPrice(0);
    setMaxPrice(MAX_PRICE);
    setMinRating(0);
    setInStockOnly(false);
    setSort("featured");
  }

  const visibleProducts = products
    .filter((product) => {
      const text = search.trim().toLowerCase();

      const matchesBrand =
        brands.length === 0 || brands.includes(product.brand);

      const matchesPrice =
        product.price >= minPrice && product.price <= maxPrice;
      const matchesRating = product.rating >= minRating;
      const matchesStock = !inStockOnly || product.stock > 0;
      const matchesSearch =
        text === "" ||
        product.name.toLowerCase().includes(text) ||
        product.brand.toLowerCase().includes(text);

      return (
        matchesCategory(product, category) &&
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
            Good tech
            <br />
            Great choices
          </h1>

          <p className="mt-4 text-lg text-gray-500">
            Find the right device for everything you do.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <ShopFilters
            category={category}
            setCategory={setCategory}
            brands={brands}
            toggleBrand={toggleBrand}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            minRating={minRating}
            setMinRating={setMinRating}
            inStockOnly={inStockOnly}
            setInStockOnly={setInStockOnly}
            resetFilters={resetFilters}
          />

          <div>
            <ShopToolbar
              productCount={visibleProducts.length}
              sort={sort}
              setSort={setSort}
              search={search}
              setSearch={setSearch}
            />

            {loading && (
              <p className="mt-8 text-center text-gray-500">
                Loading products...
              </p>
            )}

            {!loading && error && (
              <p className="mt-8 text-center text-red-500">{error}</p>
            )}

            {!loading && !error && visibleProducts.length === 0 && (
              <p className="mt-8 text-center text-gray-500">
                No products found.
              </p>
            )}

            {!loading && !error && visibleProducts.length > 0 && (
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
