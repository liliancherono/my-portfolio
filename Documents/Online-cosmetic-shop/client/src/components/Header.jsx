import React, { useState } from 'react';

const Header = ({ cartCount, onCartClick, onCategoryChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white/90 backdrop-blur-md fixed w-full top-0 z-50 shadow-lg border-b border-pink-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button onClick={() => scrollToSection('hero')} className="text-2xl font-bold font-playfair text-pink-600 hover:text-pink-700 transition-colors">
              Porto Cosmetics
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button onClick={() => { onCategoryChange('all'); scrollToSection('products'); }} className="text-gray-700 hover:text-pink-600 px-3 py-2 text-sm font-medium transition-colors duration-200">
                Shop
              </button>
              <button onClick={() => { onCategoryChange('skincare'); scrollToSection('products'); }} className="text-gray-700 hover:text-pink-600 px-3 py-2 text-sm font-medium transition-colors duration-200">
                Skincare
              </button>
              <button onClick={() => { onCategoryChange('makeup'); scrollToSection('products'); }} className="text-gray-700 hover:text-pink-600 px-3 py-2 text-sm font-medium transition-colors duration-200">
                Makeup
              </button>
              <button onClick={() => { onCategoryChange('haircare'); scrollToSection('products'); }} className="text-gray-700 hover:text-pink-600 px-3 py-2 text-sm font-medium transition-colors duration-200">
                Haircare
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-pink-600 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Right Icons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search */}
            <button onClick={() => alert('Search feature coming soon!')} className="text-gray-600 hover:text-pink-600 transition-colors duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Wishlist */}
            <button onClick={() => alert('Wishlist feature coming soon!')} className="text-gray-600 hover:text-pink-600 transition-colors duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Account */}
            <button onClick={() => alert('Account feature coming soon!')} className="text-gray-600 hover:text-pink-600 transition-colors duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="text-gray-600 hover:text-pink-600 transition-colors duration-200 relative"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13l-1.1 5M7 13l1.1-5m8.9 5L17 8m2 5v5a2 2 0 01-2 2H9a2 2 0 01-2-2v-5m8-5V6a2 2 0 00-2-2H9a2 2 0 00-2 2v2.01" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-pink-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => { onCategoryChange('all'); scrollToSection('products'); }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-colors duration-200"
              >
                Shop
              </button>
              <button
                onClick={() => { onCategoryChange('skincare'); scrollToSection('products'); }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-colors duration-200"
              >
                Skincare
              </button>
              <button
                onClick={() => { onCategoryChange('makeup'); scrollToSection('products'); }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-colors duration-200"
              >
                Makeup
              </button>
              <button
                onClick={() => { onCategoryChange('haircare'); scrollToSection('products'); }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-colors duration-200"
              >
                Haircare
              </button>
            </div>
            <div className="pt-4 pb-3 border-t border-pink-100">
              <div className="flex items-center justify-around px-5">
                <button onClick={() => alert('Search feature coming soon!')} className="text-gray-600 hover:text-pink-600 transition-colors duration-200">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                  <button onClick={() => alert('Wishlist feature coming soon!')} className="text-gray-600 hover:text-pink-600 transition-colors duration-200">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                  <button onClick={() => alert('Account feature coming soon!')} className="text-gray-600 hover:text-pink-600 transition-colors duration-200">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </button>
                <button
                  onClick={onCartClick}
                  className="text-gray-600 hover:text-pink-600 transition-colors duration-200 relative"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13l-1.1 5M7 13l1.1-5m8.9 5L17 8m2 5v5a2 2 0 01-2 2H9a2 2 0 01-2-2v-5m8-5V6a2 2 0 00-2-2H9a2 2 0 00-2 2v2.01" />
                  </svg>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;