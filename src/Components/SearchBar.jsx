import React, { useState } from "react";

// Sample product data
const products = [
  { id: 1, name: "Apple iPhone 14" },
  { id: 2, name: "Samsung Galaxy S22" },
  { id: 3, name: "Google Pixel 7" },
  { id: 4, name: "OnePlus 11" },
];

const ProductSearch = () => {
  // Filter products based on search query
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>Product Search</h2>
      <input
        type='text'
        placeholder='Search for a product...'
        className='form_input'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <li key={product.id}>{product.name}</li>
          ))
        ) : (
          <li>No products found.</li>
        )}
      </ul>
    </div>
  );
};

export default ProductSearch;
