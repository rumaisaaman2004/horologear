import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiStar, FiShoppingCart, FiHeart, FiArrowLeft } from 'react-icons/fi';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  
  const product = products.find(p => p.id === parseInt(id));
  
  useEffect(() => {
    // Simulate loading for smooth transition
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [id]);
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-white mb-4">Product not found</h2>
          <button onClick={() => navigate('/')} className="text-yellow-500 hover:text-yellow-400">
            Go back to shop
          </button>
        </div>
      </div>
    );
  }
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Removed alert because toast will show notification
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="mb-6 flex items-center text-gray-400 hover:text-yellow-500 transition-colors"
        >
          <FiArrowLeft className="mr-2" /> Back to Shop
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl group">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[product.image, product.image, product.image, product.image].map((img, idx) => (
                <div 
                  key={idx}
                  className={`bg-gray-800 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${selectedImage === idx ? 'ring-2 ring-yellow-500' : ''}`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-20 object-cover" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{product.name}</h1>
              <p className="text-yellow-500 text-lg">{product.brand}</p>
            </div>
            
            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-400">
                {'★'.repeat(Math.floor(product.rating))}
                {'☆'.repeat(5 - Math.floor(product.rating))}
              </div>
              <span className="text-gray-400">({product.rating} stars)</span>
            </div>
            
            {/* Price */}
            <div className="text-4xl font-bold text-yellow-500">${product.price}</div>
            
            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>
            
            {/* Specifications */}
            <div className="border-t border-gray-700 pt-4">
              <h3 className="text-lg font-semibold text-white mb-3">Specifications</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Brand:</span>
                  <span className="text-yellow-500">{product.brand}</span>
                </div>
                <div className="flex justify-between">
                  <span>Category:</span>
                  <span className="text-yellow-500">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span>Availability:</span>
                  <span className="text-green-500">{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Warranty:</span>
                  <span className="text-gray-400">2 Years International</span>
                </div>
              </div>
            </div>
            
            {/* Quantity and Add to Cart */}
            <div className="border-t border-gray-700 pt-6">
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-white">Quantity:</span>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 bg-gray-700 rounded-lg text-white hover:bg-gray-600 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-white w-12 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 bg-gray-700 rounded-lg text-white hover:bg-gray-600 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <div className="flex space-x-4">
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <FiShoppingCart /> <span>Add to Cart</span>
                </button>
                <button className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-all duration-300">
                  <FiHeart />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;