"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { SITE_NAME } from "@/config/site";

export default function Header() {
  const router = useRouter();
  const { cartItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  const [query, setQuery] = useState("");
  const [showMenu, setShowMenu] = useState(false);

  /* Cart count */
  const cartCount = cartItems.reduce(
    (total, item) => total + item.qty,
    0
  );

  /* Search submit */
  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    router.push(`/products?search=${encodeURIComponent(query)}`);
    setQuery("");
  };

  /* Logout */
  const handleLogout = () => {
    logout();
    setShowMenu(false);
    router.push("/");
  };

  return (
    <header className="header">
      <div className="container header-inner">
        {/* LOGO */}
        <Link href="/" className="logo">
          {SITE_NAME}
        </Link>

        {/* SEARCH */}
        <form className="header-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for products, brands and more"
            aria-label="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              style={{
                position: "absolute",
                right: "14px",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
                color: "#6b7280",
              }}
            >
              ×
            </button>
          )}
        </form>

        {/* NAV */}
        <nav className="nav">
          <Link href="/products">Products</Link>

          <Link href="/cart" className="cart-link">
            🛒 Cart
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </Link>

          {/* AUTH ICON */}
          {!isAuthenticated ? (
            <Link href="/login" className="btn-outline">
              Login
            </Link>
          ) : (
            <div style={{ position: "relative" }}>
              {/* PROFILE ICON */}
              <button
                type="button"
                aria-label="Account menu"
                onClick={() => setShowMenu((v) => !v)}
                style={{
                  background: "none",
                  border: "1px solid #e5e7eb",
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                👤
              </button>

              {/* DROPDOWN */}
              {showMenu && (
                <div
                  style={{
                    position: "absolute",
                    top: "110%",
                    right: 0,
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "10px",
                    minWidth: "180px",
                    boxShadow:
                      "0 12px 24px rgba(0,0,0,0.1)",
                    zIndex: 100,
                  }}
                >
                  <div
                    style={{
                      padding: "12px 14px",
                      borderBottom: "1px solid #e5e7eb",
                      fontSize: "14px",
                    }}
                  >
                    Hello, <strong>{user.name}</strong>
                  </div>

                  <Link
                    href="/profile"
                    onClick={() => setShowMenu(false)}
                    style={{
                      display: "block",
                      padding: "10px 14px",
                    }}
                  >
                    My Profile
                  </Link>

                  <Link
                    href="/orders"
                    onClick={() => setShowMenu(false)}
                    style={{
                      display: "block",
                      padding: "10px 14px",
                    }}
                  >
                    My Orders
                  </Link>

                  <button
                    onClick={handleLogout}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "10px 14px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#dc2626",
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
