import React, { useState, useEffect, useRef } from 'react';

const ScrollReveal = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 800,
  distance = 50,
  className = "",
  triggerOnce = true 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);
  const hasTriggered = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!hasTriggered.current || !triggerOnce) {
            setTimeout(() => setIsVisible(true), delay);
            hasTriggered.current = true;
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [delay, triggerOnce]);

  const getTransform = () => {
    if (isVisible) return 'translateX(0) translateY(0) scale(1)';
    
    switch (direction) {
      case 'up':
        return `translateY(${distance}px) scale(0.95)`;
      case 'down':
        return `translateY(-${distance}px) scale(0.95)`;
      case 'left':
        return `translateX(${distance}px) scale(0.95)`;
      case 'right':
        return `translateX(-${distance}px) scale(0.95)`;
      case 'zoom':
        return 'scale(0.8)';
      default:
        return `translateY(${distance}px) scale(0.95)`;
    }
  };

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `all ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;