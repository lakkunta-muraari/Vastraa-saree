import React, { useEffect, useRef, useState } from 'react';

const LuxuryCursor = () => {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const spotlightRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Don't show on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return;
    }

    document.body.classList.add('luxury-cursor-active');
    
    const handleMouseMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      
      if (!isVisible) setIsVisible(true);

      // Dot follows immediately
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Detect hoverable elements
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.matches('a, button, input, textarea, select, [role="button"], .btn, .nav-link, .product-card-link, .overlay-btn, .icon-btn');
      setIsHovering(isInteractive);
    };

    // Smooth follow with lerp
    let raf;
    const animate = () => {
      const lerp = 0.12;
      posRef.current.x += (targetRef.current.x - posRef.current.x) * lerp;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * lerp;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${posRef.current.x}px`;
        cursorRef.current.style.top = `${posRef.current.y}px`;
      }

      if (spotlightRef.current) {
        spotlightRef.current.style.left = `${posRef.current.x}px`;
        spotlightRef.current.style.top = `${posRef.current.y}px`;
      }

      raf = requestAnimationFrame(animate);
    };

    animate();

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      document.body.classList.remove('luxury-cursor-active');
    };
  }, [isVisible]);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  return (
    <>
      <div
        ref={cursorRef}
        className={`luxury-cursor ${isHovering ? 'hover' : ''}`}
        style={{ opacity: isVisible ? 1 : 0 }}
      />
      <div
        ref={dotRef}
        className="luxury-cursor-dot"
        style={{ opacity: isVisible ? 1 : 0 }}
      />
      <div
        ref={spotlightRef}
        className="cursor-spotlight"
        style={{ opacity: isVisible ? 1 : 0 }}
      />
    </>
  );
};

export default LuxuryCursor;
