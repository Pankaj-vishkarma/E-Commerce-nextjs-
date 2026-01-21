"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import products from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import { SITE_NAME } from "@/config/site";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";

  const [categories, setCategories] = useState([]);
  const [priceRange, setPriceRange] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  /* 🔹 AUTO CATEGORIES */
  const allCategories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    []
  );

  /* 🔹 CATEGORY TOGGLE */
  const toggleCategory = (category) => {
    setCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  /* 🔹 CLEAR FILTERS */
  const clearFilters = () => {
    setCategories([]);
    setPriceRange("");
  };

  /* 🔹 FILTER LOGIC */
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        categories.length === 0 ||
        categories.includes(product.category);

      let matchPrice = true;
      if (priceRange === "low") matchPrice = product.price < 500;
      if (priceRange === "mid")
        matchPrice = product.price >= 500 && product.price <= 2000;
      if (priceRange === "high") matchPrice = product.price > 2000;

      return matchSearch && matchCategory && matchPrice;
    });
  }, [search, categories, priceRange]);

  const activeFiltersCount =
    categories.length + (priceRange ? 1 : 0);

  return (
    <section className="section">
      <div className="container">
        {/* PAGE HEADER */}
        <div className="products-header">
          <h1>All Products</h1>
          <p>Explore premium products at {SITE_NAME}</p>
        </div>

        {/* MOBILE FILTER TOGGLE */}
        <div style={{ marginBottom: "14px" }}>
          <button
            className="btn-outline"
            onClick={() => setShowFilters(!showFilters)}
            style={{ display: "none" }}
            id="mobile-filter-btn"
          >
            Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </button>
        </div>

        <div className="products-layout">
          {/* FILTERS */}
          <aside
            className="filters"
            style={{
              position: "sticky",
              top: "90px",
              display: showFilters ? "block" : undefined,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <h3>Filters</h3>

              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#2563eb",
                    cursor: "pointer",
                    fontSize: "13px",
                  }}
                >
                  Clear
                </button>
              )}
            </div>

            {activeFiltersCount > 0 && (
              <p style={{ fontSize: "13px", marginBottom: "12px" }}>
                Filters applied: {activeFiltersCount}
              </p>
            )}

            {/* CATEGORY */}
            <div className="filter-group">
              <h4>Category</h4>

              {allCategories.map((cat) => (
                <label key={cat}>
                  <input
                    type="checkbox"
                    checked={categories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  {cat}
                </label>
              ))}
            </div>

            {/* PRICE */}
            <div className="filter-group">
              <h4>Price</h4>

              <label>
                <input
                  type="radio"
                  checked={priceRange === "low"}
                  onChange={() => setPriceRange("low")}
                />
                Under ₹500
              </label>

              <label>
                <input
                  type="radio"
                  checked={priceRange === "mid"}
                  onChange={() => setPriceRange("mid")}
                />
                ₹500 – ₹2000
              </label>

              <label>
                <input
                  type="radio"
                  checked={priceRange === "high"}
                  onChange={() => setPriceRange("high")}
                />
                Above ₹2000
              </label>

              <label>
                <input
                  type="radio"
                  checked={priceRange === ""}
                  onChange={() => setPriceRange("")}
                />
                All
              </label>
            </div>
          </aside>

          {/* PRODUCTS */}
          <div className="products-content">
            <div className="products-toolbar">
              <span>
                {filteredProducts.length} product
                {filteredProducts.length !== 1 ? "s" : ""} found
                {search && (
                  <>
                    {" "}
                    for "<strong>{search}</strong>"
                  </>
                )}
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div style={{ padding: "40px 0", textAlign: "center" }}>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search</p>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE FILTER CSS HOOK */}
      <style jsx>{`
        @media (max-width: 1024px) {
          #mobile-filter-btn {
            display: inline-block;
          }
          .products-layout {
            grid-template-columns: 1fr;
          }
          .filters {
            position: relative;
            top: 0;
            margin-bottom: 20px;
          }
        }
      `}</style>
    </section>
  );
}
