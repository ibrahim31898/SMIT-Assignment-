import { useEffect, useState } from "react"
import Navbar from "./components/Navbar/Navbar"
import ProductCard from "./components/ProductCard/ProductCard"
import Hero from "./components/Hero/Hero"
import Footer from "./components/Footer/Footer"

function App() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [loading, setLoading] = useState(true)

  async function fetchProducts() {
    try {
      setLoading(true)
      const response = await fetch('https://fakestoreapi.com/products')
      const data = await response.json()
      setProducts(data)
      setFilteredProducts(data)
      setLoading(false)
    } catch (error) {
      console.log("Error fetching products:", error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : 'light-mode'
  }, [isDarkMode])

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    if (category === 'all') {
      setFilteredProducts(products)
    } else {
      const filtered = products.filter(product => product.category === category)
      setFilteredProducts(filtered)
    }
  }

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  if (loading) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-purple-600 mb-4"></div>
        <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Loading Products...</h1>
      </div>
    )
  }

  return (
    <div className={isDarkMode ? 'dark-mode' : 'light-mode'}>
      <Navbar 
        onCategoryChange={handleCategoryChange} 
        activeCategory={activeCategory}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
      
      <Hero isDarkMode={isDarkMode} />

      <section id="products" className={`py-16 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container">
          <h2 className={`text-4xl font-bold text-center mb-12 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
            {activeCategory === 'all' ? 'All Products' : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((item) => (
              <ProductCard 
                key={item.id}
                title={item.title}
                price={item.price}
                description={item.description}
                image={item.image}
                category={item.category}
                rating={item.rating}
                isDarkMode={isDarkMode}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer isDarkMode={isDarkMode} />
    </div>
  )
}

export default App