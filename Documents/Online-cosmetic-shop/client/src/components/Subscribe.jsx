import React, { useState } from 'react';
import axios from 'axios';

const Subscribe = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/subscribe', { email });
      alert(response.data.message);
      setEmail('');
    } catch (error) {
      alert(error.response?.data?.error || 'Subscription failed');
    }
  };

  return (
    <section
      className="py-16 px-4 bg-gradient-to-r from-pink-100 via-purple-100 to-indigo-100 rounded-3xl mx-4 my-8 shadow-lg relative overflow-hidden animate-fade-in"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-6">
          <span className="text-6xl animate-float">🦋</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Join the Porto Beauty Club</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Subscribe for exclusive offers, beauty tips, early product access, and a 15% first-order discount.
        </p>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full bg-gradient-to-r from-pink-50 to-purple-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-300 text-gray-700"
              required
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-full shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              Subscribe
            </button>
          </div>
        </form>
        <p className="text-sm text-gray-500 mt-4">We respect your privacy. Unsubscribe anytime.</p>
      </div>
    </section>
  );
};

export default Subscribe;