import React from 'react';
import { useCart } from '../context/CartContext';

const MenuCard = ({ menu, isCompact }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(menu);
  };

  if (isCompact) {
    return (
      <button className="add-to-cart-compact" onClick={handleAddToCart}>
        + Add
      </button>
    );
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={menu.image} alt={menu.name} />
        <span className="product-badge">Best Seller</span>
      </div>
      <div className="product-info">
        <h3 className="product-name">{menu.name}</h3>
        <p className="product-description">{menu.description}</p>
        <div className="product-rating">
          <span className="stars">⭐⭐⭐⭐⭐</span>
          <span className="rating-count">(4.9)</span>
        </div>
        <div className="product-footer">
          <div className="product-price">
            <span className="price-label">Harga</span>
            <span className="price-value">{menu.price}</span>
          </div>
          <button className="add-to-cart" onClick={handleAddToCart}>
            <span>🛒</span>
            <span>Pesan</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
