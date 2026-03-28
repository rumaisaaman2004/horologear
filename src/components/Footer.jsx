import { FiHeart, FiClock, FiTruck, FiShield } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-yellow-500 font-bold text-lg mb-3">HoroloGear</h3>
            <p className="text-gray-400 text-sm">Premium timepieces for the modern connoisseur. Where precision meets elegance.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-yellow-500 transition-colors">Home</a></li>
              <li><a href="/" className="hover:text-yellow-500 transition-colors">Shop</a></li>
              <li><a href="/" className="hover:text-yellow-500 transition-colors">About Us</a></li>
              <li><a href="/" className="hover:text-yellow-500 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Customer Service</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-yellow-500 transition-colors">Returns Policy</a></li>
              <li><a href="/" className="hover:text-yellow-500 transition-colors">Shipping Info</a></li>
              <li><a href="/" className="hover:text-yellow-500 transition-colors">Warranty</a></li>
              <li><a href="/" className="hover:text-yellow-500 transition-colors">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Features</h4>
            <div className="space-y-2 text-gray-400 text-sm">
              <div className="flex items-center space-x-2">
                <FiTruck className="text-yellow-500" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiShield className="text-yellow-500" />
                <span>2 Year Warranty</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiClock className="text-yellow-500" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiHeart className="text-yellow-500" />
                <span>Secure Payment</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
          <p>© 2024 HoroloGear. All rights reserved. Made by Udvs Team for watch enthusiasts.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;