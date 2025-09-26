import React, { useEffect, useRef, useState } from 'react';

const ParallaxSection = ({ 
  children, 
  speed = 0.5, 
  className = "",
  direction = 'vertical' 
}) => {
  const elementRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current) return;
      
      const rect = elementRef.current.getBoundingClientRect();
      const scrolled = window.pageYOffset;
      const rate = scrolled * -speed;
      
      if (direction === 'vertical') {
        setOffset(rate);
      } else {
        setOffset(rate * 0.5); // Horizontal parallax is usually more subtle
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, direction]);

  const transform = direction === 'vertical' 
    ? `translateY(${offset}px)` 
    : `translateX(${offset}px)`;

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        transform,
        transition: 'transform 0.1s ease-out'
      }}
    >
      {children}
    </div>
  );
};

export default ParallaxSection;