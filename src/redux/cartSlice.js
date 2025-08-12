// src/features/cart/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [
    // sample shape (you may remove sample items)
    // { id: 'p1', title: 'LCD Monitor', price: 650, qty: 1, image: '/images/monitor.jpg' }
  ],
  coupon: null,
  discount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...item, qty: 1 });
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    setQty(state, action) {
      const { id, qty } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) item.qty = Math.max(0, qty);
    },
    clearCart(state) {
      state.items = [];
      state.coupon = null;
      state.discount = 0;
    },
    applyCoupon(state, action) {
      const code = action.payload?.trim().toUpperCase();
      // Example: SIMPLE logic
      if (code === "SAVE10") {
        state.coupon = code;
        state.discount = 0.1; // 10%
      } else if (code === "SHIPFREE") {
        state.coupon = code;
        state.discount = 0; // shipping handled in UI
      } else {
        state.coupon = null;
        state.discount = 0;
      }
    },
  },
});

export const { addItem, removeItem, setQty, clearCart, applyCoupon } =
  cartSlice.actions;
export default cartSlice.reducer;
