import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'text'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on desktop / devices with fine pointer
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]');
      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor');
        if (text) {
          setCursorText(text);
          setCursorVariant('text');
          return;
        }
      }

      const isButton = target.closest('button, a, input, select, textarea');
      if (isButton) {
        setCursorText('');
        setCursorVariant('hover');
        return;
      }

      setCursorText('');
      setCursorVariant('default');
    };

    window.addEventListener('mouseover', handleHoverStart);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleHoverStart);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  const variants = {
    default: {
      x: position.x - 8,
      y: position.y - 8,
      width: 16,
      height: 16,
      backgroundColor: 'rgba(176, 141, 87, 0.6)',
      backdropFilter: 'blur(4px)',
      border: '1px solid rgba(176, 141, 87, 0.8)',
    },
    hover: {
      x: position.x - 24,
      y: position.y - 24,
      width: 48,
      height: 48,
      backgroundColor: 'rgba(176, 141, 87, 0.15)',
      border: '1.5px solid #B08D57',
    },
    text: {
      x: position.x - 36,
      y: position.y - 36,
      width: 72,
      height: 72,
      backgroundColor: '#B08D57',
      border: 'none',
    },
  };

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-50 rounded-full flex items-center justify-center text-center font-sans tracking-widest text-[10px] uppercase text-white font-medium shadow-2xl transition-opacity duration-300"
      animate={cursorVariant}
      variants={variants}
      transition={{ type: 'spring', damping: 28, stiffness: 350, mass: 0.5 }}
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      {cursorVariant === 'text' && (
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          className="px-1 font-semibold text-white tracking-widest"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
};
