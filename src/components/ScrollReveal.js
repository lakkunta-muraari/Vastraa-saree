import React, { useEffect, useRef, useState } from 'react';

const ScrollReveal = ({ 
  children, 
  delay = 0, 
  direction = 'up', 
  distance = 40, 
  duration = 0.8,
  threshold = 0.15,
  once = true,
  className = '',
  as: Component = 'div'
}) => {
  const ref = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setIsRevealed(false);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, once]);

  const getTransform = () => {
    switch (direction) {
      case 'up': return `translateY(${distance}px)`;
      case 'down': return `translateY(-${distance}px)`;
      case 'left': return `translateX(${distance}px)`;
      case 'right': return `translateX(-${distance}px)`;
      case 'scale': return `scale(0.92)`;
      default: return `translateY(${distance}px)`;
    }
  };

  const style = {
    opacity: isRevealed ? 1 : 0,
    transform: isRevealed ? 'translate(0) scale(1)' : getTransform(),
    transition: `opacity ${duration}s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s, transform ${duration}s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`,
  };

  return (
    <Component ref={ref} className={className} style={style}>
      {children}
    </Component>
  );
};

export default ScrollReveal;
