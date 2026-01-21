import Link from "next/link";
import { SITE_NAME } from "@/config/site";

export const metadata = {
  title: `Order Placed Successfully | ${SITE_NAME}`,
  description: `Your order has been placed successfully at ${SITE_NAME}. Thank you for shopping with us.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function OrderSuccessPage() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center" }}>
        <h1>🎉 Order Placed Successfully!</h1>

        <p style={{ marginTop: "10px", fontSize: "16px" }}>
          Thank you for shopping with <strong>{SITE_NAME}</strong>.
          <br />
          Your order has been placed and is being processed.
        </p>

        <div style={{ marginTop: "30px" }}>
          <Link href="/orders" className="btn">
            View My Orders
          </Link>

          <br />
          <br />

          <Link href="/products" className="btn-outline">
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
