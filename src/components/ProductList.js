import React from 'react';

const ProductList = ({ products, onAddToCart, onClose }) => {
  return (
    <div className="product-list">
      <div className="product-header">
        <h4>Our Products</h4>
        <button onClick={onClose} className="close-button">
          ×
        </button>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="product-card"
            onClick={() => onAddToCart(product)}
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="product-image" 
            />
            <div className="product-info">
              <div className="product-name">{product.name}</div>
              <div className="product-price">Ksh {product.price.toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;