import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiShoppingBag, FiHome } from 'react-icons/fi';

const OrderConfirmation = () => {
  const navigate = useNavigate();
  // eslint-disable-next-line react-hooks/purity
  const [orderNumber] = useState('ORD-' + Math.random().toString(36).substr(2, 8).toUpperCase());
  
  useEffect(() => {
    // Auto redirect to home after 10 seconds
    const timer = setTimeout(() => {
      navigate('/');
    }, 10000);
    
    return () => clearTimeout(timer);
  }, [navigate]);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center py-8">
      <div className="container max-w-2xl mx-auto px-4">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 shadow-2xl text-center">
          <FiCheckCircle className="text-green-500 text-6xl mx-auto mb-6 animate-bounce" />
          
          <h1 className="text-3xl font-bold text-white mb-4">Order Confirmed!</h1>
          <p className="text-gray-300 mb-2">Thank you for shopping with HoroloGear</p>
          <p className="text-yellow-500 mb-6">Order #{orderNumber}</p>
          
          <div className="border-t border-gray-700 pt-6 mb-6">
            <p className="text-gray-300 mb-2">We've sent a confirmation email to your registered email address.</p>
            <p className="text-gray-400 text-sm">Your order will be delivered within 3-5 business days.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <FiHome /> <span>Continue Shopping</span>
            </button>
            <button 
              onClick={() => window.print()}
              className="px-6 py-3 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <FiShoppingBag /> <span>Print Receipt</span>
            </button>
          </div>
          
          <p className="text-gray-500 text-sm mt-6">
            You will be redirected to home page in 10 seconds...
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;