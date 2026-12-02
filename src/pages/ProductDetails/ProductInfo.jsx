import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Minus, Plus, Truck, ShieldCheck, Undo2, Star} from 'lucide-react';
import { getLocalCart, getLocalFavorites, addToLocalCart, toggleLocalFavorite} from '../../services/shopService';

function formatPrice(value) {
  if (typeof value !== 'number' || isNaN(value)) return '$0.00';
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export default function ProductInfo({ product }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState(() => getLocalCart());
  const [wishlist, setWishlist] = useState(() => getLocalFavorites());
  const [qty, setQty] = useState(1);
  const [notice, setNotice] = useState('');
  const stock = product.stock ?? 0;
  const inCart = cart
    .filter((item) => item.id === product.id)
    .reduce((total, item) => total + (item.quantity || 0), 0);
  const room = Math.max(stock - inCart, 0);
  const available = stock > 0;
  const liked = wishlist.some((item) => item.id === product.id);
  const discount = product.discountPercentage ?? 0;
  const originalPrice = discount
    ? product.price / (1 - discount / 100)
    : product.price;
  useEffect(() => {
    setQty(1);
    setNotice('');
  }, [product.id]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 2500);
    return () => clearTimeout(timer);
  }, [notice]);
  const add = () => {
    if (!available || !room) return false;
    const amount = Math.min(qty, room);
    addToLocalCart(product, amount);
    setNotice(`Added ${amount} to cart.`);
    setQty(1);
    return true;
  };
  const info = [
    [Truck, product.shippingInformation],
    [ShieldCheck, product.warrantyInformation],
    [Undo2, product.returnPolicy],
  ];
  useEffect(() => {
    const syncStore = () => {
      setCart(getLocalCart());
      setWishlist(getLocalFavorites());
    };
    window.addEventListener('voltra_update', syncStore);
    return () => {
      window.removeEventListener('voltra_update', syncStore);
    };
  }, []);
  return (
    <div className="flex min-w-0 flex-col items-start gap-5">
      <p className="text-xs font-semibold uppercase text-[#2563EB]">{product.brand || 'Generic'} / {product.category}</p>
      <h1 className="text-4xl font-bold leading-[1.15] lg:text-[44px]">{product.name}</h1>
      <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#6B7280]">
        <Star className="h-4 w-4 fill-current" />
        {Number(product.rating ?? 0).toFixed(2)} / 5
        <span>·</span>
        {product.reviews?.length ?? 0} customer reviews
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-4xl font-bold leading-[1.15]">
          {formatPrice(product.price)}
        </span>
        {discount > 0 && (
          <>
            <span className="text-lg text-[#6B7280] line-through">{formatPrice(originalPrice)}</span>
            <span className="text-sm font-semibold text-[#2563EB]">Save {discount.toFixed(2)}%</span>
          </>
        )}
      </div>
      <p className={`text-[13px] font-medium ${available ? 'text-[#15803D]' : 'text-red-600'}`}>
        {available ? `● In stock · ${stock} available` : '● Out of stock'}
      </p>
      <p className="text-base text-[#6B7280]">{product.description}</p>
      <div className="space-y-3">
        <p className="text-sm font-medium">Quantity</p>
        <div className="flex h-11.5 w-35.5 items-center justify-between rounded-lg border border-gray-200 bg-white px-2.5">
          <button
            aria-label="Decrease quantity"
            disabled={qty <= 1}
            onClick={() => setQty((q) => q - 1)}
            className="disabled:opacity-30"
          >
            <Minus className="h-6 w-6" strokeWidth={1.7} />
          </button>
          <span className="text-sm font-medium" aria-live="polite">{qty}</span>
          <button
            aria-label="Increase quantity"
            disabled={!available || qty >= room}
            onClick={() => setQty((q) => q + 1)}
            className="disabled:opacity-30"
          >
            <Plus className="h-6 w-6" strokeWidth={1.7} />
          </button>
        </div>
        {available && qty >= room && (
          <p className="text-xs text-[#6B7280]">Maximum available quantity selected.</p>
        )}
      </div>
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <button
          onClick={add}
          disabled={!available || !room}
          className="h-12 flex-1 rounded-[10px] bg-[#2563EB] text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {!available ? 'Out of stock' : !room ? 'Max quantity in cart' : 'Add to cart'}
        </button>
        <button
          onClick={() => add() && navigate('/checkout')}
          disabled={!available || !room}
          className="h-12 flex-1 rounded-[10px] bg-[#EFF6FF] text-sm font-semibold text-[#2563EB] hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50">Buy now
        </button>
      </div>
      <p className="min-h-5 text-sm font-medium text-[#15803D]" role="status">{notice}</p>
      <button
        onClick={() => toggleLocalFavorite(product)}
        aria-pressed={liked}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#EFF6FF] text-sm font-semibold text-[#2563EB] hover:bg-blue-100">
        <Heart className={`h-4 w-4 ${liked ? 'fill-brand' : ''}`} />
        {liked ? 'Saved to Favorites' : 'Add to Favorites'}
      </button>
      <ul className="flex flex-col gap-3">
        {info.map(([Icon, text]) => (
          <li key={Icon.displayName || text} className="flex items-center gap-3 text-[13px] text-[#6B7280]">
            <Icon className="h-6 w-6 shrink-0 text-[#2563EB]" strokeWidth={1.7} />
            {text || 'Information unavailable'}
          </li>
        ))}
      </ul>
    </div>
  );
}