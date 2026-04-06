import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class Navbar extends Component {
  render() {
    const { cartCount } = this.props;
    return (
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          Shop 2 <span className="react-icon">&#x2697;</span>eact
        </Link>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/signin" className="cart-link">
            <i className="fas fa-user"></i> Sign In
          </Link>
          <Link to="/cart" className="cart-link">
            <i className="fas fa-shopping-cart"></i> {cartCount} items
          </Link>
        </div>
      </nav>
    );
  }
}

export default Navbar;