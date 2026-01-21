"use client";

import { useOrders } from "@/context/OrderContext";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function OrdersClient() {
  const router = useRouter();
  const { orders } = useOrders();
  const { user, loading } = useAuth();

  // Protect route: login required
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <section className="section">
        <div className="container">
          <p>Loading...</p>
        </div>
      </section>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <h1>My Orders</h1>
          <p>You have not placed any orders yet.</p>

          <Link href="/products" className="btn" style={{ marginTop: "20px" }}>
            Start Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1>My Orders</h1>

        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <strong>Order ID:</strong> #{order.id}
              </div>
              <div>
                <strong>Status:</strong> {order.status}
              </div>
            </div>

            <div className="order-items">
              {order.items.map((item) => (
                <div key={item.id} className="order-item">
                  <span>
                    {item.title} × {item.qty}
                  </span>
                  <span>₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <div>
                <strong>Payment:</strong> {order.paymentMode}
              </div>
              <div>
                <strong>Total:</strong> ₹{order.totalAmount}
              </div>
            </div>

            <div style={{ marginTop: "8px", fontSize: "14px", color: "#666" }}>
              Ordered on: {new Date(order.createdAt).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
