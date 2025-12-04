import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const ProductList = ({ category, onCategoryChange, onAddToCart, onProductClick }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const filterProducts = useCallback(() => {
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category.toLowerCase() === category.toLowerCase()));
    }
  }, [category, products]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, category, filterProducts]);

  const handleCategoryChange = (newCategory) => {
    onCategoryChange(newCategory);
  };

  const handleAddToCart = (product) => {
    onAddToCart(product);
  };

  const getCardStyles = (category) => {
    const styles = {
      Skincare: {
        bg: 'bg-gradient-to-br from-blue-50 to-cyan-50',
        border: 'border-l-4 border-l-blue-500',
        button: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full font-medium hover:from-blue-600 hover:to-cyan-600'
      },
      Makeup: {
        bg: 'bg-gradient-to-br from-pink-50 to-rose-50',
        border: 'border-l-4 border-l-pink-500',
        button: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-full font-medium hover:from-pink-600 hover:to-rose-600'
      },
      Haircare: {
        bg: 'bg-gradient-to-br from-green-50 to-emerald-50',
        border: 'border-l-4 border-l-green-500',
        button: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full font-medium hover:from-green-600 hover:to-emerald-600'
      },
      Lips: {
        bg: 'bg-gradient-to-br from-red-50 to-pink-50',
        border: 'border-l-4 border-l-red-500',
        button: 'bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full font-medium hover:from-red-600 hover:to-pink-600'
      },
      Tools: {
        bg: 'bg-gradient-to-br from-purple-50 to-indigo-50',
        border: 'border-l-4 border-l-purple-500',
        button: 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-full font-medium hover:from-purple-600 hover:to-indigo-600'
      }
    };
    return styles[category] || { bg: 'bg-white', border: '', button: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-full font-medium hover:from-pink-600 hover:to-rose-600' };
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <svg key="half" className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="halfStar">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path fill="url(#halfStar)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} className="w-4 h-4 text-gray-300 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    return stars;
  };

  return (
    <section id="products" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Shop By Category */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-playfair text-gray-800 mb-4">
            Shop By Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our curated collection of premium skincare products designed for every skin type and concern.
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { key: 'all', label: 'All Products', count: products.length },
            { key: 'skincare', label: 'Skincare', count: products.filter(p => p.category === 'Skincare').length },
            { key: 'makeup', label: 'Makeup', count: products.filter(p => p.category === 'Makeup').length },
            { key: 'haircare', label: 'Haircare', count: products.filter(p => p.category === 'Haircare').length },
            { key: 'lips', label: 'Lips', count: products.filter(p => p.category === 'Lips').length },
            { key: 'tools', label: 'Tools', count: products.filter(p => p.category === 'Tools').length }
          ].map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => handleCategoryChange(key)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                category === key
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 border-2 border-pink-200 hover:border-pink-300 hover:bg-pink-50'
              }`}
            >
              {label} ({count})
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className={`${getCardStyles(product.category).bg} ${getCardStyles(product.category).border} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer`}
              onClick={() => onProductClick && onProductClick(product)}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
                  }}
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.badges?.map((badge, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        badge === 'Bestseller'
                          ? 'bg-yellow-400 text-yellow-900'
                          : badge === 'New'
                          ? 'bg-green-400 text-green-900'
                          : badge === 'Sale'
                          ? 'bg-red-400 text-red-900'
                          : 'bg-pink-400 text-pink-900'
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Wishlist Button */}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="mb-2">
                  <span className="text-xs font-medium text-pink-600 uppercase tracking-wide">
                    {product.category}
                  </span>
                </div>

                <h3 className="font-playfair font-bold text-lg text-gray-800 mb-2 line-clamp-2">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {renderStars(product.rating)}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    ({product.rating})
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.tags?.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs bg-pink-100 text-pink-700 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-pink-600">
                      ${product.price}
                    </span>
                    {product.oldPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${product.oldPrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    className={`${getCardStyles(product.category).button} transform hover:scale-105 transition-all duration-300 shadow-md`}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;