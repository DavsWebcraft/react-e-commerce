import React from "react";
import { FaCartShopping, FaHeart } from "react-icons/fa6";
import { BsStarFill, BsStar, BsStarHalf } from "react-icons/bs";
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
  const cartItems = useSelector((state) => state.cart.items);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);
  const isInCart = cartItems.some((item) => item.id === product.id);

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

  const handleProductClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleCheckout = (e) => {
    e.stopPropagation();
    navigate("/cart");
  };

  // Helper function to fix image paths
  const getImagePath = (imagePath) => {
    if (!imagePath) return "/placeholder.png";

    if (imagePath.startsWith("/")) return imagePath;

    if (imagePath.startsWith("./")) {
      return imagePath.replace("./", "/");
    }
    return `/${imagePath}`;
  };

  // Helper function to render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    // Add filled stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <BsStarFill key={`filled-${i}`} className="text-yellow-500 text-sm" />
      );
    }

    // Add half star if needed (for ratings like 3.5, 4.7, etc.)
    if (hasHalfStar) {
      stars.push(<BsStarHalf key="half" className="text-yellow-500 text-sm" />);
    }

    // Add empty stars to complete 5 stars
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <BsStar key={`empty-${i}`} className="text-gray-300 text-sm" />
      );
    }

    return stars;
  };

  return (
    <div
      className="bg-gray-50 rounded-lg p-3 shadow-sm relative group hover:shadow-md transition-all duration-200 cursor-pointer"
      onClick={handleProductClick}
    >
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

      <div className="mt-3 space-y-2">
        <p className="text-sm font-semibold line-clamp-2">{product.title}</p>

        {/* Rating and Reviews */}
        <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
          <div className="flex items-center gap-0.5 order-1 mr-1">
            {renderStars(product.rating)}
          </div>
          <span className="text-sm text-gray-600">{product.rating}</span>
          <span className="text-xs text-gray-500 w-full md:w-auto order-2 md:order-2">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price Section */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-black">${product.price}</span>
          {product.oldPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>

        {/* Add to Cart/Checkout Button - Hidden by default, shows on hover */}
        <button
          onClick={isInCart ? handleCheckout : handleAddToCart}
          className={`w-full py-2 rounded-xl text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 ${
            isInCart
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
        >
          {isInCart ? "Checkout" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default HomeProductCard;
