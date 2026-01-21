import Link from "next/link";
import Image from "next/image";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100
      )
    : null;

  return (
    <Link href={`/product/${product.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        {discount && (
          <span className={styles.badge}>{discount}% OFF</span>
        )}

        <Image
          src={product.image}
          alt={product.title}
          width={300}
          height={300}
          loading="lazy"
        />
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{product.title}</h3>

        <div className={styles.rating}>
          ⭐⭐⭐⭐☆ <span>(124)</span>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>₹{product.price}</span>
          {product.originalPrice && (
            <span className={styles.originalPrice}>
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        <button className={styles.cta}>View Product</button>
      </div>
    </Link>
  );
}
