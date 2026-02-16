import React from 'react';
import { useCart } from '../context/CartContext';

const ProductModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = React.useState(1);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    onClose();
  };

  const increaseQty = () => setQuantity(prev => prev + 1);
  const decreaseQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <>
      <div className="modal-overlay-product" onClick={onClose}></div>
      <div className="product-modal">
        <button className="modal-close-btn" onClick={onClose}>✕</button>
        
        <div className="product-modal-content">
          {/* Left Side - Image */}
          <div className="product-modal-image">
            <div className="image-3d-container">
              <img src={product.image} alt={product.name} className="rotating-image" />
              <div className="image-glow"></div>
            </div>
          </div>

          {/* Right Side - Details */}
          <div className="product-modal-details">
            <span className="product-badge-modal">BEST SELLER</span>
            <h2 className="product-modal-title">{product.name}</h2>
            <p className="product-modal-description">{product.description}</p>
            
            <div className="product-modal-rating">
              <span className="stars-large">⭐⭐⭐⭐⭐</span>
              <span className="rating-text">(4.9/5.0) 250+ reviews</span>
            </div>

            <div className="product-modal-price">
              <span className="price-label-modal">Harga</span>
              <span className="price-value-modal">{product.price}</span>
            </div>

            <div className="product-modal-quantity">
              <span className="quantity-label">Jumlah:</span>
              <div className="quantity-selector">
                <button onClick={decreaseQty}>−</button>
                <span>{quantity}</span>
                <button onClick={increaseQty}>+</button>
              </div>
            </div>

            <button className="add-to-cart-modal" onClick={handleAddToCart}>
              <span>🛒</span>
              <span>Tambah ke Keranjang</span>
            </button>

            <div className="product-modal-info">
              <div className="info-item">
                <span className="info-icon">🕐</span>
                <span>Siap dalam 10-15 menit</span>
              </div>
              <div className="info-item">
                <span className="info-icon">🔥</span>
                <span>Disajikan hangat & fresh</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductModal;
