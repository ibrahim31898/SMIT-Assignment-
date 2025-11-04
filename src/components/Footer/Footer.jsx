import React from 'react'
import './Footer.css'

const Footer = ({ isDarkMode }) => {
  return (
    <footer id="footer" className={`footer_container ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="footer_content container">
        <div className="footer_section">
          <h3 className="footer_logo">🛍️ ShopHub</h3>
          <p className="footer_description">
            Your one-stop destination for quality products at amazing prices. 
            Shop with confidence and style.
          </p>
          <div className="social_links">
            <a href="#" className="social_icon">📘</a>
            <a href="#" className="social_icon">📷</a>
            <a href="#" className="social_icon">🐦</a>
            <a href="#" className="social_icon">💼</a>
          </div>
        </div>

        <div className="footer_section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#products">Products</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#footer">Contact</a></li>
            <li><a href="#footer">Blog</a></li>
          </ul>
        </div>

        <div className="footer_section">
          <h4>Categories</h4>
          <ul>
            <li><a href="#products">Electronics</a></li>
            <li><a href="#products">Fashion</a></li>
            <li><a href="#products">Jewelry</a></li>
            <li><a href="#products">Accessories</a></li>
          </ul>
        </div>

        <div className="footer_section">
          <h4>Customer Service</h4>
          <ul>
            <li><a href="#footer">Shipping Info</a></li>
            <li><a href="#footer">Returns</a></li>
            <li><a href="#footer">FAQ</a></li>
            <li><a href="#footer">Support</a></li>
          </ul>
        </div>

        <div className="footer_section newsletter">
          <h4>Newsletter</h4>
          <p>Subscribe to get special offers and updates!</p>
          <div className="newsletter_form">
            <input type="email" placeholder="Your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer_bottom">
        <div className="container">
          <p>© 2025 ShopHub. All rights reserved. Made by Ibrahim Jan</p>
          <div className="footer_links">
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms of Service</a>
            <a href="#footer">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer