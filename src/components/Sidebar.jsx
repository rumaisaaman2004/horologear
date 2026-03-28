import { FiX, FiFilter, FiTag, FiStar } from 'react-icons/fi';

const Sidebar = ({ isOpen, onClose, onCategoryChange, onPriceChange, onRatingChange, selectedCategory, priceRange, selectedRating }) => {
  const categories = ['All', 'Chronograph', 'Automatic', 'Diver', 'Dress', 'Sports', 'Vintage', 'Smart', 'Luxury', 'Field', 'Pilot', 'Jewelry'];
  const priceRanges = [
    { label: 'All', min: 0, max: Infinity },
    { label: 'Under $500', min: 0, max: 500 },
    { label: '$500 - $1000', min: 500, max: 1000 },
    { label: '$1000 - $2000', min: 1000, max: 2000 },
    { label: 'Over $2000', min: 2000, max: Infinity }
  ];
  const ratings = [5, 4, 3, 2, 1];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-700">
            <div className="flex items-center space-x-2">
              <FiFilter className="text-yellow-500" />
              <h2 className="text-xl font-bold text-white">Filters</h2>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FiX size={24} />
            </button>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-yellow-500 mb-3 flex items-center">
              <FiTag className="mr-2" /> Categories
            </h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <label key={cat} className="flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    value={cat}
                    checked={selectedCategory === cat}
                    onChange={() => onCategoryChange(cat)}
                    className="w-4 h-4 text-yellow-500 focus:ring-yellow-500 bg-gray-700 border-gray-600"
                  />
                  <span className="text-gray-300 group-hover:text-yellow-500 transition-colors">
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-yellow-500 mb-3">Price Range</h3>
            <div className="space-y-2">
              {priceRanges.map((range, idx) => (
                <label key={idx} className="flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="price"
                    checked={priceRange.min === range.min && priceRange.max === range.max}
                    onChange={() => onPriceChange(range)}
                    className="w-4 h-4 text-yellow-500 focus:ring-yellow-500"
                  />
                  <span className="text-gray-300 group-hover:text-yellow-500 transition-colors">
                    {range.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-yellow-500 mb-3 flex items-center">
              <FiStar className="mr-2" /> Minimum Rating
            </h3>
            <div className="space-y-2">
              {ratings.map(rating => (
                <label key={rating} className="flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="rating"
                    checked={selectedRating === rating}
                    onChange={() => onRatingChange(rating)}
                    className="w-4 h-4 text-yellow-500 focus:ring-yellow-500"
                  />
                  <div className="flex text-yellow-400">
                    {'★'.repeat(rating)}
                    {'☆'.repeat(5 - rating)}
                    <span className="text-gray-400 text-sm ml-2">& up</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Reset Filters Button */}
          <button 
            onClick={() => {
              onCategoryChange('All');
              onPriceChange({ label: 'All', min: 0, max: Infinity });
              onRatingChange(0);
            }}
            className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-semibold rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-105"
          >
            Reset All Filters
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;