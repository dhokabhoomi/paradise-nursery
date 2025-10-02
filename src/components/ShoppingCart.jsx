import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const ShoppingCart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(savedCart);
  }, []);

  const updateQuantity = (id, change) => {
    const updatedCart = cartItems
      .map((item) => {
        if (item.id === id) {
          const newQuantity = item.quantity + change;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <section className="cart-section">
          <h2 className="section-title">Shopping Cart</h2>
          <div className="cart-card">
            <h3 style={{ marginBottom: "1rem", fontSize: "1.3rem" }}>
              Total Cart Amount: $0
            </h3>
            <p style={{ marginBottom: "2rem", color: "#666" }}>
              Your cart is empty
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
              <Link to="/plants" className="btn">
                Continue Shopping
              </Link>
              <button className="btn btn-secondary">Checkout</button>
            </div>
          </div>
        </section>

        <div className="skills-network">
          © This is intended as a product safety project to alert consumers
          here.
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="cart-section">
        <h2 className="section-title">Shopping Cart</h2>

        <div className="cart-card">
          <div className="cart-header">Total Cart Amount: ${totalAmount}</div>

          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              {/* Plant Image and Details */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flex: 1,
                  gap: "1rem",
                }}
              >
                <div className="cart-item-image-container">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-image"
                      onError={(e) => {
                        // If image fails to load, show placeholder
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                  ) : null}
                  <div
                    className="cart-item-image-placeholder"
                    style={{ display: item.image ? "none" : "flex" }}
                  >
                    🌿
                  </div>
                </div>
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">${item.price} each</div>
                </div>
              </div>

              {/* Quantity Controls and Total */}
              <div
                style={{ display: "flex", alignItems: "center", gap: "2rem" }}
              >
                <div className="cart-item-quantity">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span className="quantity-number">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
                <div
                  className="cart-item-total"
                  style={{ minWidth: "100px", textAlign: "center" }}
                >
                  <div style={{ fontWeight: "bold", color: "#2d5016" }}>
                    ${item.price * item.quantity}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#666" }}>Total</div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="btn btn-secondary"
                  style={{ padding: "8px 16px", fontSize: "0.9rem" }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-total">Grand Total: ${totalAmount}</div>

          <div className="cart-actions">
            <Link to="/plants" className="btn btn-secondary">
              Continue Shopping
            </Link>
            <button className="btn" style={{ padding: "12px 30px" }}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </section>

      <div className="skills-network">
        © This is intended as a product safety project to alert consumers here.
      </div>
    </div>
  );
};

export default ShoppingCart;
