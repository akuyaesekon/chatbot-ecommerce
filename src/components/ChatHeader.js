import React from 'react';
import botAvatar from '../assets/bot-avatar.jpg';
import '../styles.css';

const ChatHeader = ({ cartCount, toggleCart }) => {
  return (
    <div className="chat-header">
      <div className="header-content">
        <img src={botAvatar} alt="Bot Avatar" className="header-avatar" />
        <h3>ShopBot Assistant</h3>
      </div>
      <button className="cart-button" onClick={toggleCart}>
        <span className="cart-icon">🛒</span>
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </button>
    </div>
  );
};

export default ChatHeader;