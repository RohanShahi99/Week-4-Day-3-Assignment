import React from "react";
import { useNavigate } from "react-router-dom";

function CheckOut({ fbUser, cartItems = [] }) {
  const navigate = useNavigate();
  const total = cartItems.reduce((sum, item) => sum + item.price * item.value, 0);

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>

      {/* Order Summary */}
      {cartItems.length > 0 && (
        <div className="card mb-4">
          <div className="card-header" style={{ backgroundColor: "#f5f5f5" }}>
            <h5 className="mb-0">Order Summary</h5>
          </div>
          <div className="card-body p-0">
            <table className="table table-bordered mb-0">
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
          </div>
          <div className="card-footer text-end fw-bold">
            Total: ${total}
          </div>
        </div>
      )}

      {/* Sign In / Welcome Card */}
      <div className="card" style={{ maxWidth: "500px" }}>
        <div className="card-header" style={{ backgroundColor: "#f5f5f5" }}>
          <h5 className="mb-0">Check Out</h5>
        </div>
        <div className="card-body">
          {fbUser ? (
            <>
              <p style={{ color: "#00bcd4" }}>
                {fbUser.picture?.data?.url ? (
                  <img
                    src={fbUser.picture.data.url}
                    alt="profile"
                    width="30"
                    style={{ borderRadius: "50%", marginRight: "8px" }}
                  />
                ) : (
                  <span style={{ marginRight: "8px" }}>🧍</span>
                )}
                <strong>Welcome, {fbUser.name}!</strong>
              </p>
              <p style={{ fontSize: "14px", color: "#555" }}>
                You're signed in and ready to place your order.
              </p>
              <button
                className="btn btn-success mt-2"
                onClick={() => alert(`Order placed! Thank you, ${fbUser.name}.`)}
              >
                ✓ Place Order
              </button>
            </>
          ) : (
            <>
              <p style={{ color: "#555", marginBottom: "16px" }}>
                Please sign in to complete your purchase.
              </p>
              <button
                className="btn btn-primary"
                onClick={() => navigate('/signin')}
                style={{ backgroundColor: "#00bcd4", borderColor: "#00bcd4" }}
              >
                Sign In to Continue
              </button>
              <span style={{ margin: "0 10px", color: "#aaa" }}>or</span>
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => navigate('/')}
              >
                ← Back to Shop
              </button>
            </>
          )}
        </div>
      </div>

    </div>
  );
}

export default CheckOut;