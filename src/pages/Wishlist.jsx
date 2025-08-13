// src/pages/WishlistPage.jsx
import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/cartSlice";
import { removeFromWishlist, clearWishlist } from "../redux/wishlistSlice";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";

const WishlistPage = () => {
  const [productsData, setProductsData] = useState([]);
  const dispatch = useDispatch();
  const user = useAuth();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  
  // Get wishlist items from Redux
  const wishlistItems = useSelector((state) => state.wishlist.items);

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => setProductsData(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const recommendedItems = Array.isArray(productsData.recommendedItems)
    ? productsData.recommendedItems
    : [];

  const handleMoveAllToBag = () => {
    if (wishlistItems.length === 0) {
      showNotification("Your wishlist is empty!", "error");
      return;
    }

    wishlistItems.forEach((item) => {
      dispatch(addItem({
        id: item.id,
        title: item.title,
        price: item.price,
        image: item.image,
      }));
    });

    dispatch(clearWishlist());
    showNotification(`${wishlistItems.length} items moved to cart!`, "success");
  };

  const handleRemoveFromWishlist = (itemId) => {
    dispatch(removeFromWishlist(itemId));
    showNotification("Item removed from wishlist!", "success");
  };

  return (
    <div className="max-w-screen-xl mx-auto px-4 md:px-20 lg:px-20 py-8 bg-white text-black">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Wishlist ({wishlistItems.length})</h2>
        <button 
          onClick={handleMoveAllToBag}
          className="border px-4 py-2 rounded text-sm hover:bg-red-600 hover:text-white transition-colors"
        >
          Move All To Bag
        </button>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">💔</div>
          <h3 className="text-xl font-medium text-gray-600 mb-2">Your wishlist is empty</h3>
          <p className="text-gray-500 mb-6">Start adding items to your wishlist to see them here!</p>
          <button 
            onClick={() => navigate("/")}
            className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-8">
          {wishlistItems.map((item) => (
            <div key={item.id} className="relative">
              <ProductCard
                product={item}
                isWishlist
                onAddToCart={() => {
                  if (!user) navigate("/signup");
                  else
                    dispatch(
                      addItem({
                        id: item.id,
                        title: item.title,
                        price: item.price,
                        image: item.image,
                      })
                    );
                }}
              />
              <button
                onClick={() => handleRemoveFromWishlist(item.id)}
                className="absolute top-2 right-2 z-20 bg-red-600 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center hover:bg-red-700 transition-colors"
                title="Remove from wishlist"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {/* "Just For You" section */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="w-[4px] h-5 bg-red-500 rounded-sm"></div>
          <h2 className="text-lg font-semibold">Just For You</h2>
        </div>
        <button className="border px-4 py-2 rounded text-sm hover:bg-red-600 hover:text-white transition-colors">
          See All
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {recommendedItems.map((item, i) => (
          <ProductCard key={i} product={item} isRecommended />
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
