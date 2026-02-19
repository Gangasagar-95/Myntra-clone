// Products.js
import React from "react";
import "./Products.css";

function Products() {
  const products = Array.from({ length: 8 }).map((_, idx) => ({
    id: idx,
    image: `https://via.placeholder.com/200?text=Product+${idx+1}`,
    title: `Product ${idx+1}`,
    price: Math.floor(Math.random() * 2000 + 500)
  }));

  return (
    <div className="products-section">
      <h2>BEST SELLERS</h2>
      <div className="products-container">
        {products.map((prod) => (
          <div className="product-card" key={prod.id}>
            <img src={prod.image} alt={prod.title} />
            <h4>{prod.title}</h4>
            <p>₹{prod.price}</p>
            <button>Add to Bag</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
