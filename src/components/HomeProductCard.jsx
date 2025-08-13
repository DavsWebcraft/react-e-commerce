import React from "react";
import { FaCartShopping, FaHeart } from "react-icons/fa6";
import { BsStarFill } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { addItem as addItemAction } from "../redux/cartSlice";
import { addToWishlist, removeFromWishlist } from "../redux/wishlistSlice";
import { useNotification } from "../context/NotificationContext";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const HomeProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { showNotification } = useNotification();
  const user = useAuth();
  const navigate = useNavigate();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    
    if (!user) {
      navigate("/signup");
      return;
    }
    
    dispatch(
      addItemAction({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: 1,
      })
    );
    
    showNotification(`${product.title} added to cart!`, "success");
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    
    if (!user) {
      navigate("/signup");
      return;
    }
    
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
      showNotification(`${product.title} removed from wishlist!`, "success");
    } else {
      dispatch(addToWishlist({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      }));
      showNotification(`${product.title} added to wishlist!`, "success");
    }
  };

  // Helper function to fix image paths
  const getImagePath = (imagePath) => {
    if (!imagePath) return "/placeholder.png";
    // If it's already an absolute path, return as is
    if (imagePath.startsWith("/")) return imagePath;
    // If it's a relative path, make it absolute
    if (imagePath.startsWith("./")) {
      return imagePath.replace("./", "/");
    }
    return `/${imagePath}`;
  };

  return (
    <div className="bg-gray-50 rounded-lg p-3 shadow-sm relative group">
      {/* Wishlist Heart Icon */}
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
        className="w-full h-36 object-contain mx-auto"
      />
      <p className="text-sm font-semibold mb-1 line-clamp-2">{product.title}</p>
      
      {/* Add to Cart Button with Hover Effect */}
      <button
        onClick={handleAddToCart}
        className="w-full bg-red-600 text-white py-2 rounded-xl text-sm mt-2 hidden group-hover:block transition-all duration-200"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default HomeProductCard;
