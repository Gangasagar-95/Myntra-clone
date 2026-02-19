// Categories.js
import React from "react";
import "./Categories.css";

function Categories() {
  const categories = [
    { name: "Men", url: "https://www.myntra.com/shop/men" },
    { name: "Women", url: "https://www.myntra.com/shop/women" },
    { name: "Kids", url: "https://www.myntra.com/shop/kids" },
    { name: "Beauty", url: "https://www.myntra.com/personal-care" },
    { name: "Home", url: "https://www.myntra.com/" }
  ];

  return (
    <div className="categories">
      {categories.map((cat, idx) => (
        <a href={cat.url} target="_blank" rel="noreferrer" key={idx}>
          <div className="category-card">{cat.name}</div>
        </a>
      ))}
    </div>
  );
}

export default Categories;
