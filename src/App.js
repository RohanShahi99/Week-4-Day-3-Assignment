import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './navbar';
import ProductList from './Productlist';
import Cart from './cart';
import SignIn from './signIn';
import CheckOut from './checkOut';
import { products } from './products';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [...products],
      cartCount: 0,
      sortOption: 'normal',
      fbUser: null
    };
  }

  handleFBLogin = (user) => {
    this.setState({ fbUser: user });
  };

  handleIncrement = (id) => {
    const updated = this.state.products.map(p =>
      p.id === id ? { ...p, value: p.value + 1 } : p
    );
    this.setState({
      products: updated,
      cartCount: updated.reduce((sum, p) => sum + p.value, 0)
    });
  };

  handleDecrement = (id) => {
    const updated = this.state.products.map(p =>
      p.id === id && p.value > 0 ? { ...p, value: p.value - 1 } : p
    );
    this.setState({
      products: updated,
      cartCount: updated.reduce((sum, p) => sum + p.value, 0)
    });
  };

  handleSortChange = (e) => {
    const sortOption = e.target.value;
    let sorted = [...this.state.products];

    switch (sortOption) {
      case 'lowest':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'highest':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'normal':
      default:
        sorted.sort((a, b) => a.id - b.id);
        break;
    }

    this.setState({ products: sorted, sortOption });
  };

  render() {
    const { products, cartCount, sortOption, fbUser } = this.state;
    const cartItems = products.filter(p => p.value > 0);

    return (
      <Router>
        <Navbar cartCount={cartCount} />
        <Routes>
          <Route
            path="/"
            element={
              <ProductList
                products={products}
                sortOption={sortOption}
                onSortChange={this.handleSortChange}
                onIncrement={this.handleIncrement}
                onDecrement={this.handleDecrement}
              />
            }
          />
          <Route
            path="/cart"
            element={<Cart cartItems={cartItems} />}
          />
          <Route
            path="/signin"
            element={<SignIn onFBLogin={this.handleFBLogin} />}
          />
          <Route
            path="/checkout"
            element={<CheckOut fbUser={fbUser} cartItems={cartItems} />}
          />
        </Routes>
      </Router>
    );
  }
}

export default App;