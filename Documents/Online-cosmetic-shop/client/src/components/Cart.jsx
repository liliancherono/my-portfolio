import React from 'react';
import axios from 'axios';

const Cart = ({ cart, onClose, onCheckout, onUpdateCart }) => {
  const updateQuantity = async (productId, quantity) => {
    if (quantity <= 0) {
      await axios.delete(`http://localhost:5000/api/cart/${productId}`);
    } else {
      await axios.put(`http://localhost:5000/api/cart/${productId}`, { quantity });
    }
    onUpdateCart();
  };

  const removeItem = async (productId) => {
    await axios.delete(`http://localhost:5000/api/cart/${productId}`);
    onUpdateCart();
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none"
        >
          &times;
        </button>

        {/* Title */}
        <h2 className="font-playfair text-2xl font-bold text-gray-800 mb-6 pt-6 px-6">Your Cart</h2>

        <div className="px-6 pb-6">
          {cart.length === 0 ? (
            <p className="text-center text-gray-500 italic py-8">Your cart is empty.</p>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-4 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center py-4 border-b border-gray-200">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg mr-4"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{item.name}</h3>
                      <p className="text-pink-600 font-medium">${item.price}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 bg-pink-50 border border-pink-200 rounded-full flex items-center justify-center font-bold text-pink-600 hover:bg-pink-100"
                        >
                          -
                        </button>
                        <span className="font-semibold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 bg-pink-50 border border-pink-200 rounded-full flex items-center justify-center font-bold text-pink-600 hover:bg-pink-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-full text-sm hover:bg-red-600 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="text-right mb-6">
                <p className="text-xl font-bold text-gray-800">Total: ${total.toFixed(2)}</p>
              </div>

              {/* Checkout Button */}
              <button
                onClick={onCheckout}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 px-6 rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;