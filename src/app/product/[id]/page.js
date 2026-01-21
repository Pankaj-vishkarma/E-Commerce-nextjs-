import products from "@/data/products";
import { notFound } from "next/navigation";
import AddToCartButton from "./AddToCartButton";
import Image from "next/image";
import { SITE_NAME } from "@/config/site";

/* ✅ DYNAMIC SEO (Server-side) */
export async function generateMetadata({ params }) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id.toString() === id
  );

  if (!product) {
    return {
      title: `Product Not Found | ${SITE_NAME}`,
    };
  }

  return {
    title: `${product.title} | Buy Online at Best Price | ${SITE_NAME}`,
    description: `Buy ${product.title} online at best price ₹${product.price}. Fast delivery & trusted quality from ${SITE_NAME}.`,
  };
}

/* ✅ SERVER COMPONENT */
export default async function ProductDetailPage({ params }) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id.toString() === id
  );

  if (!product) {
    notFound();
  }

  return (
    <section className="section">
      <div className="container product-detail">
        {/* IMAGE */}
        <div className="product-image">
          <Image
            src={product.image}
            alt={product.title}
            width={500}
            height={500}
            priority
          />
        </div>

        {/* BUY BOX */}
        <div className="product-info-detail">
          <h1>{product.title}</h1>

          <div className="rating">
            ⭐⭐⭐⭐☆ <span>(148 ratings)</span>
          </div>

          <p className="price">₹{product.price}</p>

          <p className="delivery">
            🚚 Free delivery in 3–5 business days
          </p>

          <ul className="offers">
            <li>✔ 7-day replacement policy</li>
            <li>✔ Secure & trusted checkout</li>
            <li>✔ Quality assured by {SITE_NAME}</li>
          </ul>

          <div style={{ margin: "20px 0" }}>
            <AddToCartButton product={product} />
          </div>

          <p className="description">
            This is a premium quality {product.title} curated
            to deliver the best shopping experience.
            Designed to meet everyday needs with reliable
            performance and trusted quality.
          </p>
        </div>
      </div>
    </section>
  );
}
