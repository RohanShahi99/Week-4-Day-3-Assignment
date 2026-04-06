import React, { Component } from 'react';

class ProductItem extends Component {
  render() {
    const { product, onIncrement, onDecrement } = this.props;
    const { id, image, desc, price, value } = product;

    return (
      <div className="product-item">
        <div className="product-info">
          <span className="product-name">{desc}</span>
          <span className="product-price">${price}</span>
        </div>
        <div className="product-controls">
          <img src={image} alt={desc} className="product-image" />
          <div className="quantity-controls">
            <button className="qty-btn" onClick={() => onIncrement(id)}>
              <i className="fas fa-plus-circle"></i>
            </button>
            <button className="qty-btn" onClick={() => onDecrement(id)}>
              <i className="fas fa-minus-circle"></i>
            </button>
            <div className="quantity-box">
              <span className="qty-label">Quantity</span>
              <input type="text" readOnly value={value} className="qty-input" />
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ProductItem;