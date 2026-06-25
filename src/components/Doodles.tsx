import React from 'react';
import { motion } from 'framer-motion';

// Hand-drawn arrow pointing to a direction
export const ArrowDoodle: React.FC<{
  className?: string;
  rotation?: number;
}> = ({ className = '', rotation = 0 }) => {
  return (
    <motion.svg
      width="80"
      height="50"
      viewBox="0 0 80 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <motion.path
        d="M5 25C15 22 45 10 70 30"
        stroke="#111111"
        strokeWidth="3"
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0 },
          visible: { pathLength: 1, transition: { duration: 0.8, delay: 0.2 } },
        }}
      />
      {/* Arrow head */}
      <motion.path
        d="M58 28C63 29 67.5 30 70 30C69 26.5 67 21.5 65.5 17.5"
        stroke="#111111"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0 },
          visible: { pathLength: 1, transition: { duration: 0.4, delay: 1.0 } },
        }}
      />
    </motion.svg>
  );
};

// Hand-drawn circle to highlight a word
export const CircleHighlight: React.FC<{
  className?: string;
}> = ({ className = '' }) => {
  return (
    <svg
      width="140"
      height="50"
      viewBox="0 0 140 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute -left-2 -top-1 pointer-events-none ${className}`}
    >
      <motion.path
        d="M7 23C7 11 50 4 100 6C130 8 135 22 120 34C102 46 40 47 19 41C9 38 4 29 8 20"
        stroke="#FF4D8F"
        strokeWidth="3"
        strokeLinecap="round"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { pathLength: 0 },
          visible: {
            pathLength: 1,
            transition: { duration: 1.2, ease: "easeInOut" }
          }
        }}
      />
    </svg>
  );
};

// Underline squiggle
export const UnderlineSquiggle: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = '', color = '#FFD84D' }) => {
  return (
    <svg
      width="180"
      height="12"
      viewBox="0 0 180 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute bottom-[-6px] left-0 pointer-events-none w-full ${className}`}
    >
      <motion.path
        d="M3 5C25 4 47 7 69 5C91 3 113 4 135 6C151 7 167 5 177 8"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { pathLength: 0 },
          visible: {
            pathLength: 1,
            transition: { duration: 1.0, ease: "easeInOut" }
          }
        }}
      />
    </svg>
  );
};

// Sketched star doodle
export const StarDoodle: React.FC<{
  className?: string;
  color?: string;
  size?: number;
}> = ({ className = '', color = '#4DC9C9', size = 30 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className}`}
    >
      <motion.path
        d="M12 2L14.8 8.5L22 9.2L16.5 14L18.2 21L12 17.2L5.8 21L7.5 14L2 9.2L9.2 8.5L12 2Z"
        stroke="#111111"
        strokeWidth="2.5"
        fill={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { scale: 0, rotate: -45, fillOpacity: 0 },
          visible: {
            scale: 1,
            rotate: 0,
            fillOpacity: 1,
            transition: { duration: 0.6, type: "spring", stiffness: 200 }
          }
        }}
      />
    </svg>
  );
};

// Hand-drawn spiral/curly loop
export const CurlyLoopDoodle: React.FC<{
  className?: string;
}> = ({ className = '' }) => {
  return (
    <svg
      width="40"
      height="60"
      viewBox="0 0 40 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className}`}
    >
      <motion.path
        d="M10 5C10 5 35 15 25 30C15 45 5 25 20 40C30 50 35 55 35 55"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { pathLength: 0 },
          visible: { pathLength: 1, transition: { duration: 1.0 } }
        }}
      />
    </svg>
  );
};
