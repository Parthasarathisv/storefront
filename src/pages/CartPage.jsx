import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import "./CartPage.css";

export default function CartPage() {
  const { items, updateQty, removeItem, clearCart, totalPrice } = useCart();
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  async function handlePlaceOrder() {
    setError("");
    setPlacing(true);
    try {
      const lines = items.map((i) => ({ product_id: i.product.id, qty: i.qty }));
      const order = await api.createOrder(lines, null, token);
      clearCart();
      navigate("/payment", { state: { order } });
    } catch (err) {
      setError(err.message || "Couldn't place the order.");
      setPlacing(false);
    }
  }

  return (
    <div className="container cart-page">
      <h1>Your cart</h1>

      {items.length === 0 ? (
        <div className="status-panel">
          <h2>Your cart is empty</h2>
          <p>
            <Link to="/">Browse products</Link> to add something.
          </p>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map(({ product, qty }) => (
              <div className="cart-row" key={product.id}>
                <div className="cart-row__info">
                  <span className="cart-row__name">{product.name}</span>
                  {product.default_code && (
                    <span className="cart-row__code">{product.default_code}</span>
                  )}
                </div>
                <div className="cart-row__qty">
                  <button onClick={() => updateQty(product.id, qty - 1)} aria-label="Decrease quantity">
                    −
                  </button>
                  <span>{qty}</span>
                  <button onClick={() => updateQty(product.id, qty + 1)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
                <span className="cart-row__price">
                  ₹{(product.list_price * qty).toFixed(2)}
                </span>
                <button className="btn-danger-text" onClick={() => removeItem(product.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <span>Total</span>
            <span className="cart-summary__total">₹{totalPrice.toFixed(2)}</span>
          </div>

          {error && <div className="form-error">{error}</div>}

          {user ? (
            <button className="btn btn-primary" onClick={handlePlaceOrder} disabled={placing}>
              {placing ? "Placing order…" : "Proceed to payment"}
            </button>
          ) : (
            <div className="cart-login-prompt">
              <p>Log in to place your order.</p>
              <button className="btn btn-primary" onClick={() => navigate("/login")}>
                Log in to checkout
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
