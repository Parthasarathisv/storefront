import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container">
      <div className="status-panel">
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 13,
            color: "var(--color-ink-faint)",
            display: "block",
            marginBottom: 8,
          }}
        >
          ERROR 404
        </span>
        <h2>Page not found</h2>
        <p>
          <Link to="/">Back to the shop</Link>
        </p>
      </div>
    </div>
  );
}
