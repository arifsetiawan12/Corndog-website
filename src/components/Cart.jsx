import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    getItemsTotal,
    isCartOpen,
    toggleCart,
    clearCart,
    deliveryMethod,
    setDeliveryMethod,
    deliveryAddress,
    setDeliveryAddress,
    deliveryFee,
    setDeliveryFee,
  } = useCart();

  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Keranjang masih kosong!');
      return;
    }

    if (deliveryMethod === 'delivery' && !deliveryAddress.trim()) {
      alert('Mohon isi alamat pengiriman!');
      return;
    }

    if (deliveryMethod === 'delivery' && deliveryFee === 0) {
      alert('Mohon isi ongkir terlebih dahulu (min. Rp 3.000)!');
      return;
    }

    if (deliveryMethod === 'delivery' && deliveryFee < 3000) {
      alert('Ongkir minimal Rp 3.000!');
      return;
    }

    setShowCheckoutModal(true);
  };

  const handleSendToWhatsApp = () => {
    let message = '🛒 *PESANAN BARU*\n\n';
    message += '📋 *Detail Pesanan:*\n';
    
    cartItems.forEach((item, index) => {
      message += `\n${index + 1}. ${item.name}\n`;
      message += `   Jumlah: ${item.quantity}x\n`;
      message += `   Harga: ${item.price}\n`;
      message += `   Subtotal: Rp ${(parseInt(item.price.replace(/\D/g, '')) * item.quantity).toLocaleString('id-ID')}\n`;
    });

    message += `\n━━━━━━━━━━━━━━━━━━\n`;
    message += `Subtotal Pesanan: Rp ${getItemsTotal().toLocaleString('id-ID')}\n`;

    if (deliveryMethod === 'delivery') {
      message += `\n🚚 *Metode Pengiriman:* Diantar\n`;
      message += `📍 *Alamat:* ${deliveryAddress}\n`;
      message += `💰 *Ongkir:* Rp ${deliveryFee.toLocaleString('id-ID')}\n`;
      message += `📦 *Area:* Sawahlunto dan sekitarnya\n`;
    } else {
      message += `\n🏃 *Metode Pengiriman:* Jemput Sendiri\n`;
      message += `📍 *Lokasi Ambil:* Desa Muaro Kalaban, Sebelah Kedai Yul\n`;
      message += `💰 *Ongkir:* Gratis\n`;
    }

    message += `\n━━━━━━━━━━━━━━━━━━\n`;
    message += `💵 *TOTAL BAYAR: Rp ${getTotalPrice().toLocaleString('id-ID')}*\n\n`;
    
    message += `💳 *Pembayaran via DANA:*\n`;
    message += `Nomor: 0823-8499-6112\n`;
    message += `a.n. Corndog Store\n\n`;
    
    message += `📸 *Mohon kirim bukti transfer (screenshot) setelah pembayaran.*\n\n`;
    message += `Terima kasih! 🙏`;

    const whatsappUrl = `https://wa.me/6282384996112?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    clearCart();
    toggleCart();
    setShowCheckoutModal(false);
  };

  const formatPrice = (price) => {
    return parseInt(price.replace(/\D/g, '')).toLocaleString('id-ID');
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={toggleCart}></div>
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2>Keranjang Belanja</h2>
          <button className="cart-close" onClick={toggleCart}>✕</button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <span className="empty-icon">🛒</span>
              <p>Keranjang masih kosong</p>
              <small>Yuk, mulai belanja!</small>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p className="cart-item-price">Rp {formatPrice(item.price)}</p>
                    <div className="cart-item-actions">
                      <div className="quantity-control">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Delivery Method Selection */}
              <div className="delivery-section">
                <h3>Metode Pengiriman</h3>
                <div className="delivery-options">
                  <label className={`delivery-option ${deliveryMethod === 'pickup' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="delivery"
                      value="pickup"
                      checked={deliveryMethod === 'pickup'}
                      onChange={(e) => {
                        setDeliveryMethod(e.target.value);
                        setDeliveryFee(0);
                      }}
                    />
                    <div className="option-content">
                      <span className="option-icon">🏃</span>
                      <div>
                        <strong>Jemput Sendiri</strong>
                        <small>Gratis Ongkir</small>
                      </div>
                    </div>
                  </label>

                  <label className={`delivery-option ${deliveryMethod === 'delivery' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="delivery"
                      value="delivery"
                      checked={deliveryMethod === 'delivery'}
                      onChange={(e) => setDeliveryMethod(e.target.value)}
                    />
                    <div className="option-content">
                      <span className="option-icon">🚚</span>
                      <div>
                        <strong>Diantar</strong>
                        <small>Mulai dari Rp 3.000</small>
                      </div>
                    </div>
                  </label>
                </div>

                {deliveryMethod === 'delivery' && (
                  <div className="delivery-details">
                    <input
                      type="text"
                      placeholder="Masukkan alamat lengkap..."
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="address-input"
                    />
                    <input
                      type="number"
                      placeholder="Masukkan ongkir (min. Rp 3.000)"
                      value={deliveryFee || ''}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 0;
                        if (value >= 3000 || value === 0) {
                          setDeliveryFee(value);
                        }
                      }}
                      min="3000"
                      step="1000"
                      className="ongkir-input"
                    />
                    <small className="ongkir-note">💡 Ongkir mulai dari Rp 3.000 tergantung jarak</small>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="price-breakdown">
              <div className="price-row">
                <span>Subtotal Pesanan:</span>
                <span>Rp {getItemsTotal().toLocaleString('id-ID')}</span>
              </div>
              <div className="price-row">
                <span>Ongkir:</span>
                <span>
                  {deliveryMethod === 'delivery' 
                    ? `Rp ${deliveryFee.toLocaleString('id-ID')}`
                    : 'Gratis'}
                </span>
              </div>
              <div className="cart-total">
                <span>Total Bayar:</span>
                <span className="total-price">
                  Rp {getTotalPrice().toLocaleString('id-ID')}
                </span>
              </div>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Lanjut Checkout
            </button>
          </div>
        )}
      </div>

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <>
          <div className="modal-overlay" onClick={() => setShowCheckoutModal(false)}></div>
          <div className="checkout-modal">
            <div className="modal-header">
              <h2>Konfirmasi Pesanan</h2>
              <button className="modal-close" onClick={() => setShowCheckoutModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="payment-info">
                <h3>💳 Pembayaran via DANA</h3>
                <div className="dana-info">
                  <p><strong>Nomor DANA:</strong></p>
                  <div className="dana-number">0823-8499-6112</div>
                  <p className="dana-name">a.n. Corndog Store</p>
                </div>
                <div className="payment-amount">
                  <p>Total yang harus dibayar:</p>
                  <div className="amount">Rp {getTotalPrice().toLocaleString('id-ID')}</div>
                </div>
                <div className="payment-instruction">
                  <p>📸 <strong>Setelah transfer, mohon kirim bukti screenshot pembayaran via WhatsApp</strong></p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowCheckoutModal(false)}>
                Batal
              </button>
              <button className="btn-confirm" onClick={handleSendToWhatsApp}>
                Kirim Pesanan ke WhatsApp
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Cart;
