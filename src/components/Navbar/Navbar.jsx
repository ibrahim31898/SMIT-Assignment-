import React, { useState } from 'react'
import './Navbar.css'

const Navbar = ({ onCategoryChange, activeCategory, isDarkMode, toggleDarkMode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const categories = [
    { name: 'All', value: 'all' },
    { name: 'Electronics', value: 'electronics' },
    { name: 'Jewelery', value: 'jewelery' },
    { name: "Men's Clothing", value: "men's clothing" },
    { name: "Women's Clothing", value: "women's clothing" }
  ]

  return (
    <nav className={`navbar_container ${isDarkMode ? 'bg-gray-900 border-b border-gray-800' : 'bg-gradient-to-r from-purple-600 to-blue-600'}`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white cursor-pointer hover:scale-105 transition-transform">
            🛍️ ShopHub
          </h1>

          <div className="hidden lg:flex items-center gap-6">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => onCategoryChange(category.value)}
                className={`menu-link ${activeCategory === category.value ? 'active' : ''} ${isDarkMode ? 'text-gray-300' : 'text-white'}`}
              >
                {category.name}
              </button>
            ))}
            
            <a href="#about" className={`menu-link ${isDarkMode ? 'text-gray-300' : 'text-white'}`}>About</a>
            <a href="#footer" className={`menu-link ${isDarkMode ? 'text-gray-300' : 'text-white'}`}>Contact</a>
            
            <button 
              onClick={toggleDarkMode}
              className="mode-toggle"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>

          <button 
            className="lg:hidden text-white text-3xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 flex flex-col gap-3">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => {
                  onCategoryChange(category.value)
                  setIsMobileMenuOpen(false)
                }}
                className={`menu-link-mobile ${activeCategory === category.value ? 'active' : ''}`}
              >
                {category.name}
              </button>
            ))}
            <button 
              onClick={toggleDarkMode}
              className="mode-toggle-mobile"
            >
              {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar