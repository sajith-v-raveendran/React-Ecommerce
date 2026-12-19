import { useState } from "react";

import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./pages/Cart";
import Footer from "./components/Footer";
import Reviews from "./components/Reviews";
import Subscribe from "./components/Subscribe";

import "./App.css";

import {
  ArrowRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const categories = [
  { name: "Electronics", icon: "💻" },
  { name: "Fashion", icon: "👕" },
  { name: "Shoes", icon: "👟" },
  { name: "Accessories", icon: "⌚" },
];

function App() {

  const [page, setPage] = useState<"home" | "cart">("home");

  const goHome = () => {
    setPage("home");
  };

  const goCart = () => {
    setPage("cart");
    window.scrollTo(0, 0);
  };

  return (
    <>

      <Navbar
        onCartClick={goCart}
        onHomeClick={goHome}
      />

      {page === "home" ? (

        <>
          {/* Hero */}
          {/* Modern Hero Section */}
          <section className="hero" id="home">

            {/* Decorative Background */}
            <div className="hero-bg-circle circle-one"></div>
            <div className="hero-bg-circle circle-two"></div>

            <div className="hero-container">

              {/* Left Content */}
              <div className="hero-content">

                <div className="hero-tag">
                  <Sparkles size={16} />
                  <span>DISCOVER THE NEW COLLECTION</span>
                </div>

                <h1>
                  Elevate Your
                  <br />
                  Everyday
                  <span className="hero-highlight"> Style.</span>
                </h1>

                <p className="hero-description">
                  Discover a world of amazing products, unbeatable
                  deals, and endless possibilities. Shop your
                  favorites and redefine your lifestyle.
                </p>

                {/* Hero Buttons */}
                <div className="hero-buttons">

                  <a href="#shop" className="hero-primary-btn">
                    <ShoppingBag size={20} />
                    Shop Collection
                    <ArrowRight size={18} />
                  </a>

                  <a href="#categories" className="hero-secondary-btn">
                    Explore Categories
                  </a>

                </div>

                {/* Shopping Benefits */}
                <div className="hero-features">

                  <div className="hero-feature">
                    <Truck size={22} />
                    <span>Fast Delivery</span>
                  </div>

                  <div className="hero-feature">
                    <ShieldCheck size={22} />
                    <span>Secure Shopping</span>
                  </div>

                </div>

              </div>

              {/* Right Image */}
              <div className="hero-image-wrapper">

                <div className="hero-image-bg"></div>

                <img
                  src="/hero-shopping.jpg"
                  alt="Fashion and lifestyle shopping collection"
                  className="hero-image"
                />

                {/* Floating Badge */}
                <div className="hero-floating-badge">
                  <span className="floating-icon">✨</span>

                  <div>
                    <strong>New Arrivals</strong>
                    <p>Explore Latest Trends</p>
                  </div>
                </div>

                {/* Decorative Badge */}
                <div className="hero-discount-badge">
                  <span>NEW</span>
                  <strong>COLLECTION</strong>
                </div>

              </div>

            </div>

          </section>

          {/* Categories */}
          <section className="categories" id="categories">

            <h2>Shop by Category</h2>

            <p>Find exactly what you're looking for</p>

            <div className="category-grid">

              {categories.map((category) => (

                <div
                  className="category-card"
                  key={category.name}
                >
                  <span>{category.icon}</span>
                  <h3>{category.name}</h3>
                </div>

              ))}

            </div>

          </section>

          {/* Products */}
          <ProductList />
          
          {/* Customer Reviews */}
          <Reviews />

          {/* Newsletter Subscription */}
          <Subscribe />

        </>

      ) : (

        <Cart onContinueShopping={goHome} />

      )}

      {/* Footer displayed on all pages */}
      <Footer />

    </>
  );
}

export default App;