import React, { useState, useRef, useEffect } from 'react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm Beauty Assistant 💗 How can I help you find the perfect skincare products today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    // Skin type responses
    if (message.includes('dry skin') || message.includes('dry')) {
      return "For dry skin, I recommend our Velvet Rose Night Cream and Lip Therapy Balm. They're deeply hydrating and perfect for moisture-starved skin!";
    }

    if (message.includes('oily skin') || message.includes('oily') || message.includes('acne')) {
      return "For oily or acne-prone skin, try our Pure Balance Clay Mask and HydraPure Toner. They help control oil and clear pores without drying out your skin.";
    }

    if (message.includes('sensitive skin') || message.includes('sensitive')) {
      return "For sensitive skin, our Zen Garden Face Oil and Cloud Nine Moisturizer are gentle and soothing. They're perfect for calming irritated skin.";
    }

    // Product recommendations
    if (message.includes('glow') || message.includes('brighten') || message.includes('dull')) {
      return "To achieve that radiant glow, I recommend GlowBoost Vitamin C Drops and Luminous Glow Mask. They're our bestsellers for brightening!";
    }

    if (message.includes('anti-aging') || message.includes('wrinkles') || message.includes('aging')) {
      return "For anti-aging, try Radiance Renewal Serum and Velvet Rose Night Cream. They contain peptides and vitamin C for youthful skin.";
    }

    // Routine recommendations
    if (message.includes('routine') || message.includes('morning') || message.includes('night')) {
      return "Here's a simple routine: Morning - Cleanser → Toner → Moisturizer → Serum. Night - Cleanser → Treatment Mask (2x/week) → Night Cream → Oil.";
    }

    // Price-based recommendations
    if (message.includes('budget') || message.includes('cheap') || message.includes('affordable')) {
      return "Our most affordable options are Daily Bright Cleanser ($39), Lip Therapy Balm ($28), and SoftTouch Makeup Brushes ($29). Great quality at great prices!";
    }

    // General responses
    if (message.includes('help') || message.includes('recommend')) {
      return "I'd be happy to help! Tell me about your skin type (dry, oily, sensitive) or concerns (acne, aging, dullness) and I'll recommend the perfect products!";
    }

    // Default response
    return "That's interesting! For personalized recommendations, tell me about your skin type or concerns. I'm here to help you find the perfect beauty products! 💕";
  };

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate bot response after a short delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 animate-bounce"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
        )}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 h-96 bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <h3 className="font-semibold">Beauty Assistant 💗</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-pink-100 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-pink-50 to-white">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                      : 'bg-white text-gray-800 shadow-md border border-pink-100'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-pink-100' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-pink-100">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about any product..."
                className="flex-1 px-4 py-2 border border-pink-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent text-sm"
              />
              <button
                onClick={handleSendMessage}
                className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-2 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;