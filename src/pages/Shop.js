import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiGrid, FiList, FiChevronDown, FiX } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const allProducts = [
  { id: 1, name: 'Pink & Silver Floral Silk', price: 12500, originalPrice: 15000, image: '/images/saree-product-1.png', fabric: 'Floral Silk', category: 'silk', occasion: 'wedding', badge: 'Bestseller', badgeType: 'bestseller' },
  { id: 2, name: 'Traditional Red Banarasi', price: 8500, image: '/images/saree-product-2.png', fabric: 'Banarasi Silk', category: 'banarasi', occasion: 'festivals', badge: 'New', badgeType: 'new' },
  { id: 3, name: 'Kerala Kasavu Silk', price: 18000, originalPrice: 22000, image: '/images/saree-product-3.png', fabric: 'Kasavu Silk', category: 'kasavu', occasion: 'party', badge: 'Sale', badgeType: 'sale' },
  { id: 4, name: 'Royal Gold Kanjeevaram', price: 25000, image: '/images/saree-product-4.png', fabric: 'Kanjeevaram Silk', category: 'kanjeevaram', occasion: 'wedding' },
  { id: 5, name: 'Midnight Gold Silk', price: 15000, image: '/images/saree-5.jpg', fabric: 'Kanjeevaram', category: 'kanjeevaram', occasion: 'bridal', badge: 'Limited', badgeType: 'limited' },
  { id: 6, name: 'Blush Pink Silk', price: 11000, image: '/images/saree-6.jpg', fabric: 'Floral Silk', category: 'silk', occasion: 'casual' },
  { id: 7, name: 'Ruby Red Banarasi', price: 7200, image: '/images/saree-7.jpg', fabric: 'Banarasi Silk', category: 'banarasi', occasion: 'festivals', badge: 'New', badgeType: 'new' },
  { id: 8, name: 'Ivory Gold Kasavu', price: 13500, image: '/images/saree-8.jpg', fabric: 'Kasavu Silk', category: 'kasavu', occasion: 'casual' },
  { id: 9, name: 'Royal Purple Ikat', price: 16500, image: '/images/saree-3.jpg', fabric: 'Ikat Silk', category: 'ikat', occasion: 'party', badge: 'Exclusive', badgeType: 'new' },
  { id: 10, name: 'Imperial Gold Pattern', price: 21000, image: '/images/saree-4.jpg', fabric: 'Zari Silk', category: 'bridal', occasion: 'wedding', badge: 'Premium', badgeType: 'limited' },
];

const Shop = () => {
  const { category } = useParams();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('search') || '';

  const [products, setProducts] = useState(allProducts);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState([0, 30000]);
  const [selectedFabrics, setSelectedFabrics] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const fabrics = [...new Set(allProducts.map(p => p.fabric))];

  useEffect(() => {
    let filtered = [...allProducts];

    // Filter by category
    if (category) {
      filtered = filtered.filter(p => 
        p.category === category.toLowerCase() || 
        p.occasion === category.toLowerCase()
      );
    }

    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.fabric.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by price
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Filter by fabric
    if (selectedFabrics.length > 0) {
      filtered = filtered.filter(p => selectedFabrics.includes(p.fabric));
    }

    // Sort
    switch (sortBy) {
      case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
      case 'name': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }

    setProducts(filtered);
  }, [category, searchQuery, sortBy, priceRange, selectedFabrics]);

  const toggleFabric = (fabric) => {
    setSelectedFabrics(prev => 
      prev.includes(fabric) ? prev.filter(f => f !== fabric) : [...prev, fabric]
    );
  };

  const getPageTitle = () => {
    if (searchQuery) return `Search Results for "${searchQuery}"`;
    if (category) return `${category.charAt(0).toUpperCase() + category.slice(1)} Collection`;
    return 'All Collection';
  };

  return (
    <div className="shop-page">
      {/* Shop Header */}
      <div className="shop-header" style={{ backgroundImage: 'linear-gradient(rgba(26, 26, 26, 0.8), rgba(26, 26, 26, 0.8)), url(/images/hero-banner.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>{getPageTitle()}</h1>
            <p>{products.length} Products</p>
          </motion.div>
        </div>
      </div>

      <div className="container shop-container">
        {/* Mobile Filter Toggle */}
        <button className="filter-toggle-btn" onClick={() => setShowFilters(!showFilters)}>
          <FiFilter /> Filters {showFilters ? <FiX /> : <FiChevronDown />}
        </button>

        <div className="shop-layout">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {(showFilters || window.innerWidth > 768) && (
              <motion.aside
                className="shop-sidebar"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <div className="filter-section">
                  <h3>Price Range</h3>
                  <div className="price-inputs">
                    <input 
                      type="number" 
                      value={priceRange[0]} 
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      placeholder="Min"
                    />
                    <span>to</span>
                    <input 
                      type="number" 
                      value={priceRange[1]} 
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      placeholder="Max"
                    />
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="30000" 
                    value={priceRange[1]} 
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="price-slider"
                  />
                </div>

                <div className="filter-section">
                  <h3>Fabric</h3>
                  <div className="fabric-filters">
                    {fabrics.map(fabric => (
                      <label key={fabric} className="filter-checkbox">
                        <input 
                          type="checkbox" 
                          checked={selectedFabrics.includes(fabric)}
                          onChange={() => toggleFabric(fabric)}
                        />
                        <span>{fabric}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Products Area */}
          <div className="shop-main">
            {/* Toolbar */}
            <div className="shop-toolbar">
              <div className="view-toggle">
                <button 
                  className={viewMode === 'grid' ? 'active' : ''} 
                  onClick={() => setViewMode('grid')}
                >
                  <FiGrid />
                </button>
                <button 
                  className={viewMode === 'list' ? 'active' : ''} 
                  onClick={() => setViewMode('list')}
                >
                  <FiList />
                </button>
              </div>

              <div className="sort-dropdown">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="default">Sort by: Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className={`products-container ${viewMode}`}>
              <AnimatePresence mode="popLayout">
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <ProductCard product={product} index={index} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {products.length === 0 && (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
