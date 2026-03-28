import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { products } from './data/products';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import Wishlist from './pages/Wishlist';
import { CartProvider, useCart } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { WishlistProvider } from './context/WishlistContext';

function HomePage() {
  const navigate = useNavigate();
  const { getCartCount, addToCart, toastMessage } = useCart();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState({ label: 'All', min: 0, max: Infinity });
  const [selectedRating, setSelectedRating] = useState(0);
  const [sortBy, setSortBy] = useState('default');

  // Smooth scroll to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Filter products
  let filteredProducts = products.filter(product => {
    const matchesSearch = searchTerm === '' || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max;
    const matchesRating = selectedRating === 0 || product.rating >= selectedRating;
    
    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  // Sort products
  if (sortBy === 'price-low') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  return (
    <>
      <Navbar 
        cartCount={getCartCount()}
        onSearch={setSearchTerm}
        onCartClick={() => setIsCartOpen(true)}
        onMenuClick={() => setIsSidebarOpen(true)}
        onWishlistClick={() => navigate('/wishlist')}
      />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 rounded-3xl mx-4 mt-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 px-8 py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Timeless Elegance
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover our curated collection of premium timepieces. Where precision meets sophistication.
          </p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-full hover:shadow-lg transition-all"
            >
              Shop Now
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all">
              View Collection
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4 py-12 max-w-6xl mx-auto">
        <div className="text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent">12+</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Premium Brands</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent">500+</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Happy Customers</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent">2 Years</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Warranty</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent">24/7</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Support</div>
        </div>
      </div>
      
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onCategoryChange={setSelectedCategory}
        onPriceChange={setPriceRange}
        onRatingChange={setSelectedRating}
        selectedCategory={selectedCategory}
        priceRange={priceRange}
        selectedRating={selectedRating}
      />
      
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
      
      <div id="products" className="container mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center flex-wrap gap-4">
          <p className="text-gray-300 dark:text-gray-400">
            Showing {filteredProducts.length} of {products.length} watches
          </p>
          
          {/* Sort Dropdown */}
          <div className="flex items-center space-x-2">
            <label className="text-gray-300 dark:text-gray-400">Sort by:</label>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div 
              key={product.id}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl group cursor-pointer block dark:from-gray-700 dark:to-gray-800"
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300"></div>
                  
                  {/* Featured Badge - Right Side */}
                  {product.featured && (
                    <span className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-full text-sm font-bold">
                      Featured
                    </span>
                  )}
                  
                  {/* Category Badge - Left Side */}
                  <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
              </Link>
              
              <div className="p-5">
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-xl font-bold text-white mb-2 hover:text-yellow-500 transition-colors dark:text-white">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-yellow-500 text-sm mb-2">{product.brand}</p>
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400">
                    {'★'.repeat(Math.floor(product.rating))}
                    {'☆'.repeat(5 - Math.floor(product.rating))}
                  </div>
                  <span className="text-gray-400 text-sm ml-2 dark:text-gray-500">({product.rating})</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-yellow-500">${product.price}</span>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product, 1);
                    }}
                    className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-4 py-2 rounded-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg dark:text-gray-500">No watches found matching your criteria.</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setPriceRange({ label: 'All', min: 0, max: Infinity });
                setSelectedRating(0);
                setSortBy('default');
              }}
              className="mt-4 px-6 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-semibold rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
      
      {/* Toast Notification */}
      <Toast 
        message={toastMessage}
        isVisible={toastMessage !== null}
        onClose={() => {}}
      />
    </>
  );
}

function App() {
  return (
    <Router>
      <ThemeProvider>
        <CartProvider>
          <WishlistProvider>
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col dark:from-gray-100 dark:via-gray-50 dark:to-gray-100">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
                <Route path="/wishlist" element={<Wishlist />} />
              </Routes>
              <Footer />
            </div>
          </WishlistProvider>
        </CartProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;