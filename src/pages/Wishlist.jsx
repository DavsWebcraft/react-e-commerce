// src/pages/WishlistPage.jsx
import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const WishlistPage = () => {
  const [productsData, setProductsData] = useState([]);
  const dispatch = useDispatch();
  const user = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => setProductsData(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);
  const wishlistItems = Array.isArray(productsData.wishlistItems)
    ? productsData.wishlistItems
    : [];

  const recommendedItems = Array.isArray(productsData.recommendedItems)
    ? productsData.recommendedItems
    : [];

  return (
    <div className="max-w-screen-xl mx-auto px-4 md:px-20 lg:px-20 py-8 bg-white text-black">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Wishlist (4)</h2>
        <button className="border px-4 py-2 rounded text-sm hover:bg-red-600">
          Move All To Bag
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-1 mb-8 px-4">
        {wishlistItems?.map((item) => (
          <ProductCard
            key={item.id}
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
        ))}
      </div>

      {/* "Just For You" section */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="w-[4px] h-5 bg-red-500 rounded-sm"></div>
          <h2 className="text-lg font-semibold">Just For You</h2>
        </div>
        <button className="border px-4 py-2 rounded text-sm hover:bg-red-600">
          See All
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-1 px-4">
        {recommendedItems.map((item, i) => (
          <ProductCard key={i} product={item} isRecommended />
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
