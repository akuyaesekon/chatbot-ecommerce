import React from 'react';

const Cart = ({ cart, onRemove, onCheckout, onClose }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h4>Your Cart</h4>
        <button onClick={onClose} className="close-button">
          ×
        </button>
      </div>
      
      {cart.length === 0 ? (
        <div className="empty-cart">Your cart is empty</div>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <img 
                src={item.image} 
                alt={item.name} 
                className="cart-item-image" 
              />
              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">Ksh{item.price.toFixed(2)}</div>
              </div>
              <button 
                onClick={() => onRemove(index)}
                className="remove-button"
              >
                ×
              </button>
            </div>
          ))}
          
          <div className="cart-total">
            <span>Total:</span>
            <span>Ksh{total.toFixed(2)}</span>
          </div>
          
          <button 
            onClick={onCheckout}
            className="checkout-button"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;