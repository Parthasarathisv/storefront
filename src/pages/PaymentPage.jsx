import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import "./PaymentPage.css";

const METHODS = [
  { id: "card", label: "Credit / Debit card" },
  { id: "upi", label: "UPI" },
  { id: "cod", label: "Cash on delivery" },
];

function formatCardNumber(value) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function PaymentPage() {
  const location = useLocation();
  const order = location.state?.order;

  const [method, setMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);
  const [error, setError] = useState("");

  // Someone landed here without an order in flight (e.g. direct link, refresh) - send them back to the cart.
  if (!order) {
    return <Navigate to="/cart" replace />;
  }

  function validate() {
    if (method === "card") {
      const digits = cardNumber.replace(/\s/g, "");
      if (digits.length !== 16) return "Enter a valid 16-digit card number.";
      if (!/^\d{2}\/\d{2}$/.test(expiry)) return "Enter expiry as MM/YY.";
      if (!/^\d{3,4}$/.test(cvv)) return "Enter a valid CVV.";
    }
    if (method === "upi") {
      if (!/^[\w.\-]+@[\w.\-]+$/.test(upiId)) return "Enter a valid UPI ID, like name@bank.";
    }
    return "";
  }

  function handlePay(e) {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setProcessing(true);
    // Simulated payment processing - swap for a real gateway call when one is wired up.
    setTimeout(() => {
      setProcessing(false);
      setPaid(true);
    }, 1400);
  }

  if (paid) {
    return (
      <div className="container payment-page">
        <div className="order-confirmation">
          <span className="order-confirmation__eyebrow">Payment successful</span>
          <h1>{order.order_name}</h1>
          <p>
            Total paid: <strong>₹{order.amount_total.toFixed(2)}</strong> ·{" "}
            {method === "cod" ? "Cash on delivery" : "Payment status:"}{" "}
            {method !== "cod" && <strong>Paid</strong>}
          </p>
          <p className="order-confirmation__note">
            This order is now in the system and will show up under Sales in
            the admin dashboard.
          </p>
          <Link to="/" className="btn btn-primary">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container payment-page">
      <h1>Payment</h1>

      <div className="payment-layout">
        <form className="payment-card" onSubmit={handlePay}>
          <div className="payment-methods">
            {METHODS.map((m) => (
              <label
                key={m.id}
                className={`payment-method${method === m.id ? " payment-method--active" : ""}`}
              >
                <input
                  type="radio"
                  name="payment-method"
                  value={m.id}
                  checked={method === m.id}
                  onChange={() => setMethod(m.id)}
                />
                {m.label}
              </label>
            ))}
          </div>

          {method === "card" && (
            <div className="payment-fields">
              <label className="payment-field">
                <span>Card number</span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                />
              </label>
              <div className="payment-field-row">
                <label className="payment-field">
                  <span>Expiry</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  />
                </label>
                <label className="payment-field">
                  <span>CVV</span>
                  <input
                    type="password"
                    inputMode="numeric"
                    placeholder="123"
                    maxLength={4}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  />
                </label>
              </div>
            </div>
          )}

          {method === "upi" && (
            <div className="payment-fields">
              <label className="payment-field">
                <span>UPI ID</span>
                <input
                  type="text"
                  placeholder="name@bank"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
              </label>
            </div>
          )}

          {method === "cod" && (
            <p className="payment-cod-note">
              Pay in cash when your order is delivered.
            </p>
          )}

          {error && <div className="form-error">{error}</div>}

          <button className="btn btn-primary payment-submit" type="submit" disabled={processing}>
            {processing
              ? "Processing…"
              : method === "cod"
              ? `Confirm order · ₹${order.amount_total.toFixed(2)}`
              : `Pay ₹${order.amount_total.toFixed(2)}`}
          </button>
        </form>

        <aside className="payment-summary">
          <h2>Order summary</h2>
          <dl>
            <div className="payment-summary__row">
              <dt>Order</dt>
              <dd>{order.order_name}</dd>
            </div>
            <div className="payment-summary__row">
              <dt>Status</dt>
              <dd>{order.state}</dd>
            </div>
          </dl>
          <div className="payment-summary__total">
            <span>Total due</span>
            <span>₹{order.amount_total.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
