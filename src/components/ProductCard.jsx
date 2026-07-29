import { useEffect, useState } from "react";
import ProductPlaceholder from "./ProductPlaceholder";
import "./ProductCard.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function ProductCard({ product, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const [imageFailed, setImageFailed] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);
  const outOfStock = product.qty_available <= 0;

  useEffect(() => {
    let objectUrl;
    let cancelled = false;

    // Fetch (not a plain <img src>) so we can send the
    // ngrok-skip-browser-warning header - without it, a device that's never
    // hit the tunnel URL before gets ngrok's HTML warning page instead of
    // the image bytes. Harmless / unnecessary once this isn't behind ngrok.
    fetch(`${API_BASE}/products/${product.id}/image`, {
      headers: { "ngrok-skip-browser-warning": "true" },
    })
      .then((res) => {
        if (!res.ok) throw new Error("no image");
        return res.blob();
      })
      .then((blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setImageSrc(objectUrl);
      })
      .catch(() => {
        if (!cancelled) setImageFailed(true);
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [product.id]);

  return (
    <div className="product-card">
      {imageFailed || !imageSrc ? (
        <div className="product-card__image product-card__image--placeholder">
          <ProductPlaceholder />
        </div>
      ) : (
        <img
          className="product-card__image"
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}

      <div className="product-card__body">
        {product.default_code && (
          <span className="product-card__code">{product.default_code}</span>
        )}
        <h3 className="product-card__name">{product.name}</h3>
        {product.category_name && (
          <span className="product-card__category">{product.category_name}</span>
        )}
        {product.description_sale && (
          <p className="product-card__desc">{product.description_sale}</p>
        )}
      </div>

      <div className="product-card__footer">
        <span className="product-card__price">
          ₹{product.list_price.toFixed(2)}
        </span>

        <div className="product-card__actions">
          <div className="product-card__qty">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={outOfStock}
            >
              −
            </button>
            <span>{qty}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((q) => q + 1)}
              disabled={outOfStock}
            >
              +
            </button>
          </div>
          <button
            className="btn btn-primary"
            disabled={outOfStock}
            onClick={() => onAddToCart(product, qty)}
          >
            {outOfStock ? "Unavailable" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
