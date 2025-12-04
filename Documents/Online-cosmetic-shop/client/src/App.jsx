import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Subscribe from './components/Subscribe';
import Footer from './components/Footer';
import ProductDetailModal from './components/ProductDetailModal';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import ChatWidget from './components/ChatWidget';

// App styles are now handled by Tailwind CSS

function App() {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    fetchCart();
  }, []);

  useEffect(() => {
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  }, [cart]);

  const fetchCart = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/cart');
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (product) => {
    try {
      await axios.post('http://localhost:5000/api/cart', { product_id: product.id });
      fetchCart();
      alert(`${product.name} added to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const closeProductModal = () => {
    setShowProductModal(false);
    setSelectedProduct(null);
  };

  const openCart = () => {
    setShowCart(true);
  };

  const closeCart = () => {
    setShowCart(false);
  };

  const openCheckout = () => {
    setShowCheckout(true);
    setShowCart(false);
  };

  const closeCheckout = () => {
    setShowCheckout(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 font-inter">
      <Header cartCount={cartCount} onCartClick={openCart} onCategoryChange={setCategory} />
      <div id="hero">
        <Hero />
      </div>
      <div id="products">
        <ProductList category={category} onCategoryChange={setCategory} onAddToCart={addToCart} onProductClick={openProductDetail} />
      </div>
      <div id="subscribe">
        <Subscribe />
      </div>
      <div id="footer">
        <Footer />
      </div>

      {showProductModal && (
        <ProductDetailModal product={selectedProduct} onClose={closeProductModal} onAddToCart={addToCart} />
      )}
      {showCart && (
        <Cart cart={cart} onClose={closeCart} onCheckout={openCheckout} onUpdateCart={fetchCart} />
      )}
      {showCheckout && (
        <Checkout cart={cart} onClose={closeCheckout} onSuccess={() => { setCart([]); setCartCount(0); closeCheckout(); }} />
      )}

      <ChatWidget />
    </div>
  );
}

export default App;
