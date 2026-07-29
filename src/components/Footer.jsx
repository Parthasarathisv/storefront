import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import "./Footer.css";

export default function Footer() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .products()
      .then((data) => {
        if (cancelled) return;
        const categories = new Set(data.map((p) => p.category_name).filter(Boolean));
        setStats({ products: data.length, categories: categories.size });
      })
      .catch(() => {
        // footer stats are a nice-to-have, fail silently
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__col--brand">
          <div className="footer__brand">
            <span className="footer__brand-mark">SHA</span>
            <span className="footer__brand-name">Samsung Home Appliances</span>
          </div>
          <p className="footer__tagline">
            A storefront connected directly to our own inventory and order
            systems.
          </p>
          {stats && (
            <p className="footer__stats">
              {stats.products} product{stats.products !== 1 ? "s" : ""}
              {stats.categories > 0 &&
                ` across ${stats.categories} categor${stats.categories !== 1 ? "ies" : "y"}`}
            </p>
          )}
        </div>

        <div className="footer__col">
          <h4>Shop</h4>
          <Link to="/">All products</Link>
          <Link to="/cart">Cart</Link>
        </div>

        <div className="footer__col">
          <h4>Account</h4>
          <Link to="/login">Log in</Link>
          <Link to="/register">Sign up</Link>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Samsung Home Appliances</span>
      </div>
    </footer>
  );
}
