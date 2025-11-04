import React from 'react'
import './Hero.css'

const Hero = ({ isDarkMode }) => {
  const scrollToProducts = () => {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={`hero_container ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="hero_content_wrapper container">
        <div className="hero_text">
          <h1 className="hero_title">
            Discover Amazing Products
          </h1>
          <p className="hero_description">
            Shop the latest trends in electronics, fashion, and jewelry. 
            Quality products at unbeatable prices, delivered right to your door.
          </p>
          <div className="hero_buttons">
            <button onClick={scrollToProducts} className="hero_btn primary">
              Shop Now 🛍️
            </button>
            <a href="#footer" className="hero_btn secondary">
              Learn More
            </a>
          </div>
          <div className="hero_stats">
            <div className="stat">
              <h3>500+</h3>
              <p>Products</p>
            </div>
            <div className="stat">
              <h3>50k+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat">
              <h3>4.8★</h3>
              <p>Rating</p>
            </div>
          </div>
        </div>

        <div className="hero_image_container">
          <div className="floating_card card1">
            <span>📱</span>
            <p>Electronics</p>
          </div>
          <div className="floating_card card2">
            <span>👗</span>
            <p>Fashion</p>
          </div>
          <div className="floating_card card3">
            <span>💎</span>
            <p>Jewelry</p>
          </div>
          <div className="hero_main_circle"></div>
        </div>
      </div>
    </div>
  )
}

export default Hero