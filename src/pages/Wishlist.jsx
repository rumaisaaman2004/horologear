import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center dark:from-gray-100 dark:via-gray-50 dark:to-gray-100">
        <div className="text-center">
          <div className="text-6xl mb-4">❤️</div>
          <h2 className="text-2xl text-white mb-4 dark:text-gray-800">Your Wishlist is Empty</h2>
          <p className="text-gray-400 mb-6 dark:text-gray-600">Save your favorite watches here!</p>
          <Link 
            to="/"
            className="inline-block px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 dark:from-gray-100 dark:via-gray-50 dark:to-gray-100">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-white mb-8 text-center dark:text-gray-800">
          My Wishlist
          <span className="text-yellow-500 text-lg ml-2">({wishlistItems.length} items)</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map(product => (
            <div 
              key={product.id}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl group dark:from-gray-200 dark:to-gray-300"
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {product.featured && (
                    <span className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-full text-sm font-bold">
                      Featured
                    </span>
                  )}
                </div>
              </Link>
              
              <div className="p-5">
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-xl font-bold text-white mb-2 hover:text-yellow-500 transition-colors dark:text-gray-800">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-yellow-500 text-sm mb-2">{product.brand}</p>
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400">
                    {'★'.repeat(Math.floor(product.rating))}
                    {'☆'.repeat(5 - Math.floor(product.rating))}
                  </div>
                  <span className="text-gray-400 text-sm ml-2 dark:text-gray-600">({product.rating})</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-yellow-500">${product.price}</span>
                  <button 
                    onClick={() => removeFromWishlist(product.id)}
                    className="text-red-400 hover:text-red-500 transition-colors p-2"
                  >
                    <FiTrash2 size={20} />
                  </button>
                </div>
                <button 
                  onClick={() => handleAddToCart(product)}
                  className="w-full px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black rounded-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <FiShoppingCart size={18} />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;