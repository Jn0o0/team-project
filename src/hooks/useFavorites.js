import { useState, useEffect, useRef } from "react";
import {
  getLocalFavorites,
  toggleLocalFavorite,
  addToLocalCart,
} from "../services/shopService";


// Manages saved favorites, live localStorage sync, and cart button feedback
export function useFavorites() {
  // Initialize directly from localStorage to avoid synchronous setState in useEffect
  const [favorites, setFavorites] = useState(() => getLocalFavorites());
  const [addedIds, setAddedIds] = useState([]);
  const timersRef = useRef([]);

  // Subscribe to cross-component storage updates
  useEffect(() => {
    const timers = timersRef.current;
    const handleUpdate = () => setFavorites(getLocalFavorites());
    window.addEventListener("voltra_update", handleUpdate);

    return () => {
      window.removeEventListener("voltra_update", handleUpdate);
      timers.forEach(clearTimeout);
    };
  }, []);

  // Remove or toggle a product in favorites
  function handleToggleHeart(product) {
    toggleLocalFavorite(product);
  }

  // Add product to cart and briefly highlight its button for 1.5s
  function handleAddToCart(product) {
    addToLocalCart(product, 1);
    setAddedIds((prev) => (prev.includes(product.id) ? prev : [...prev, product.id]));

    const timer = setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== product.id));
    }, 1500);
    timersRef.current.push(timer);
  }

  return {
    favorites,
    addedIds,
    isEmpty: favorites.length === 0,
    handleToggleHeart,
    handleAddToCart,
  };
}
