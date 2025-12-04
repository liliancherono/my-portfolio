import React from 'react';

const Footer = () => {
  return (
    <footer
      className="bg-white py-16 mt-16 shadow-inner relative overflow-hidden animate-fade-in"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1515378791036-6e53f63e2b4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'soft-light'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left side */}
          <div className="flex flex-col items-start">
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold text-gray-800">Porto Cosmetics</span>
            </div>
            <p className="text-gray-600 mb-6">
              Luxurious, science-backed skincare with natural ingredients.
            </p>
            <div className="flex space-x-4">
              <button className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-white hover:from-pink-500 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 2.079.547 4.088 1.587 5.857L.029 24l6.287-1.648c1.704.957 3.643 1.461 5.701 1.461 6.621 0 11.988-5.367 11.988-11.988C24.005 5.367 18.638.001 12.017.001zM8.449 6.978c.195-.098.42-.147.649-.147.276 0 .551.052.809.155.26.102.496.252.695.442.199.19.357.418.465.669.108.251.162.52.162.789 0 .276-.054.545-.162.796-.108.251-.266.479-.465.669-.199.19-.435.34-.695.442-.258.103-.533.155-.809.155-.229 0-.454-.049-.649-.147-.195-.098-.37-.235-.52-.404-.15-.169-.268-.37-.348-.595-.08-.225-.12-.465-.12-.708 0-.243.04-.483.12-.708.08-.225.198-.426.348-.595.15-.169.325-.306.52-.404zm6.118 0c.195-.098.42-.147.649-.147.276 0 .551.052.809.155.26.102.496.252.695.442.199.19.357.418.465.669.108.251.162.52.162.789 0 .276-.054.545-.162.796-.108.251-.266.479-.465.669-.199.19-.435.34-.695.442-.258.103-.533.155-.809.155-.229 0-.454-.049-.649-.147-.195-.098-.37-.235-.52-.404-.15-.169-.268-.37-.348-.595-.08-.225-.12-.465-.12-.708 0-.243.04-.483.12-.708.08-.225.198-.426.348-.595.15-.169.325-.306.52-.404zM12 18.627c-1.909 0-3.768-.502-5.333-1.447l-.382-.229-.957.251.251-.957-.229-.382C3.502 14.232 3 12.373 3 10.464c0-4.509 3.671-8.18 8.18-8.18s8.18 3.671 8.18 8.18-3.671 8.18-8.18 8.18z"/>
                </svg>
              </button>
              <button className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>
              <button className="w-12 h-12 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 rounded-full flex items-center justify-center text-white hover:from-yellow-500 hover:via-red-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Right side */}
          <div className="grid grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Shop</h3>
              <ul className="space-y-2 text-gray-600">
                <li><button className="hover:text-gray-800 transition-colors">All Products</button></li>
                <li><button className="hover:text-gray-800 transition-colors">Bestsellers</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">About</h3>
              <ul className="space-y-2 text-gray-600">
                <li><button className="hover:text-gray-800 transition-colors">Ingredients</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Support</h3>
              <ul className="space-y-2 text-gray-600">
                <li><button className="hover:text-gray-800 transition-colors">Contact Us</button></li>
                <li><button className="hover:text-gray-800 transition-colors">Shipping Info</button></li>
                <li><button className="hover:text-gray-800 transition-colors">FAQ</button></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-300/50 text-center relative z-10">
          <p className="text-gray-600 text-sm">
            &copy; 2025 Porto Cosmetics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;