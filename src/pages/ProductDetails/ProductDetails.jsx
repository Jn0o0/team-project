import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import ProductGallery from './ProductGallery';
import ProductInfo from './ProductInfo';
import ProductSpecs from './ProductSpecs';
const API = 'https://dummyjson.com/products';
const formatProduct = (p) => ({
  ...p,
  name: p.title,
  image: p.thumbnail,
  gallery: p.images?.length ? p.images : [p.thumbnail],
  originalPrice: p.discountPercentage
    ? p.price / (1 - p.discountPercentage / 100)
    : p.price,
  shortDescription: p.description,
  reviewCount: p.reviews?.length ?? 0,
  inStock: p.stock > 0,
  warranty: p.warrantyInformation,
  returns: p.returnPolicy,
  shipping: p.shippingInformation,
});

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      setProduct(null);
      setRelated([]);
      window.scrollTo(0, 0);
      try {
        const response = await fetch(`${API}/${id}`);
        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Product not found'
              : 'Something went wrong'
          );
        }
        const data = formatProduct(await response.json());
        if (cancelled) return;
        setProduct(data);
        const relatedResponse = await fetch(
          `${API}/category/${encodeURIComponent(data.category)}`
        );
        if (relatedResponse.ok) {
          const result = await relatedResponse.json();
          if (!cancelled) {
            setRelated(
              result.products
                .filter((p) => p.id !== data.id)
                .slice(0, 4)
                .map(formatProduct)
            );
          }
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <main>
        {loading && (
          <div className="mx-auto max-w-360 px-4 py-12 sm:px-8 lg:px-30">
            <div className="grid animate-pulse gap-16 lg:grid-cols-2">
              <div className="aspect-568/484 rounded-3xl bg-[#F5F7FA]" />
              <div className="space-y-5">
                <div className="h-4 w-1/3 rounded bg-[#F5F7FA]" />
                <div className="h-12 w-3/4 rounded bg-[#F5F7FA]" />
                <div className="h-10 w-1/2 rounded bg-[#F5F7FA]" />
                <div className="h-24 rounded bg-[#F5F7FA]" />
              </div>
            </div>
          </div>
        )}
        {error && (
          <div className="mx-auto max-w-xl px-6 py-32 text-center">
            <h1 className="text-3xl font-semibold">{error}</h1>
            <Link to="/shop" className="mt-6 inline-flex h-12 items-center rounded-[10px] bg-[#EFF6FF] px-5 text-sm font-semibold text-[#2563EB]">Back to shop</Link>
          </div>
        )}
        {!loading && product && (
          <>
            <section className="mx-auto flex max-w-360 flex-col gap-8 px-4 py-10 sm:px-8 lg:px-30 lg:py-12">
              <p className="text-xs text-[#6B7280]">
                <Link to="/" className="hover:text-[#2563EB]">Home</Link>
                &nbsp;/&nbsp;
                <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[#2563EB]">{product.category}</Link>
                &nbsp;/&nbsp;
                <span>{product.name}</span>
              </p>
              <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                <ProductGallery key={product.id} images={product.gallery} alt={product.name}/>
                <ProductInfo product={product} />
              </div>
              <ProductSpecs product={product} />
            </section>
            {related.length > 0 && (
              <section className="bg-[#F5F7FA]">
                <div className="mx-auto max-w-360 px-4 py-12 sm:px-8 lg:px-30 lg:py-16">
                  <h2 className="text-3xl font-semibold leading-[1.15] lg:text-4xl">Complete your setup.</h2>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {related.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}