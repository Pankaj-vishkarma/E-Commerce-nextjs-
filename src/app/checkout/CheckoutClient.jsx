"use client";

import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrderContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutClient() {
  const router = useRouter();
  const { cartItems, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { user } = useAuth();

  const [paymentMode, setPaymentMode] = useState("COD");
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    address: "",
    city: "",
    pincode: "",
  });

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const shipping = subtotal > 0 ? 99 : 0;
  const total = subtotal + shipping;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlaceOrder = () => {
    if (!user) {
      router.push("/login");
      return;
    }

    if (Object.values(form).some((v) => !v)) {
      alert("Please fill all address details");
      return;
    }

    placeOrder({
      user,
      cartItems,
      totalAmount: total,
      address: form,
      paymentMode,
    });

    clearCart();
    router.push("/order-success");
  };

  /* EMPTY CART GUARD */
  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container empty-cart">
          <h1>Checkout</h1>
          <p>Your cart is empty.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container checkout-layout">
        {/* LEFT – ADDRESS + PAYMENT */}
        <div>
          <h1 style={{ marginBottom: "20px" }}>Checkout</h1>

          {/* ADDRESS */}
          <div className="checkout-box">
            <h3>Delivery Address</h3>

            <form className="checkout-form">
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
              />
              <input
                name="mobile"
                placeholder="Mobile Number"
                value={form.mobile}
                onChange={handleChange}
              />
              <input
                name="address"
                placeholder="Full Address"
                value={form.address}
                onChange={handleChange}
              />
              <input
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
              />
              <input
                name="pincode"
                placeholder="Pincode"
                value={form.pincode}
                onChange={handleChange}
              />
            </form>
          </div>

          {/* PAYMENT */}
          <div className="checkout-box">
            <h3>Payment Method</h3>

            <label className="radio-option">
              <input
                type="radio"
                checked={paymentMode === "COD"}
                onChange={() => setPaymentMode("COD")}
              />
              Cash on Delivery
            </label>

            <label className="radio-option">
              <input
                type="radio"
                checked={paymentMode === "ONLINE"}
                onChange={() => setPaymentMode("ONLINE")}
              />
              Online Payment (Demo)
            </label>
          </div>
        </div>

        {/* RIGHT – ORDER SUMMARY */}
        <div className="order-summary sticky">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div key={item.id} className="summary-row">
              <span>
                {item.title} × {item.qty}
              </span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}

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
            🔒 Secure checkout • 🚚 Fast delivery
          </p>

          <button
            className="btn checkout-btn"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    </section>
  );
}
