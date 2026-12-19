import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

function Footer() {
  const currentYear: number = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About ShopEase */}
        <div className="footer-section">
          <h2 className="footer-logo">ShopEase.</h2>

          <p>
            Your one-stop destination for fashion,
            electronics, accessories, and more.
            Discover quality products at affordable prices.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="/#home">Home</a></li>
            <li><a href="/#shop">Shop Products</a></li>
            <li><a href="/#categories">Categories</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-section">
          <h3>Categories</h3>

          <ul>
            <li><a href="/#shop">Electronics</a></li>
            <li><a href="/#shop">Fashion</a></li>
            <li><a href="/#shop">Shoes</a></li>
            <li><a href="/#shop">Accessories</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>

          <div className="contact-item">
            <MapPin size={18} />
            <span>India</span>
          </div>

          <div className="contact-item">
            <Mail size={18} />
            <span>support@shopease.example</span>
          </div>

          <div className="contact-item">
            <Phone size={18} />
            <span>Contact details coming soon</span>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {currentYear} ShopEase. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;