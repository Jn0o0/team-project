export const API_URL = "https://dummyjson.com/products?limit=0";

export const categories = [
  "All electronics",
  "Smartphones",
  "Laptops",
  "Tablets",
  "Headphones",
  "Smartwatches",
  "Accessories",
];

export const brandOptions = ["Apple", "Samsung", "Huawei"];

export const MAX_PRICE = 2000;

export const ratingOptions = [
  { label: "All ratings", value: 0 },
  { label: "4 stars & up", value: 4 },
  { label: "3 stars & up", value: 3 },
];

export const sortOptions = [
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

export function prepareProducts(products) {
  return products
    .filter((product) => electronicsCategories.includes(product.category))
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
          ? Number((product.price / (1 - discount / 100)).toFixed(2))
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
}

export function matchesCategory(product, category) {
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
