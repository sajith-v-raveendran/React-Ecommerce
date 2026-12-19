import { useState } from "react";
import {
  ShoppingCart,
  Search,
  UserRound,
  Menu,
  X,
  Store,
} from "lucide-react";

import { useCart } from "../context/CartContext";

interface NavbarProps {
  onCartClick: () => void;
  onHomeClick: () => void;
}

function Navbar({ onCartClick, onHomeClick }: NavbarProps) {
  const { cartCount } = useCart();

  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const handleHomeClick = () => {
    onHomeClick();
    setMenuOpen(false);
  };

  const handleCartClick = () => {
    onCartClick();
    setMenuOpen(false);
  };

  const handleSectionClick = (sectionId: string) => {
    onHomeClick();
    setMenuOpen(false);

    // Wait for the homepage to render
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }, 0);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <button
          type="button"
          className="brand"
          onClick={handleHomeClick}
        >
          <span className="brand-icon">
            <Store size={22} />
          </span>

          <span className="brand-name">
            Shop<span>Ease.</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>

          <button
            type="button"
            onClick={() => handleSectionClick("home")}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleSectionClick("categories")}
          >
            Categories
          </button>

          <button
            type="button"
            onClick={() => handleSectionClick("shop")}
          >
            Shop
          </button>
          
          <button
            type="button"
            onClick={() => handleSectionClick("reviews")}
          >
            Reviews
          </button>
          
        </nav>

        {/* Right Side */}
        <div className="nav-actions">

          <button
            type="button"
            className="nav-action-btn desktop-icon"
            aria-label="Search products"
            onClick={() => handleSectionClick("shop")}
          >
            <Search size={21} />
          </button>

          <span className="nav-action-btn desktop-icon account-icon" aria-hidden="true">
            <UserRound size={21} />
          </span>

          {/* Cart */}
          <button
            type="button"
            className="cart-icon"
            onClick={handleCartClick}
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <ShoppingCart size={22} />

            {cartCount > 0 && (
              <span className="cart-badge">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

      </div>
    </header>
  );
}

export default Navbar;