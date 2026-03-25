import { createContext, useState, useCallback, useMemo } from 'react';
import { toast } from 'react-toastify';

export const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const addToWishlist = useCallback((product) => {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item.productId === product.id);
      if (exists) {
        toast.info('Already in wishlist');
        return prev;
      }
      toast.success(`Added "${product.title}" to wishlist`);
      return [
        ...prev,
        {
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
        },
      ];
    });
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems((prev) => {
      const item = prev.find((i) => i.productId === productId);
      if (item) {
        toast.warn(`Removed "${item.title}" from wishlist`);
      }
      return prev.filter((item) => item.productId !== productId);
    });
  }, []);

  const isInWishlist = useCallback(
    (productId) => wishlistItems.some((item) => item.productId === productId),
    [wishlistItems]
  );

  const value = useMemo(
    () => ({
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      wishlistCount: wishlistItems.length,
    }),
    [wishlistItems, addToWishlist, removeFromWishlist, isInWishlist]
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
};
