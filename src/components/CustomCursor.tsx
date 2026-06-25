import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoverType, setHoverType] = useState<'default' | 'link' | 'drag' | 'btn'>('default');
  const [cursorText, setCursorText] = useState('👋 hello');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 250, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Detect mobile/touch devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    window.addEventListener('mousemove', moveCursor);

    // Event listeners to detect hover types
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if target or parent is a link or draggable
      const isLink = target.closest('a') || target.closest('button[role="link"]');
      const isDrag = target.closest('[drag]') || target.closest('.draggable-item');
      const isButton = target.closest('button') || target.closest('.neo-btn') || target.closest('.neo-btn-primary') || target.closest('.neo-btn-accent');

      if (isLink) {
        setHoverType('link');
        setCursorText('go link 🚀');
      } else if (isDrag) {
        setHoverType('drag');
        setCursorText('drag card 📂');
      } else if (isButton) {
        setHoverType('btn');
        setCursorText('click! 🖱️');
      } else {
        setHoverType('default');
        setCursorText('samyu ✨');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center gap-2"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
    >
      {/* Sketched outline arrow pointer */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[1px_2px_0px_rgba(0,0,0,0.8)]"
      >
        <path
          d="M3 3V21L9 15L13 23L17 21L13 13.5L21 13L3 3Z"
          fill={hoverType === 'link' ? '#FF4D8F' : hoverType === 'drag' ? '#FFD84D' : '#4DC9C9'}
          stroke="#111111"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Floating marker label */}
      <motion.div
        className="px-2.5 py-1 bg-ink text-white text-[11px] font-caveat font-bold rounded-lg border-2 border-white shadow-[2px_2px_0px_rgba(0,0,0,0.85)] tracking-wide whitespace-nowrap"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        key={cursorText}
      >
        {cursorText}
      </motion.div>
    </motion.div>
  );
};
