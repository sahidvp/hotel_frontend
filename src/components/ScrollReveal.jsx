import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
  children,
  animation = 'slide-up', // 'slide-up', 'slide-down', 'fade', 'scale-in'
  delay = 0,
  duration = 800,
  threshold = 0.1,
}) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Unobserve after triggering once
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before the element fully enters
      }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [threshold]);

  // Map animation names to initial styles
  const getInitialStyle = () => {
    const baseStyle = {
      opacity: 0,
      transition: `opacity ${duration}ms cubic-bezier(0.25, 1, 0.5, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.25, 1, 0.5, 1) ${delay}ms`,
    };

    switch (animation) {
      case 'slide-up':
        return {
          ...baseStyle,
          transform: 'translateY(50px)',
        };
      case 'slide-down':
        return {
          ...baseStyle,
          transform: 'translateY(-50px)',
        };
      case 'scale-in':
        return {
          ...baseStyle,
          transform: 'scale(0.92)',
        };
      case 'fade':
      default:
        return baseStyle;
    }
  };

  const getVisibleStyle = () => {
    switch (animation) {
      case 'slide-up':
      case 'slide-down':
        return {
          opacity: 1,
          transform: 'translateY(0)',
        };
      case 'scale-in':
        return {
          opacity: 1,
          transform: 'scale(1)',
        };
      case 'fade':
      default:
        return {
          opacity: 1,
        };
    }
  };

  const currentStyle = isVisible ? getVisibleStyle() : getInitialStyle();

  return (
    <div
      ref={elementRef}
      style={{
        ...currentStyle,
        height: '100%',
      }}
    >
      {children}
    </div>
  );
}
