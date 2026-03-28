import { useState } from 'react';
import { FiSearch, FiShoppingCart, FiMenu, FiSun, FiMoon, FiHeart } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = ({ cartCount, onSearch, onCartClick, onMenuClick, onWishlistClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const { getWishlistCount } = useWishlist();

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <nav className="glass-effect sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left Section - Menu Icon + Logo */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={onMenuClick}
              className="text-gray-700 dark:text-white hover:text-yellow-500 transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Open filters menu"
            >
              <FiMenu size={22} />
            </button>

            <div className="text-2xl font-bold gold-text">
              HoroloGear
            </div>
        
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by brand, collection, category or model..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-5 py-2.5 pl-12 pr-4 rounded-full bg-gray-100 dark:bg-gray-800 border-0 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
                />
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              </div>
            </form>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-1">
            {/* Wishlist Button */}
            <button 
              onClick={onWishlistClick}
              className="relative text-gray-700 dark:text-white hover:text-yellow-500 transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Wishlist"
            >
              <FiHeart size={20} />
              {getWishlistCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-pink-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {getWishlistCount()}
                </span>
              )}
            </button>

            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme}
              className="text-gray-700 dark:text-white hover:text-yellow-500 transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            {/* Search Icon - Mobile */}
            <button 
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="md:hidden text-gray-700 dark:text-white hover:text-yellow-500 transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <FiSearch size={18} />
            </button>

            {/* Cart Icon with Badge */}
            <button 
              onClick={onCartClick}
              className="relative text-gray-700 dark:text-white hover:text-yellow-500 transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <FiShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        {showMobileSearch && (
          <div className="md:hidden mt-4 animate-slide-down">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search watches..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-5 py-2.5 pl-12 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </form>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;