// src/redux/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {}, // keyed by product id: { id, name, price, thumbnail, qty }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const p = action.payload;
      if (state.items[p.id]) return;
      state.items[p.id] = { ...p, qty: 1 };
    },
    increaseItem: (state, action) => {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
    },
    decreaseItem: (state, action) => {
      const id = action.payload;
      if (!state.items[id]) return;
      state.items[id].qty -= 1;
      if (state.items[id].qty <= 0) delete state.items[id];
    },
    removeItem: (state, action) => {
      const id = action.payload;
      delete state.items[id];
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const { addItem, increaseItem, decreaseItem, removeItem, clearCart } =
  cartSlice.actions;

// Selectors
export const selectCartItems = (state) => Object.values(state.cart.items);
export const selectTotalQuantity = (state) =>
  Object.values(state.cart.items).reduce((s, i) => s + i.qty, 0);
export const selectTotalPrice = (state) =>
  Object.values(state.cart.items).reduce((s, i) => s + i.qty * i.price, 0);

export default cartSlice.reducer;
