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
          {/* Header */}
          <div className="grid grid-cols-12 gap-4 items-center px-8 py-6 border-b border-gray-100 text-sm font-medium text-gray-600">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-2 text-right">Subtotal</div>
          </div>

          {/* Items */}
          <div className="space-y-6 px-8 py-8 text-black">
            {items.length === 0 && (
              <div className="py-12 text-center text-gray-500 text-black">
                Your cart is empty.
              </div>
            )}

            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-4 items-center bg-white border border-gray-100 rounded p-6"
              >
                <div className="col-span-6 flex items-center gap-4">
                  <div className="relative">
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image || "/images/placeholder.png"}
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded cursor-pointer"
                        // onClick={() => navigate(`/product/${item.id}`)}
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
                      onChange={(e) => handleQtyChange(item.id, e.target.value)}
                      className="w-16 text-center outline-none py-1"
                    />
                  </div>
                </div>

                <div className="col-span-2 text-right text-sm font-medium">
                  ${item.price * item.qty}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Buttons */}
        <div className="mt-3 flex flex-row justify-between items-start text-black">
          <Link to="/" className="px-6 py-3 border rounded text-sm shrink-0">
            Return To Shop
          </Link>
          <button
            onClick={handleUpdateCart}
            className="px-6 py-3 border rounded text-sm shrink-0"
          >
            Update Cart
          </button>
        </div>
        {/* Coupon + Summary */}
        <div className="mt-8 flex flex-col lg:flex-row justify-between items-start gap-8">
          <div className="flex items-center gap-3">
            {/* 1. Coupon input field */}
            <input
              type="text"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              placeholder="Coupon code"
              className="border rounded w-64 px-4 py-2 text-sm text-black"
            />
            <button
              onClick={handleApplyCoupon}
              className="bg-red-500 text-white px-5 py-2 rounded text-sm"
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
