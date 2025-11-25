// src/components/CartItem.jsx
import React from "react";
import { useDispatch } from "react-redux";
import { increaseItem, decreaseItem, removeItem } from "../redux/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.name} className="cart-thumb" />
      <div className="cart-info">
        <h4>{item.name}</h4>
        <p>Unit price: ₹{item.price}</p>
        <div className="qty-controls">
          <button
            onClick={() => dispatch(decreaseItem(item.id))}
            className="small-btn"
          >
            −
          </button>
          <span className="qty">{item.qty}</span>
          <button
            onClick={() => dispatch(increaseItem(item.id))}
            className="small-btn"
          >
            +
          </button>
          <button
            onClick={() => dispatch(removeItem(item.id))}
            className="delete-btn"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
