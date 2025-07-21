import React from 'react';
import botAvatar from '../assets/bot-avatar.jpg';

const Message = ({ text, sender }) => {
  return (
    <div className={`message-container message-${sender}`}>
      {sender === 'bot' && (
        <img src={botAvatar} alt="Bot" className="message-avatar" />
      )}
      <div className={`message-bubble ${sender}-bubble`}>
        {text}
      </div>
    </div>
  );
};

export default Message;