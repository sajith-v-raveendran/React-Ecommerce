import { useState } from "react";
import { Search } from "lucide-react";

import { products } from "../data/products";
import ProductCard from "./ProductCard";

function ProductList() {

  // Search state
  const [search, setSearch] = useState<string>("");

  // Category state
  const [category, setCategory] = useState<string>("All");

  // Available categories
  const categories: string[] = [
    "All",
    "Electronics",
    "Fashion",
    "Shoes",
    "Accessories",
  ];

  // Filter products
  const filteredProducts = products.filter((product) => {

    // Search condition
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    // Category condition
    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Reset filters
  const clearFilters = () => {
    setSearch("");
    setCategory("All");
  };

  return (
    <section className="shop-section" id="shop">

      {/* Section heading */}
      <div className="section-heading">
        <h2>Featured Products</h2>
        <p>Discover our most popular products</p>
      </div>

      {/* Search bar */}
      <div className="search-container">

        <Search size={20} />

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* Category filters */}
      <div className="filter-container">

        {categories.map((item) => (

          <button
            type="button"
            key={item}
            className={
              category === item
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() => setCategory(item)}
          >
            {item}
          </button>

        ))}

      </div>

      {/* Product count */}
      <div className="product-count">
        <p>
          Showing {filteredProducts.length} of {products.length} products
        </p>
      </div>

      {/* Product listing */}
      {filteredProducts.length > 0 ? (

        <div className="products-grid">

          {filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      ) : (

        <div className="no-products">

          <h3>No products found 😕</h3>

          <p>
            Try another search or category.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="clear-btn"
          >
            Clear Filters
          </button>

        </div>

      )}

    </section>
  );
}

export default ProductList;