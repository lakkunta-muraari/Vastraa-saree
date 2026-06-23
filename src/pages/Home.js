import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import GoldenParticles from '../components/GoldenParticles';
import ScrollReveal from '../components/ScrollReveal';
import { PaisleyMotif, LotusMotif, MandalaMotif } from '../components/HeritageMotifs';
import './Home.css';

const occasions = [
  { id: 'wedding', name: 'Wedding Collection', image: '/images/saree-product-1.png', link: '/shop/wedding' },
  { id: 'festive', name: 'Festive Collection', image: '/images/saree-product-2.png', link: '/shop/festivals' },
  { id: 'party', name: 'Party Wear Collection', image: '/images/saree-product-3.png', link: '/shop/party' },
  { id: 'traditional', name: 'Traditional Collection', image: '/images/saree-product-4.png', link: '/shop/bridal' },
  { id: 'everyday', name: 'Everyday Elegance', image: '/images/saree-5.jpg', link: '/shop/casual' },
];

const featuredProducts = [
  { id: 1, name: 'Pink & Silver Floral Silk', price: 12500, originalPrice: 15000, image: '/images/saree-product-1.png', fabric: 'Floral Silk', badge: 'Bestseller', badgeType: 'bestseller' },
  { id: 2, name: 'Traditional Red Banarasi', price: 8500, image: '/images/saree-product-2.png', fabric: 'Banarasi Silk', badge: 'New', badgeType: 'new' },
  { id: 3, name: 'Kerala Kasavu Silk', price: 18000, originalPrice: 22000, image: '/images/saree-product-3.png', fabric: 'Kasavu Silk', badge: 'Sale', badgeType: 'sale' },
  { id: 4, name: 'Royal Gold Kanjeevaram', price: 25000, image: '/images/saree-product-4.png', fabric: 'Kanjeevaram Silk' },
  { id: 9, name: 'Royal Purple Ikat', price: 16500, image: '/images/saree-3.jpg', fabric: 'Ikat Silk', badge: 'Exclusive', badgeType: 'new' },
  { id: 10, name: 'Imperial Gold Pattern', price: 21000, image: '/images/saree-4.jpg', fabric: 'Zari Silk', badge: 'Premium', badgeType: 'limited' },
];

const Home = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [stats, setStats] = useState({ artisans: 0, years: 0, sarees: 0 });
  const artisanSectionRef = useRef(null);
  const [artisanInView, setArtisanInView] = useState(false);

  // Parallax tracking for Hero Saree image
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const x = (clientX - window.innerWidth / 2) / 45;
    const y = (clientY - window.innerHeight / 2) / 45;
    setMousePos({ x, y });
  };

  // Artisan stats animation counter
  useEffect(() => {
    const section = artisanSectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArtisanInView(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!artisanInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const intervalTime = 30;
    const steps = duration / intervalTime;

    const artisanStep = 200 / steps;
    const yearsStep = 50 / steps;
    const sareesStep = 10000 / steps;

    const timer = setInterval(() => {
      start += 1;
      setStats((prev) => ({
        artisans: Math.min(Math.round(prev.artisans + artisanStep), 200),
        years: Math.min(Math.round(prev.years + yearsStep), 50),
        sarees: Math.min(Math.round(prev.sarees + sareesStep), 10000),
      }));

      if (start >= steps) {
        setStats({ artisans: 200, years: 50, sarees: 10000 });
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [artisanInView]);

  return (
    <div className="home-luxury">
      {/* 1. Hero Section — Magazine Split Layout */}
      <section className="hero-editorial" onMouseMove={handleMouseMove}>
        <GoldenParticles count={35} speed={0.15} />
        
        {/* Soft floating background design motifs */}
        <PaisleyMotif size={280} className="hero-float-paisley visible" style={{ top: '8%', left: '-5%', color: 'var(--accent-gold)' }} />
        <LotusMotif size={200} className="hero-float-lotus visible" style={{ bottom: '12%', right: '48%', color: 'var(--accent-gold)' }} />

        <div className="hero-split-container">
          {/* Left panel: Story & CTA */}
          <div className="hero-panel-left">
            <div className="hero-editorial-badge">
              <span className="gold-shimmer">The Imperial Handloom</span>
            </div>
            
            <h1 className="hero-editorial-title">
              Sarees Worth<br />
              <span className="serif-italic">Passing Down</span>
            </h1>
            
            <p className="hero-editorial-subtitle">
              Handwoven masterpieces carrying generations of artistry, woven in pure mulberry silk and authentic gold zari threads.
            </p>
            
            <div className="hero-editorial-actions">
              <Link to="/shop" className="btn btn-primary btn-shine">
                Atelier Collection <FiArrowRight />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Our Heritage
              </Link>
            </div>

            {/* Signature detail decoration */}
            <div className="hero-detail-sign">
              <span className="sign-label">Crafted in Varanasi, Kanchipuram & Paithan</span>
              <span className="sign-divider"></span>
              <span className="sign-stamp">✦ VASTRAA SIGNATURE</span>
            </div>
          </div>

          {/* Right panel: Full height image with parallax */}
          <div className="hero-panel-right">
            <div className="hero-image-wrapper">
              <img 
                src="/images/hero-saree.png" 
                alt="VASTRAA Luxury Silk Saree drape" 
                className="hero-main-saree"
                style={{
                  transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0) scale(1.03)`,
                }}
              />
              <div className="hero-vignette" />
              <div className="hero-fabric-light" style={{
                background: `radial-gradient(circle at ${50 + mousePos.x * 2}% ${50 + mousePos.y * 2}%, rgba(255,255,255,0.08) 0%, transparent 60%)`
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop By Occasion — Circular Luxury Cards + Banner */}
      <section className="section section-occasions">
        <div className="container">
          <ScrollReveal delay={0.1} direction="up" threshold={0.1}>
            <div className="section-header">
              <span className="section-eyebrow">Curated Collections</span>
              <h2 className="section-title">Shop by Occasion</h2>
              <div className="luxury-divider">
                <span className="luxury-divider-icon">✦</span>
              </div>
              <p className="section-subtitle">Drape yourself in stories woven for your grandest moments</p>
            </div>
          </ScrollReveal>

          <div className="occasions-section-row">
            <div className="occasions-circles-list">
              {occasions.map((occ, idx) => (
                <ScrollReveal 
                  key={occ.id} 
                  delay={idx * 0.08} 
                  direction="up" 
                  threshold={0.1}
                  className="occasion-card-wrap"
                >
                  <Link to={occ.link} className="occasion-card-link">
                    <div className="occasion-circle-container">
                      <div className="occasion-circle-gold-ring" />
                      <div className="occasion-circle-image">
                        <img src={occ.image} alt={occ.name} loading="lazy" />
                      </div>
                      {/* SVG Lotus Overlay on Card */}
                      <div className="occasion-icon-overlay">
                        <svg viewBox="0 0 100 100" fill="currentColor">
                          <ellipse cx="50" cy="45" rx="5" ry="16" fillOpacity="0.15" />
                          <ellipse cx="50" cy="45" rx="5" ry="16" fillOpacity="0.1" transform="rotate(-30 50 50)" />
                          <ellipse cx="50" cy="45" rx="5" ry="16" fillOpacity="0.1" transform="rotate(30 50 50)" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="occasion-card-title">{occ.name}</h3>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
            
            {/* New Arrivals Banner Card */}
            <ScrollReveal delay={0.4} direction="left" className="occasions-banner-wrap">
              <Link to="/shop" className="occasions-banner-link">
                <div className="occasions-banner-image-container">
                  <img src="/images/saree-product-2.png" alt="New Arrivals Saree" />
                  <div className="occasions-banner-overlay" />
                  <div className="occasions-banner-content">
                    <span className="banner-eyebrow">NEW ARRIVALS</span>
                    <h4>Explore Now &rarr;</h4>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Featured Products — Editorial Grid */}
      <section className="section section-featured">
        <div className="container">
          <ScrollReveal delay={0.1} direction="up">
            <div className="section-header">
              <span className="section-eyebrow">OUR EXCLUSIVE COLLECTION</span>
              <h2 className="section-title">Handpicked Just For You</h2>
              <div className="luxury-divider">
                <span className="luxury-divider-icon">✦</span>
              </div>
              <p className="section-subtitle">Exquisite curation of fine handlooms representing unmatched heritage luxury</p>
            </div>
          </ScrollReveal>

          {/* Asymmetric Masonry Layout Grid */}
          <div className="featured-editorial-masonry">
            {featuredProducts.map((product, idx) => {
              // Mark indices 0 and 3 as large cards for asymmetric masonry
              const isLarge = idx === 0 || idx === 3;
              return (
                <div key={product.id} className={`masonry-item ${isLarge ? 'masonry-large' : 'masonry-medium'}`}>
                  <ProductCard 
                    product={product} 
                    index={idx} 
                    variant={isLarge ? 'editorial-large' : 'editorial-medium'} 
                  />
                </div>
              );
            })}
          </div>

          <ScrollReveal delay={0.3} direction="up" className="text-center" style={{ marginTop: '4rem' }}>
            <Link to="/shop" className="btn btn-secondary">
              Explore Entire Atelier <FiArrowRight style={{ marginLeft: '8px' }} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Artisan Story — Full-Width Editorial Spread */}
      <section className="artisan-editorial-spread" ref={artisanSectionRef}>
        <MandalaMotif size={350} className="artisan-float-mandala" style={{ right: '-5%', bottom: '-10%', color: 'var(--accent-gold-light)', opacity: 0.08 }} />
        
        <div className="artisan-spread-grid">
          {/* Left Side: Artisan Photo */}
          <div className="artisan-spread-image">
            <div className="artisan-image-frame">
              <img 
                src="/images/artisan-weaving.png" 
                alt="Indian Artisan masterfully weaving silk saree on traditional loom" 
                className="artisan-main-photo"
              />
              <div className="artisan-photo-overlay" />
            </div>
          </div>

          {/* Right Side: Editorial text & stats */}
          <div className="artisan-spread-content">
            <ScrollReveal delay={0.1} direction="left">
              <span className="section-eyebrow">Sustaining Legacy</span>
              <h2 className="artisan-spread-title">Every Thread Carries<br />A Legacy</h2>
              <div className="luxury-divider" style={{ justifyContent: 'flex-start' }}>
                <span className="luxury-divider-icon">✦</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} direction="left">
              <p className="artisan-spread-text">
                Every VASTRAA saree is an heirloom woven slowly by hand. We work directly with over two hundred hereditary master weavers in traditional clusters. A single saree takes anywhere between three weeks to six months of meticulous focus.
              </p>
              <p className="artisan-spread-text">
                By selecting a handloom classic, you preserve ancient weaving techniques and support families of artisans who have kept this timeless heritage alive for over a thousand years.
              </p>
            </ScrollReveal>

            {/* Stats row with counter */}
            <div className="artisan-stats-row">
              <div className="artisan-stat-item">
                <span className="artisan-stat-number">
                  {stats.artisans}+
                </span>
                <span className="artisan-stat-label">Master Artisans</span>
              </div>
              <div className="artisan-stat-item">
                <span className="artisan-stat-number">
                  {stats.years}+
                </span>
                <span className="artisan-stat-label">Years of Craft</span>
              </div>
              <div className="artisan-stat-item">
                <span className="artisan-stat-number">
                  {stats.sarees.toLocaleString('en-IN')}+
                </span>
                <span className="artisan-stat-label">Heirloom Sarees Woven</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trust Section — Premium Line-art Certifications */}
      <section className="section section-trust">
        <div className="container">
          <div className="trust-card-overlay-bg">
            <div className="trust-badges-grid">
              <ScrollReveal delay={0.05} direction="up" className="trust-badge-card">
                <div className="trust-icon-wrap">
                  {/* Handloom Mark SVG */}
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M32 4 C16.5 4 4 16.5 4 32 C4 47.5 16.5 60 32 60 C47.5 60 60 47.5 60 32 C60 16.5 47.5 4 32 4 Z" strokeDasharray="3 3"/>
                    <path d="M32 12 V52 M12 32 H52" strokeOpacity="0.5"/>
                    <path d="M22 22 C22 22 28 16 32 20 C36 24 32 32 32 32 C32 32 40 28 44 32 C48 36 42 42 42 42" strokeWidth="1.5"/>
                    <circle cx="32" cy="32" r="6" strokeWidth="1.5" />
                  </svg>
                </div>
                <h4>Silk Mark Certified</h4>
                <p>100% pure natural silk authenticated by standard Indian government regulators</p>
              </ScrollReveal>

              <ScrollReveal delay={0.15} direction="up" className="trust-badge-card">
                <div className="trust-icon-wrap">
                  {/* Authentic Guarantee SVG */}
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <polygon points="32,6 50,16 50,40 32,58 14,40 14,16" />
                    <path d="M22 30 L29 37 L43 23" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h4>Heritage Guarantee</h4>
                <p>Handmade excellence accompanied with letters of provenance of origin from master weavers</p>
              </ScrollReveal>

              <ScrollReveal delay={0.25} direction="up" className="trust-badge-card">
                <div className="trust-icon-wrap">
                  {/* Worldwide Delivery SVG */}
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <circle cx="32" cy="32" r="26" />
                    <path d="M6 32 H58 M32 6 C38 12 40 22 40 32 C40 42 38 52 32 58 C26 52 24 42 24 32 C24 22 26 12 32 6 Z" strokeOpacity="0.6"/>
                  </svg>
                </div>
                <h4>Worldwide Atelier Ship</h4>
                <p>Insured courier fulfillment right to your doorstep across the globe, packaged in solid wood cases</p>
              </ScrollReveal>

              <ScrollReveal delay={0.35} direction="up" className="trust-badge-card">
                <div className="trust-icon-wrap">
                  {/* Secure Payments SVG */}
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <rect x="12" y="24" width="40" height="30" rx="4" />
                    <path d="M20 24 V16 C20 9.4 25.4 4 32 4 C38.6 4 44 9.4 44 16 V24" />
                    <circle cx="32" cy="39" r="3" />
                  </svg>
                </div>
                <h4>Atelier Concierge Secure</h4>
                <p>Top-tier encrypted payment processors or customized bank transfers for bespoke orders</p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Newsletter — Luxury Atelier Registry */}
      <section className="section section-newsletter-atelier">
        <div className="container">
          <ScrollReveal delay={0.1} direction="up" className="newsletter-atelier-wrapper">
            <div className="newsletter-motif-bg">
              <MandalaMotif size={240} className="newsletter-motif visible" style={{ top: '-40px', right: '-40px', opacity: 0.05 }} />
            </div>

            <span className="section-eyebrow">Join the Atelier</span>
            <h2 className="newsletter-title">Subscribe to the World of VASTRAA</h2>
            <p className="newsletter-subtitle">
              Receive private invitations to seasonal trunk shows, notifications of rare single-edition launches, and stories of weaving lineage.
            </p>

            <form className="newsletter-luxury-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-input-group">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="newsletter-luxury-input"
                  required 
                />
                <button type="submit" className="btn btn-primary btn-shine">
                  Request Invite
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
