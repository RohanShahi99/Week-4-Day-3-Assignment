import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignIn({ onFBLogin }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Regular login handler (optional — just navigates for now)
  const handleLogin = () => {
    if (name && email) {
      onFBLogin({ name, picture: { data: { url: "" } } });
      navigate("/checkout");
    }
  };

  // Simulate Facebook OAuth login
  const handleFBLogin = () => {
    // In a real app you would call window.FB.login() here.
    // For this classroom assignment we simulate a successful FB response.
    const mockFBUser = {
      name: "Rich West",
      picture: {
        data: {
          url: "https://graph.facebook.com/picture?type=square",
        },
      },
    };
    onFBLogin(mockFBUser);
    navigate("/checkout");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      {/* Card-style container matching the assignment screenshot */}
      <div className="card" style={{ maxWidth: "500px" }}>
        <div className="card-header" style={{ backgroundColor: "#f5f5f5" }}>
          <h5 className="mb-0">Sign In</h5>
        </div>
        <div className="card-body">
          <p>Please login using one of the following:</p>

          {/* Name / Email form */}
          <div style={{ display: "inline-block", marginBottom: "20px" }}>
            <div style={{ marginBottom: "6px" }}>
              <label style={{ fontSize: "12px" }}>Name:</label>
              <br />
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ padding: "2px 6px" }}
              />
            </div>
            <div style={{ marginBottom: "8px" }}>
              <label style={{ fontSize: "12px" }}>Email:</label>
              <br />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ padding: "2px 6px" }}
              />
            </div>
            <button
              className="btn btn-success btn-sm"
              onClick={handleLogin}
            >
              Login
            </button>
          </div>

          <br />

          {/* Facebook OAuth button */}
          <button
            className="btn btn-primary btn-sm"
            onClick={handleFBLogin}
            style={{ backgroundColor: "#3b5998", borderColor: "#3b5998" }}
          >
            <strong>f</strong> &nbsp;LOGIN WITH FACEBOOK
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignIn;