import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "./Header.css";

export default function Header() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}`}>
      <div className="container header__inner">
        <Link to="/" className="header__brand">
          <span className="header__brand-mark">SHA</span>
          <span className="header__brand-name">Samsung Home Appliances</span>
        </Link>

        <nav className="header__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `header__link${isActive ? " header__link--active" : ""}`
            }
          >
            Shop
          </NavLink>

          <Link to="/cart" className="header__cart">
            Cart
            {totalItems > 0 && <span className="header__cart-count">{totalItems}</span>}
          </Link>

          {user ? (
            <div className="header__user">
              <span className="header__user-name">{user.full_name || user.email}</span>
              <button className="btn btn-secondary" onClick={logout}>
                Log out
              </button>
            </div>
          ) : (
            <div className="header__auth-links">
              <Link to="/login" className="btn btn-secondary">
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary">
                Sign up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
