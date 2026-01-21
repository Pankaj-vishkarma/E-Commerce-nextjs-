"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";

export default function CartClient() {
  const { cartItems, removeFromCart } = useCart();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const shipping = subtotal > 0 ? 99 : 0;
  const total = subtotal + shipping;

  /* EMPTY CART */
  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container empty-cart">
          <h1>Your cart is empty</h1>
          <p>Looks like you haven’t added anything yet.</p>
          <Link href="/products" className="btn">
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container cart-layout">
        {/* LEFT – CART ITEMS */}
        <div>
          <h1 style={{ marginBottom: "20px" }}>Shopping Cart</h1>

          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <Image
                src={item.image}
                alt={item.title}
                width={100}
                height={100}
                style={{ borderRadius: "8px" }}
              />

              <div className="cart-item-info">
                <h3>{item.title}</h3>

                <p className="cart-price">
                  ₹{item.price} × {item.qty}
                </p>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT – ORDER SUMMARY */}
        <div className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>₹{shipping}</span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <p className="summary-note">
            Secure checkout • Fast delivery
          </p>

          <Link href="/checkout" className="btn checkout-btn">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </section>
  );
}
