// src/pages/Cart.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectTotalQuantity,
  selectTotalPrice,
  clearCart,
} from "../redux/cartSlice";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalQty = useSelector(selectTotalQuantity);
  const totalPrice = useSelector(selectTotalPrice);

  function handleCheckout() {
    // Clear the cart first
    dispatch(clearCart());

    // Show message
    alert("Checkout — Coming Soon");

    // Optional: navigate back to products (uncomment if you want automatic redirect)
    // navigate('/products')
  }

  return (
    <div className="page cart-page">
      <h2>Shopping Cart</h2>

      <div className="cart-summary">
        <p>
          <strong>Total items:</strong> {totalQty}
        </p>
        <p>
          <strong>Total cost:</strong> ₹{totalPrice}
        </p>
      </div>

      <div className="cart-list">
        {items.length === 0 ? (
          <p>
            Your cart is empty. <Link to="/products">Continue shopping</Link>
          </p>
        ) : (
          items.map((it) => <CartItem key={it.id} item={it} />)
        )}
      </div>

      <div className="cart-actions">
        <button onClick={handleCheckout} className="btn">
          Checkout
        </button>
        <Link to="/products" className="btn btn-secondary">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default Cart;
