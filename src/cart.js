import React, { Component } from 'react';
import { useNavigate } from 'react-router-dom';

// Wrapper to inject navigate into class component
function CartWrapper(props) {
  const navigate = useNavigate();
  return <Cart {...props} navigate={navigate} />;
}

class Cart extends Component {
  render() {
    const { cartItems, navigate } = this.props;
    const total = cartItems.reduce((sum, item) => sum + item.price * item.value, 0);

    return (
      <div className="cart-container">
        <h2>Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty. <a href="/">Continue shopping</a></p>
        ) : (
          <>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map(item => (
                  <tr key={item.id}>
                    <td>{item.desc}</td>
                    <td>${item.price}</td>
                    <td>{item.value}</td>
                    <td>${item.price * item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="cart-total">
              Total: <strong>${total}</strong>
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
              <button
                className="btn btn-outline-secondary"
                onClick={() => navigate('/')}
              >
                ← Continue Shopping
              </button>
              <button
                className="btn btn-success"
                onClick={() => navigate('/signin')}
              >
                Proceed to Checkout →
              </button>
            </div>
          </>
        )}
      </div>
    );
  }
}

export default CartWrapper;