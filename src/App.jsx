// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Landing from "./components/Landing";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* This header must show on all pages */}
      <Header />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
