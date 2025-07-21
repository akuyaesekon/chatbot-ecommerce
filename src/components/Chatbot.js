import React, { useState, useEffect, useRef } from 'react';
import ChatHeader from './ChatHeader';
import Message from './Message';
import ProductList from './ProductList';
import Cart from './Cart';
import botAvatar from '../assets/bot-avatar.jpg';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! Welcome to AsekosiGo ShopBot. How can I assist you today?", sender: "bot" },
    { text: "You can say things like 'show me products', 'view my cart', or 'I want to checkout'", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [showProducts, setShowProducts] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);
  
 const products = [
  { id: 1, name: "Wireless Bluetooth Headphones", price: 12000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200" },
  { id: 2, name: "Smart Watch with Fitness Tracker", price: 18000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200" },
  { id: 3, name: "Portable Bluetooth Speaker", price: 8500, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=200" },
  { id: 4, name: "Wireless Charging Pad", price: 3500, image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200" },
  { id: 5, name: "Noise Cancelling Headphones", price: 25000, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200" },
  { id: 6, name: "Smartphone Gimbal Stabilizer", price: 9500, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200" },
];

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, showProducts, showCart]);

  const handleSendMessage = () => {
    if (input.trim() === "") return;

    // Add user message
    const userMessage = { text: input, sender: "user" };
    setMessages([...messages, userMessage]);
    setInput("");

    // Process the message and generate bot response
    setTimeout(() => {
      processUserMessage(input);
    }, 800);
  };

  const processUserMessage = (message) => {
    const lowerMessage = message.toLowerCase();
    let response = "";
    let action = null;

    if (lowerMessage.includes("product") || lowerMessage.includes("item") || lowerMessage.includes("show me") || lowerMessage.includes("view")) {
      response = "Here are our products. Click on any item to add it to your cart.";
      action = () => setShowProducts(true);
    } 
    else if (lowerMessage.includes("cart") || lowerMessage.includes("basket")) {
      response = cart.length > 0 
        ? "Here's your current cart. You can proceed to checkout or keep shopping." 
        : "Your cart is currently empty. Would you like to view our products?";
      action = () => setShowCart(true);
    } 
    else if (lowerMessage.includes("order") || lowerMessage.includes("checkout") || lowerMessage.includes("buy")) {
      if (cart.length > 0) {
        response = `Your order for ${cart.length} items (Total: Ksh${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}) has been placed! Thank you for shopping with us.`;
        action = () => {
          setCart([]);
          setShowCart(false);
        };
      } else {
        response = "Your cart is empty. Please add some products first.";
      }
    } 
    else if (lowerMessage.includes("hello") || lowerMessage.includes("Hi") || lowerMessage.includes("hey")) {
      response = "Hello! How can I assist you today?";
    } 
    else if (lowerMessage.includes("thank")) {
      response = "You're welcome! Is there anything else I can help you with?";
    } 
    else {
      response = "I'm not sure how to help with that. You can ask to 'view products', 'show my cart', or 'checkout'.";
    }

    // Add bot response
    setMessages(prev => [...prev, { text: response, sender: "bot" }]);
    
    // Execute any associated action
    if (action) {
      action();
    }
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    setMessages(prev => [
      ...prev,
      { text: `Added ${product.name} to cart.`, sender: "user" },
      { text: `${product.name} has been added to your cart for Ksh${product.price.toFixed(2)}. Would you like to view your cart or continue shopping?`, sender: "bot" }
    ]);
    setShowProducts(false);
  };

  const removeFromCart = (index) => {
    const removedItem = cart[index];
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    setMessages(prev => [
      ...prev,
      { text: `Removed ${removedItem.name} from cart.`, sender: "user" },
      { text: `${removedItem.name} has been removed from your cart.`, sender: "bot" }
    ]);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    const orderSummary = cart.map(item => 
      `${item.name} - $${item.price.toFixed(2)}`
    ).join("\n");
    
    setMessages(prev => [
      ...prev,
      { text: "I'd like to checkout", sender: "user" },
      { text: `Your order has been placed!\n\nOrder Summary:\n${orderSummary}\n\nTotal: Ksh${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}\n\nThank you for your purchase!`, sender: "bot" }
    ]);
    
    setCart([]);
    setShowCart(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      <ChatHeader 
        cartCount={cart.length} 
        toggleCart={() => {
          setShowCart(!showCart);
          setShowProducts(false);
        }} 
      />
      
      <div className="chat-messages">
        {messages.map((message, index) => (
          <Message key={index} text={message.text} sender={message.sender} />
        ))}
        
        {showProducts && (
          <ProductList 
            products={products} 
            onAddToCart={addToCart} 
            onClose={() => setShowProducts(false)}
          />
        )}
        
        {showCart && (
          <Cart 
            cart={cart} 
            onRemove={removeFromCart} 
            onCheckout={handleCheckout}
            onClose={() => setShowCart(false)}
          />
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      <div className="chat-input">
        <div className="input-row">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="message-input"
          />
          <button onClick={handleSendMessage} className="send-button">
            Send
          </button>
        </div>
        <div className="action-buttons">
          <button 
            onClick={() => {
              setShowProducts(true);
              setShowCart(false);
              setMessages(prev => [
                ...prev,
                { text: "Show me products", sender: "user" },
                { text: "Here are our products. Click on any item to add it to your cart.", sender: "bot" }
              ]);
            }}
            className="action-button"
          >
            View Products
          </button>
          <button 
            onClick={() => {
              setShowCart(true);
              setShowProducts(false);
              setMessages(prev => [
                ...prev,
                { text: "Show my cart", sender: "user" },
                { text: cart.length > 0 
                  ? "Here's your current cart. You can proceed to checkout or keep shopping." 
                  : "Your cart is currently empty. Would you like to view our products?", 
                  sender: "bot" }
              ]);
            }}
            className="action-button"
          >
            View Cart ({cart.length})
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;