import React, { useState } from "react";
import { Modal } from "react-bootstrap";

function DisplayProducts({ products, onIncrement, onDecrement }) {
  const [show, setShow] = useState(false);
  const [showImge, setShowImge] = useState({});

  const handleClose = () => setShow(false);
  const handleShow = (product) => {
    setShow(true);
    setShowImge(product);
  };

  if (!products) return <div>Loading products...</div>;

  return (
    <div style={{ padding: "10px", maxWidth: "800px" }}>
      <table className="table table-bordered">
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td style={{ width: "250px", verticalAlign: "middle" }}>
                {/* Product name + price displayed inline */}
                <div className="fw-bold mb-2">
                  {product.desc}{" "}
                  <span style={{ color: "#00bcd4", fontWeight: "bold" }}>
                    ${product.price}
                  </span>
                </div>
                <img
                  src={product.image}
                  alt={product.desc}
                  width="100"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleShow(product)}
                />
              </td>

              <td style={{ verticalAlign: "middle" }}>
                <button
                  className="btn btn-outline-secondary me-2"
                  onClick={() => onIncrement(product.id)}
                >
                  ⊕
                </button>
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => onDecrement(product.id)}
                >
                  ⊖
                </button>
              </td>

              <td style={{ verticalAlign: "middle" }}>
                <small className="d-block text-muted">Quantity</small>
                <input
                  type="text"
                  className="form-control text-center"
                  style={{ width: "60px" }}
                  readOnly
                  value={product.value}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{showImge.desc}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          <img src={showImge.image} alt={showImge.desc} className="img-fluid" />
          <p className="mt-3"><strong>Ratings:</strong> {showImge.ratings}/5</p>
          <p><strong>Price:</strong> ${showImge.price}</p>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default DisplayProducts;