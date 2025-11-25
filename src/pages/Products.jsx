// src/pages/Products.jsx
import React, { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <div className="page products-page">
      <h2>Products</h2>

      <div className="filters">
        <button
          className={`filter-btn ${filter === "All" ? "active" : ""}`}
          onClick={() => setFilter("All")}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Products;
