import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiTruck, FiShield, FiRefreshCw, FiMinus, FiPlus, FiChevronRight } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const allProducts = [
  { id: 1, name: 'Pink & Silver Floral Silk', price: 12500, originalPrice: 15000, image: '/images/saree-product-1.png', fabric: 'Floral Silk', category: 'silk', occasion: 'wedding', badge: 'Bestseller', badgeType: 'bestseller', description: 'A magnificent floral patterned pink silk saree adorned with intricate handwoven silver zari threads and premium border details.', details: { length: '6.3 meters', width: '1.1 meters', weight: '750g', care: 'Dry clean only', origin: 'Banaras, India' } },
  { id: 2, name: 'Traditional Red Banarasi', price: 8500, image: '/images/saree-product-2.png', fabric: 'Banarasi Silk', category: 'banarasi', occasion: 'festivals', badge: 'New', badgeType: 'new', description: 'Classic crimson red Banarasi saree masterfully handwoven with dense gold brocade zari patterns for traditional bridal grandeur.', details: { length: '6.2 meters', width: '1.1 meters', weight: '850g', care: 'Dry clean only', origin: 'Varanasi, India' } },
  { id: 3, name: 'Kerala Kasavu Silk', price: 18000, originalPrice: 22000, image: '/images/saree-product-3.png', fabric: 'Kasavu Silk', category: 'kasavu', occasion: 'party', badge: 'Sale', badgeType: 'sale', description: 'Elegantly designed authentic ivory and gold Kerala Kasavu saree featuring rich golden borders and hand-loomed patterns.', details: { length: '6.0 meters', width: '1.1 meters', weight: '700g', care: 'Dry clean only', origin: 'Kerala, India' } },
  { id: 4, name: 'Royal Gold Kanjeevaram', price: 25000, image: '/images/saree-product-4.png', fabric: 'Kanjeevaram Silk', category: 'kanjeevaram', occasion: 'wedding', description: 'Stunning golden Kanjeevaram saree hand-woven by hereditary artisans with heavy pure gold zari threads and matching pallu.', details: { length: '6.3 meters', width: '1.1 meters', weight: '900g', care: 'Dry clean only', origin: 'Kanchipuram, India' } },
  { id: 5, name: 'Midnight Gold Silk', price: 15000, image: '/images/saree-5.jpg', fabric: 'Kanjeevaram', category: 'kanjeevaram', occasion: 'bridal', badge: 'Limited', badgeType: 'limited', description: 'Sophisticated deep black and gold silk saree woven with traditional motifs for evening elegance.', details: { length: '6.2 meters', width: '1.1 meters', weight: '800g', care: 'Dry clean only', origin: 'Kanchipuram, India' } },
  { id: 6, name: 'Blush Pink Silk', price: 11000, image: '/images/saree-6.jpg', fabric: 'Floral Silk', category: 'silk', occasion: 'casual', description: 'A beautiful lightweight floral silk saree in pastel blush pink, perfect for everyday luxury.', details: { length: '6.3 meters', width: '1.1 meters', weight: '450g', care: 'Dry clean only', origin: 'Banaras, India' } },
  { id: 7, name: 'Ruby Red Banarasi', price: 7200, image: '/images/saree-7.jpg', fabric: 'Banarasi Silk', category: 'banarasi', occasion: 'festivals', badge: 'New', badgeType: 'new', description: 'Traditional ruby red Banarasi with fine gold checks.', details: { length: '6.3 meters', width: '1.1 meters', weight: '780g', care: 'Dry clean only', origin: 'Varanasi, India' } },
  { id: 8, name: 'Ivory Gold Kasavu', price: 13500, image: '/images/saree-8.jpg', fabric: 'Kasavu Silk', category: 'kasavu', occasion: 'casual', description: 'Minimalistic ivory and gold Kasavu for traditional rituals.', details: { length: '6.2 meters', width: '1.1 meters', weight: '600g', care: 'Dry clean only', origin: 'Kerala, India' } },
  { id: 9, name: 'Royal Purple Ikat', price: 16500, image: '/images/saree-3.jpg', fabric: 'Ikat Silk', category: 'ikat', occasion: 'party', badge: 'Exclusive', badgeType: 'new', description: 'Gorgeous royal purple Pochampally Ikat silk saree with geometric patterns.', details: { length: '6.2 meters', width: '1.1 meters', weight: '650g', care: 'Dry clean only', origin: 'Pochampally, India' } },
  { id: 10, name: 'Imperial Gold Pattern', price: 21000, image: '/images/saree-4.jpg', fabric: 'Zari Silk', category: 'bridal', occasion: 'wedding', badge: 'Premium', badgeType: 'limited', description: 'Dense zari brocade wedding saree for traditional luxury look.', details: { length: '6.3 meters', width: '1.1 meters', weight: '880g', care: 'Dry clean only', origin: 'Kanchipuram, India' } },
];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = allProducts.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/shop')}>
          Back to Shop
        </button>
      </div>
    );
  }

  const relatedProducts = allProducts
    .filter(p => p.id !== product.id && (p.category === product.category || p.fabric === product.fabric))
    .slice(0, 4);

  const images = [product.image, product.image, product.image, product.image];

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
  };



  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <span onClick={() => navigate('/')}>Home</span>
          <FiChevronRight />
          <span onClick={() => navigate('/shop')}>Shop</span>
          <FiChevronRight />
          <span className="current">{product.name}</span>
        </nav>

        <div className="product-detail-grid">
          {/* Image Gallery */}
          <motion.div 
            className="product-gallery"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="main-image">
              <img src={images[selectedImage]} alt={product.name} />
              {product.badge && (
                <span className={`gallery-badge ${product.badgeType}`}>{product.badge}</span>
              )}
              {discount > 0 && (
                <span className="gallery-discount">-{discount}%</span>
              )}
            </div>
            <div className="thumbnail-row">
              {images.map((img, index) => (
                <button
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            className="product-info-detail"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="product-header">
              <span className="product-fabric-tag">{product.fabric}</span>
              <h1>{product.name}</h1>
              <div className="product-rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
                <span className="rating-text">(24 Reviews)</span>
              </div>
            </div>

            <div className="product-price-detail">
              <span className="current-price">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice && (
                <span className="original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              )}
              {discount > 0 && (
                <span className="discount-badge">Save {discount}%</span>
              )}
            </div>

            <div className="product-actions">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><FiMinus /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}><FiPlus /></button>
              </div>

              <div className="action-buttons">
                <motion.button 
                  className="btn btn-primary add-to-cart"
                  onClick={handleAddToCart}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiShoppingCart /> Add to Cart
                </motion.button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="trust-badges">
              <div className="trust-badge">
                <FiTruck />
                <span>Free Shipping</span>
              </div>
              <div className="trust-badge">
                <FiShield />
                <span>Authentic</span>
              </div>
              <div className="trust-badge">
                <FiRefreshCw />
                <span>7-Day Returns</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="product-tabs">
              <div className="tab-buttons">
                <button 
                  className={activeTab === 'description' ? 'active' : ''}
                  onClick={() => setActiveTab('description')}
                >
                  Description
                </button>
                <button 
                  className={activeTab === 'details' ? 'active' : ''}
                  onClick={() => setActiveTab('details')}
                >
                  Details
                </button>
                <button 
                  className={activeTab === 'reviews' ? 'active' : ''}
                  onClick={() => setActiveTab('reviews')}
                >
                  Reviews
                </button>
              </div>

              <div className="tab-content">
                {activeTab === 'description' && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {product.description}
                  </motion.p>
                )}
                {activeTab === 'details' && product.details && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="details-table"
                  >
                    {Object.entries(product.details).map(([key, value]) => (
                      <div key={key} className="detail-row">
                        <span className="detail-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                        <span className="detail-value">{value}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
                {activeTab === 'reviews' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="reviews-list"
                  >
                    <div className="review-item">
                      <div className="review-header">
                        <span className="reviewer-name">Priya S.</span>
                        <div className="review-stars">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="star">★</span>
                          ))}
                        </div>
                      </div>
                      <p>Absolutely beautiful saree! The quality exceeded my expectations.</p>
                    </div>
                    <div className="review-item">
                      <div className="review-header">
                        <span className="reviewer-name">Ananya R.</span>
                        <div className="review-stars">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="star">★</span>
                          ))}
                        </div>
                      </div>
                      <p>Perfect for my sister's wedding. Everyone asked where I got it from!</p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="related-products section">
            <div className="section-header">
              <h2 className="section-title">You May Also Like</h2>
              <div className="luxury-divider">
                <span className="luxury-divider-icon">✦</span>
              </div>
            </div>
            <div className="products-grid">
              {relatedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
