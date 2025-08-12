// src/components/ProductCard.jsx
import React from "react";
import { FaCartShopping, FaTrash, FaEye } from "react-icons/fa6";
import { BsStarFill } from "react-icons/bs";
import { useDispatch } from "react-redux";
import { addItem as addItemAction } from "../redux/cartSlice";

const ProductCard = ({ product, isWishlist, isRecommended }) => {
  const dispatch = useDispatch();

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
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div className="flex flex-col rounded-lg overflow-hidden relative bg-white min-w-[190px]">
        {(product.discount || product.badge) && (
          <span
            className={`absolute top-2 left-2 text-white text-xs px-2 py-1 rounded-sm ${
              product.discount ? "bg-red-500" : "bg-green-500"
            }`}
          >
            {product.discount || product.badge}
          </span>
        )}

        {isRecommended && (
          <FaEye className="absolute top-2 right-2 text-gray-600 text-sm cursor-pointer" />
        )}
        {isWishlist && (
          <FaTrash className="absolute top-2 right-2 text-gray-600 text-sm cursor-pointer" />
        )}

        <img
          src={product.image}
          alt={product.title}
          className="w-full h-35 px-5 pb-3 object-contain bg-gray-100"
        />

        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full bg-black text-white py-2 text-sm flex justify-center items-center gap-2 hover:bg-gray-800"
        >
          <FaCartShopping />
          Add To Cart
        </button>

        <div className="p-3 flex flex-col space-y-1 text-sm flex-grow">
          <p className="text-gray-800 font-medium">{product.title}</p>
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
    </div>
  );
};

export default ProductCard;
