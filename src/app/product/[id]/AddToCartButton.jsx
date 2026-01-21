"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }) {
  const { cartItems, addToCart, removeFromCart } = useCart();

  // Check if product already in cart
  const cartItem = cartItems.find(
    (item) => item.id === product.id
  );

  // If NOT in cart → show Add to Cart
  if (!cartItem) {
    return (
      <button
        className="btn"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    );
  }

  // If IN cart → show quantity controls
  return (
    <div className="qty-control">
      <button
        className="qty-btn"
        onClick={() => removeFromCart(product.id)}
      >
        −
      </button>

      <span className="qty-count">
        {cartItem.qty}
      </span>

      <button
        className="qty-btn"
        onClick={() => addToCart(product)}
      >
        +
      </button>
    </div>
  );
}
