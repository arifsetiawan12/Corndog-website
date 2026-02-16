import React, { useState } from 'react';
import MenuCard from '../components/MenuCard';
import Cart from '../components/Cart';
import ProductModal from '../components/ProductModal';
import { menuData } from '../data/menu';
import { useCart } from '../context/CartContext';

const Landing = () => {
  const { getTotalItems, toggleCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeProductModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  const slides = [
    {
      id: 1,
      title: "CORNDOG ENAK\n& MURAH",
      subtitle: "Juicy & supremely tasty",
      image: "/images/1.jpg",
      bg: "linear-gradient(135deg, #FFD93D 0%, #FFA500 50%, #FF6B35 100%)"
    },
    {
      id: 2,
      title: "SOUP KOREAN\nAUTHENTIC",
      subtitle: "Warm & deliciously comforting",
      image: "/images/2.jpeg",
      bg: "linear-gradient(135deg, #FF6B6B 0%, #FF5252 50%, #E63946 100%)"
    },
    {
      id: 3,
      title: "PROMO SPESIAL\nHARI INI",
      subtitle: "Diskon hingga 30%",
      image: "/images/3.jpg",
      bg: "linear-gradient(135deg, #06D6A0 0%, #1B9AAA 50%, #118AB2 100%)"
    }
  ];

  // Auto slide
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // 5 detik
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Filter by search
  const filteredBySearch = menuData.filter((menu) =>
    menu.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter by category
  const filteredByCategory = filteredBySearch.filter((menu) => {
    if (selectedCategory === 'Semua') return true;
    if (selectedCategory === 'Keju') return menu.name.toLowerCase().includes('keju') || menu.name.toLowerCase().includes('mozarella');
    if (selectedCategory === 'Pedas') return menu.name.toLowerCase().includes('spicy');
    if (selectedCategory === 'Best Seller') return menu.id <= 3;
    if (selectedCategory === 'Paket') return menu.name.toLowerCase().includes('combo');
    return true;
  });

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="navbar-new">
        <div className="nav-container-new">
          <div className="nav-brand-new">
            <span className="brand-icon-new">🌭</span>
            <span className="brand-text">Corndog Store</span>
          </div>
          <div className="nav-menu">
            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="nav-actions-new">
            <button className="order-btn-nav">ORDER NOW</button>
            <button className="cart-btn-nav" onClick={toggleCart}>
              🛒
              {getTotalItems() > 0 && (
                <span className="cart-badge">{getTotalItems()}</span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Cart Sidebar */}
      <Cart />

      {/* Product Modal */}
      <ProductModal 
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={closeProductModal}
      />

      {/* Hero Section */}
      <section className="hero-new" id="home">
        <div className="hero-wrapper">
          {/* Diagonal Split Background */}
          <div className="hero-split-bg">
            <div className="split-left"></div>
            <div className="split-right"></div>
            <div className="diagonal-line"></div>
          </div>

          <div className="hero-container">
            <div className="hero-content-new">
              <h1 className="hero-title-new slide-in-left">
                SUPER<br/>
                <span className="highlight-text">DELICIOUS</span><br/>
                {slides[currentSlide].title.split('\n')[0]}
              </h1>
              
              <div className="promo-badge slide-in-left-delay">
                <span className="promo-percent">30%</span>
                <span className="promo-text">OFF</span>
                <small>LIMITED OFFER</small>
              </div>

              <button className="hero-cta-btn slide-in-left-delay2">ORDER NOW</button>

              <div className="hero-info slide-in-left-delay2">
                <div className="info-row">
                  <span className="info-icon">🚚</span>
                  <span>FREE HOME DELIVERY</span>
                </div>
                <div className="info-row">
                  <span className="info-icon">📱</span>
                  <span>0823-8499-6112</span>
                </div>
              </div>
            </div>

            <div className="hero-image-new">
              <img 
                src={slides[currentSlide].image} 
                alt="Product" 
                className="hero-product-img slide-in-right" 
                key={currentSlide}
              />
              <div className="product-shadow"></div>
            </div>
          </div>
          
          {/* Slide Controls */}
          <button className="slide-arrow slide-prev" onClick={prevSlide}>‹</button>
          <button className="slide-arrow slide-next" onClick={nextSlide}>›</button>
          
          {/* Slide Dots */}
          <div className="hero-dots">
            {slides.map((_, index) => (
              <span
                key={index}
                className={`dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              ></span>
            ))}
          </div>

          {/* Thumbnail Navigation */}
          <div className="hero-thumbnails">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`thumbnail ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              >
                <img src={slide.image} alt={`Slide ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="menu-new" id="menu">
        <div className="menu-header-new">
          <h2 className="menu-title-new">Our Menu</h2>
          <div className="menu-tabs">
            {['Semua', 'Keju', 'Pedas', 'Best Seller', 'Paket'].map((category) => (
              <button
                key={category}
                className={`menu-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid-new">
          {filteredByCategory.map((menu) => (
            <div key={menu.id} className="menu-item-new" onClick={() => openProductModal(menu)}>
              <div className="menu-item-image">
                <img src={menu.image} alt={menu.name} />
              </div>
              <h3 className="menu-item-name">{menu.name}</h3>
              <p className="menu-item-desc">{menu.description}</p>
              <div className="menu-item-footer">
                <span className="menu-item-price">{menu.price}</span>
                <button className="add-btn-new" onClick={(e) => {
                  e.stopPropagation();
                  openProductModal(menu);
                }}>
                  + Add
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pagination">
          <span className="page-num active">1</span>
          <span className="page-num">2</span>
          <span className="page-num">3</span>
          <span className="page-dots">...</span>
          <span className="page-num">10</span>
        </div>
      </section>

      {/* Location Section */}
      <section className="location-section" id="contact">
        <h2 className="location-title">Locations</h2>
        <div className="location-tabs">
          <button className="location-tab active">Sawahlunto</button>
        </div>
        <div className="location-content">
          <div className="location-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15958.234567890123!2d100.77777777777778!3d-0.6833333333333333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e2ab7f0e7c8b8b9%3A0x1234567890abcdef!2sSawahlunto%2C%20Kota%20Sawahlunto%2C%20Sumatera%20Barat!5e0!3m2!1sid!2sid!4v1234567890123"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
          <div className="location-info">
            <h3>Desa Muaro Kalaban</h3>
            <p>Sebelah Kedai Yul, Sawahlunto</p>
            <div className="location-details">
              <p><strong>Corndog Store Sawahlunto</strong></p>
              <p>📞 0823-8499-6112</p>
              <p>🕐 Senin-Minggu: 15:00 - 21:00 WIB</p>
              <p>📍 Lokasi: Desa Muaro Kalaban, Sebelah Kedai Yul</p>
              <button className="direction-btn">DIRECTIONS</button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="gallery-grid">
          <img src="/images/1.jpg" alt="Gallery 1" />
          <img src="/images/2.jpeg" alt="Gallery 2" />
          <img src="/images/3.jpg" alt="Gallery 3" />
          <img src="/images/4.jpeg" alt="Gallery 4" />
          <img src="/images/1.jpg" alt="Gallery 5" />
          <img src="/images/2.jpeg" alt="Gallery 6" />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-new">
        <div className="footer-content-new">
          <div className="footer-brand">
            <span className="footer-icon">🌭</span>
            <h3>Corndog Store</h3>
            <p>Follow us on social</p>
            <div className="social-icons">
              <span>📘</span>
              <span>📷</span>
              <span>🐦</span>
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Menu</h4>
              <a href="#menu">All Menu</a>
              <a href="#menu">Best Seller</a>
              <a href="#menu">Promo</a>
            </div>
            <div className="footer-col">
              <h4>Kontak</h4>
              <a href="#contact">📱 0823-8499-6112</a>
              <a href="#contact">📍 Muaro kalaban, Sawahlunto</a>
              <a href="#location">Jam: 15:00 - 21:00 WIB</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom-new">
          <p>© 2026 Corndog Store Muaro Kalaban. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
