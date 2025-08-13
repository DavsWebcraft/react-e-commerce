// src/pages/Cart.jsx
import React, { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { removeItem, setQty, applyCoupon } from "../redux/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((s) => s.cart.items);
  const coupon = useSelector((s) => s.cart.coupon);
  const discount = useSelector((s) => s.cart.discount);
  const [couponInput, setCouponInput] = useState("");
  const [localQuantities, setLocalQuantities] = useState(
    Object.fromEntries(items.map((it) => [it.id, it.qty]))
  );

  const subtotal = useMemo(
    () => items.reduce((sum, it) => sum + it.price * it.qty, 0),
    [items]
  );
  const shipping = subtotal > 0 ? 0 : 0;
  const discountAmount = discount ? subtotal * discount : 0;
  const total = subtotal - discountAmount + shipping;

  const handleRemove = (id) => dispatch(removeItem(id));

  const handleQtyChange = (id, value) => {
    const qty = Number(value);
    if (qty <= 0) return;
    setLocalQuantities((prev) => ({ ...prev, [id]: qty }));
  };

  const handleUpdateCart = () => {
    Object.entries(localQuantities).forEach(([id, qty]) => {
      dispatch(setQty({ id, qty }));
    });
  };

  const handleApplyCoupon = () => dispatch(applyCoupon(couponInput));

  const handleImageClick = (id) => {
    navigate(`/product/${id}`);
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
    <main className="min-h-screen bg-white">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20 lg:px-20 py-8 space-y-16">
        {" "}
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8">
          <Link to="/" className="text-gray-400 hover:underline">
            Home
          </Link>{" "}
          / <span className="text-black font-medium">Cart</span>
        </div>
        <div className="bg-white rounded shadow-sm">
          {/* Header - Hidden on mobile */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 items-center px-8 py-6 border-b border-gray-100 text-sm font-medium text-gray-600">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-2 text-right">Subtotal</div>
          </div>

          {/* Items */}
          <div className="space-y-4 md:space-y-6 px-4 md:px-8 py-8 text-black">
            {items.length === 0 && (
              <div className="py-12 text-center text-gray-500 text-black">
                Your cart is empty.
              </div>
            )}

            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-100 rounded p-4 md:p-6"
              >
                {/* Mobile Layout */}
                <div className="md:hidden space-y-4">
                  {/* Product Info */}
                  <div className="flex items-start gap-4">
                    <div className="relative flex-shrink-0">
                      <Link to={`/product/${item.id}`}>
                        <img
                          src={
                            getImagePath(item.image) ||
                            "/images/placeholder.png"
                          }
                          alt={item.title}
                          className="w-16 h-16 md:w-20 md:h-20 object-cover rounded cursor-pointer"
                        />
                      </Link>
                      <button
                        onClick={() => handleRemove(item.id)}
                        title="Remove"
                        className="absolute -top-2 -left-2 bg-red-600 text-white w-5 h-5 md:w-6 md:h-6 rounded-full text-xs flex items-center justify-center"
                      >
                        ×
                      </button>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium line-clamp-2">
                        {item.title}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        ${item.price}
                      </div>
                    </div>
                  </div>

                  {/* Quantity and Subtotal */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">Qty:</span>
                      <div className="flex items-center border rounded-md px-2">
                        <input
                          type="number"
                          min="1"
                          value={item.qty}
                          onChange={(e) =>
                            handleQtyChange(item.id, e.target.value)
                          }
                          className="w-12 text-center outline-none py-1 text-sm"
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        ${item.price * item.qty}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden md:grid md:grid-cols-12 gap-4 items-center">
                  <div className="col-span-6 flex items-center gap-4">
                    <div className="relative">
                      <Link to={`/product/${item.id}`}>
                        <img
                          src={
                            getImagePath(item.image) ||
                            "/images/placeholder.png"
                          }
                          alt={item.title}
                          className="w-20 h-20 object-cover rounded cursor-pointer"
                        />
                      </Link>
                      <button
                        onClick={() => handleRemove(item.id)}
                        title="Remove"
                        className="absolute -top-2 -left-2 bg-red-600 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center"
                      >
                        ×
                      </button>
                    </div>
                    <div>
                      <div className="text-sm font-medium">{item.title}</div>
                    </div>
                  </div>

                  <div className="col-span-2 text-center text-sm">
                    ${item.price}
                  </div>

                  <div className="col-span-2 flex items-center justify-center">
                    <div className="flex items-center border rounded-md px-3">
                      <input
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) =>
                          handleQtyChange(item.id, e.target.value)
                        }
                        className="w-16 text-center outline-none py-1"
                      />
                    </div>
                  </div>

                  <div className="col-span-2 text-right text-sm font-medium">
                    ${item.price * item.qty}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Buttons */}
        <div className="mt-3 flex flex-col sm:flex-row justify-between items-start gap-4 text-black">
          <Link
            to="/"
            className="px-6 py-3 border rounded text-sm shrink-0 w-full sm:w-auto text-center"
          >
            Return To Shop
          </Link>
          <button
            onClick={handleUpdateCart}
            className="px-6 py-3 border rounded text-sm shrink-0 w-full sm:w-auto"
          >
            Update Cart
          </button>
        </div>
        {/* Coupon + Summary */}
        <div className="mt-8 flex flex-col lg:flex-row justify-between items-start gap-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:w-auto">
            {/* 1. Coupon input field */}
            <input
              type="text"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              placeholder="Coupon code"
              className="border rounded w-full sm:w-64 px-4 py-2 text-sm text-black"
            />
            <button
              onClick={handleApplyCoupon}
              className="bg-red-500 text-white px-5 py-2 rounded text-sm w-full sm:w-auto"
            >
              Apply Coupon
            </button>
          </div>

          {/* 2. Cart summary */}
          <div className="w-full lg:w-1/3 border border-black rounded p-6">
            <h3 className="font-medium text-lg mb-4">Cart Total</h3>
            <div className="text-sm text-gray-600 space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-b py-2">
                <span>Shipping:</span>
                <span>
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between border-b py-2">
                  <span>Discount:</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between pt-3 font-semibold">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              className="mt-6 w-full bg-red-500 text-white py-3 rounded"
            >
              Proceeds to checkout
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
