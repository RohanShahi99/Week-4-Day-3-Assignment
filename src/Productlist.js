import React from 'react';
import DisplayProducts from './displayProducts';

// Destructure props correctly from App.js
const ProductList = ({ products, sortOption, onSortChange, onIncrement, onDecrement }) => {
  return (
    <div className="container mt-3">
      {/* Sorting UI */}
      <div className="mb-3">
        <label className="fw-bold me-2">Sort Price By:</label>
        <select 
          className="form-select d-inline-block w-auto" 
          value={sortOption} 
          onChange={onSortChange}
        >
          <option value="normal">Normal</option>
          <option value="lowest">Lowest</option>
          <option value="highest">Highest</option>
        </select>
      </div>

      {/* CRITICAL: Pass products and handlers down to DisplayProducts */}
      <DisplayProducts 
        products={products} 
        onIncrement={onIncrement} 
        onDecrement={onDecrement} 
      />
    </div>
  );
};

export default ProductList;