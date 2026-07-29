import { useEffect, useMemo, useState } from "react";
import { api } from "../api";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import ProductCard from "../components/ProductCard";
import "./ProductsPage.css";

const POLL_INTERVAL_MS = 30000;

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("name");
  const [category, setCategory] = useState("all");
  const { addItem } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    let cancelled = false;

    function load(isBackground = false) {
      api
        .products()
        .then((data) => {
          if (cancelled) return;
          setProducts(data);
          if (!isBackground) setStatus("ready");
        })
        .catch(() => {
          if (!cancelled && !isBackground) setStatus("error");
        });
    }

    load(false);
    const interval = setInterval(() => load(true), POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const categories = useMemo(() => {
    const names = new Set(products.map((p) => p.category_name).filter(Boolean));
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products;

    if (category !== "all") {
      list = list.filter((p) => p.category_name === category);
    }
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.default_code && p.default_code.toLowerCase().includes(q))
      );
    }

    const sorted = [...list];
    if (sort === "price_asc") sorted.sort((a, b) => a.list_price - b.list_price);
    else if (sort === "price_desc") sorted.sort((a, b) => b.list_price - a.list_price);
    else sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [products, query, sort, category]);

  function handleAddToCart(product, qty) {
    addItem(product, qty);
    showToast(`Added ${qty} × ${product.name} to cart`);
  }

  return (
    <div className="products-page">
      <section className="products-hero">
        <div className="container products-hero__inner">
          <div className="products-hero__copy">
            <h1>Find the right appliance for your home</h1>
            <p className="products-hero__tagline">
              Browse genuine Samsung appliances with live pricing and stock.
            </p>
          </div>
        </div>
      </section>

      <div className="container">
        {status === "ready" && products.length > 0 && (
          <div className="products-toolbar">
            <input
              type="search"
              className="products-search"
              placeholder="Search by name or SKU…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
            {categories.length > 0 && (
              <select
                className="products-filter"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="all">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}
            <select
              className="products-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="name">Name (A–Z)</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        )}

        {status === "loading" && (
          <div className="products-grid">
            {[1, 2, 3, 4].map((i) => (
              <div className="product-skeleton" key={i}>
                <div className="product-skeleton__image" />
                <div className="product-skeleton__line product-skeleton__line--wide" />
                <div className="product-skeleton__line product-skeleton__line--narrow" />
                <div className="product-skeleton__line product-skeleton__line--price" />
              </div>
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="status-panel">
            <h2>Couldn't load products</h2>
            <p>Check that the store's backend is running, then refresh.</p>
          </div>
        )}

        {status === "ready" && products.length === 0 && (
          <div className="status-panel">
            <h2>No products available yet</h2>
            <p>Check back soon.</p>
          </div>
        )}

        {status === "ready" && products.length > 0 && visibleProducts.length === 0 && (
          <div className="status-panel">
            <h2>No matches</h2>
            <p>Try a different search term or category.</p>
          </div>
        )}

        {status === "ready" && visibleProducts.length > 0 && (
          <div className="products-grid">
            {visibleProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
