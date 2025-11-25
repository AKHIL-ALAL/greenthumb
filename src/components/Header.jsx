// src/components/Header.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectTotalQuantity } from "../redux/cartSlice";
import { FaShoppingCart } from "react-icons/fa";

const Header = () => {
  const total = useSelector(selectTotalQuantity);

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="brand">
          GreenThumb
        </Link>
      </div>

      <nav className="header-nav">
        <NavLink to="/products" className="nav-link">
          Products
        </NavLink>
        <NavLink to="/cart" className="nav-link">
          Cart
        </NavLink>
      </nav>

      <div className="header-right">
        <Link to="/cart" className="cart-link" title="Go to cart">
          <FaShoppingCart size={18} />
          <span className="cart-badge">{total}</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
