// src/components/ProductCard.jsx
import React from "react";
import { FaCartShopping, FaHeart } from "react-icons/fa6";
import { BsStarFill } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { addItem as addItemAction } from "../redux/cartSlice";
import { addToWishlist, removeFromWishlist } from "../redux/wishlistSlice";
import { useNotification } from "../context/NotificationContext";

const ProductCard = ({ product, isWishlist, isRecommended, onRemoveFromWishlist }) => {
  const dispatch = useDispatch();
  const { showNotification } = useNotification();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    console.log("Adding to cart:", product.id);

    dispatch(
      addItemAction({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: 1,
      })
    );

    // Show success notification
    showNotification(`${product.title} added to cart!`, "success");
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();

    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
      showNotification(`${product.title} removed from wishlist!`, "success");
    } else {
      dispatch(
        addToWishlist({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
        })
      );
      showNotification(`${product.title} added to wishlist!`, "success");
    }
  };

  const handleRemoveFromWishlist = (e) => {
    e.stopPropagation();
    if (onRemoveFromWishlist) {
      onRemoveFromWishlist(product.id);
    } else {
      dispatch(removeFromWishlist(product.id));
      showNotification(`${product.title} removed from wishlist!`, "success");
    }
  };

  const getImagePath = (imagePath) => {
    if (!imagePath) return "/placeholder.png";

    if (imagePath.startsWith("/")) return imagePath;

    if (imagePath.startsWith("./")) {
      return imagePath.replace("./", "/");
    }
    return `/${imagePath}`;
  };

  return (
    <div className="flex flex-col rounded-lg overflow-hidden relative bg-white shadow-sm hover:shadow-md transition-shadow">
      {/* Badges  */}
      {(product.discount || product.badge) && (
        <span
          className={`absolute top-2 left-2 text-white text-xs px-2 py-1 rounded-sm z-10 ${
            product.discount ? "bg-red-500" : "bg-green-500"
          }`}
        >
          {product.discount || product.badge}
        </span>
      )}

      {/* Delete button for wishlist items - top left */}
      {isWishlist && (
        <button
          onClick={handleRemoveFromWishlist}
          className="absolute top-2 left-2 z-20 bg-red-600 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center hover:bg-red-700 transition-colors font-bold"
          title="Remove from wishlist"
        >
          ×
        </button>
      )}

      {/* Wishlist Heart Icon - top right */}
      <button
        onClick={handleWishlistToggle}
        className={`absolute top-2 right-2 z-10 p-1 rounded-full transition-colors ${
          isInWishlist
            ? "bg-red-500 text-white"
            : "bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white"
        }`}
      >
        <FaHeart className={`text-sm ${isInWishlist ? "fill-current" : ""}`} />
      </button>

      <img
        src={getImagePath(product.image)}
        alt={product.title}
        className="w-full h-48 object-contain bg-gray-100 p-4"
      />

      <button
        type="button"
        onClick={handleAddToCart}
        className="w-full bg-black text-white py-2 text-sm flex justify-center items-center gap-2 hover:bg-gray-800 transition-colors"
      >
        <FaCartShopping />
        Add To Cart
      </button>

      <div className="p-3 flex flex-col space-y-1 text-sm flex-grow">
        <p className="text-gray-800 font-medium line-clamp-2">
          {product.title}
        </p>
        <div className="flex space-x-2 items-center">
          <p className="text-red-600 font-semibold">${product.price}</p>
          {product.oldPrice && (
            <p className="text-gray-400 line-through">${product.oldPrice}</p>
          )}
        </div>

        {product.rating && (
          <div className="flex items-center space-x-1 text-xs text-yellow-400">
            {Array(5)
              .fill()
              .map((_, i) => (
                <BsStarFill key={i} />
              ))}
            <span className="ml-1 text-gray-500 text-[12px]">(65)</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
