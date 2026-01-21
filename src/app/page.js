import products from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import Image from "next/image";
import { SITE_NAME, SITE_DESCRIPTION } from "@/config/site";

export const metadata = {
  title: `Online Shopping Site | ${SITE_NAME}`,
  description: SITE_DESCRIPTION,
};

export default function HomePage() {
  const electronics = products.filter(
    (p) => p.category === "Electronics"
  );
  const fashion = products.filter(
    (p) => p.category === "Fashion"
  );
  const home = products.filter(
    (p) => p.category === "Home"
  );

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <h1>
              Everything You Need. <br />
              Delivered Fast.
            </h1>
            <p>
              Discover premium products at the best prices.
              Trusted by customers across India.
            </p>

            <div style={{ display: "flex", gap: "14px" }}>
              <a href="/products" className="btn">
                Shop Now
              </a>
              <a href="/products" className="btn-outline">
                View Deals
              </a>
            </div>
          </div>

          <div className="hero-image">
            <Image
              src="/hero-product.jpg"
              alt={`Online shopping at ${SITE_NAME}`}
              width={420}
              height={420}
              priority
            />
          </div>
        </div>
      </section>

      {/* CATEGORY QUICK ACCESS */}
      <section className="section" style={{ paddingTop: "40px" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "16px",
              textAlign: "center",
            }}
          >
            <a href="/products?category=Electronics" className="btn-outline">
              🔌 Electronics
            </a>
            <a href="/products?category=Fashion" className="btn-outline">
              👕 Fashion
            </a>
            <a href="/products?category=Home" className="btn-outline">
              🏠 Home
            </a>
            <a href="/products" className="btn-outline">
              🛍 All Products
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <a href="/products" className="link">
              View all
            </a>
          </div>

          <div className="product-grid">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* BEST OF ELECTRONICS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Best of Electronics</h2>
            <a href="/products?category=Electronics" className="link">
              See more
            </a>
          </div>

          <div className="product-grid">
            {electronics.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* FASHION PICKS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Fashion Picks</h2>
            <a href="/products?category=Fashion" className="link">
              Explore
            </a>
          </div>

          <div className="product-grid">
            {fashion.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* HOME & KITCHEN */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Home & Kitchen Essentials</h2>
            <a href="/products?category=Home" className="link">
              Shop now
            </a>
          </div>

          <div className="product-grid">
            {home.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="section" style={{ background: "#f9fafb" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
              textAlign: "center",
            }}
          >
            <div>
              <h3>🚚 Fast Delivery</h3>
              <p>Quick and reliable delivery across India</p>
            </div>

            <div>
              <h3>🔄 Easy Returns</h3>
              <p>7-day hassle-free replacement policy</p>
            </div>

            <div>
              <h3>🔒 Secure Payments</h3>
              <p>100% safe and secure checkout</p>
            </div>

            <div>
              <h3>⭐ Trusted Quality</h3>
              <p>Quality products curated by {SITE_NAME}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
