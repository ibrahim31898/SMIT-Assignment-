import React, { useState } from 'react'
import './ProductCard.css'

const ProductCard = ({ title, price, description, image, category, rating, isDarkMode }) => {
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className={`product_card ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="product_image_container">
        <img src={image} alt={title} className="product_image" />
        <span className="product_category">{category}</span>
      </div>

      <div className="product_content">
        <h3 className="product_title">
          {title.length > 50 ? title.slice(0, 50) + '...' : title}
        </h3>

        <p className="product_description">
          {description.length > 80 ? description.slice(0, 80) + '...' : description}
        </p>

        <div className="product_rating">
          <span className="stars">⭐ {rating?.rate || 4.5}</span>
          <span className="reviews">({rating?.count || 0} reviews)</span>
        </div>

        <div className="product_footer">
          <p className="product_price">${price}</p>
          <button 
            onClick={handleAddToCart}
            className={`add_to_cart_btn ${isAdded ? 'added' : ''}`}
          >
            {isAdded ? '✓ Added!' : '🛒 Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard