import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b-3 border-ink px-6 md:px-12 py-4 select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo container */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-neopink border-3 border-ink rounded-lg flex items-center justify-center font-syne font-extrabold text-white text-xl shadow-neo-sm group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-neo transition-all">
              S
            </div>
            <span className="font-syne font-extrabold text-lg md:text-xl tracking-tight text-ink">
              Samyukta A
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 font-jakarta font-bold text-sm text-ink/80 hover:text-ink hover:bg-black/5 rounded-full transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Navigation CTA and Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="mailto:asamyukta2006@gmail.com"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 bg-neoyellow border-3 border-ink rounded-xl font-jakarta font-extrabold text-sm shadow-neo-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo active:translate-x-0 active:translate-y-0 active:shadow-neo-sm transition-all"
            >
              Hire Me <ArrowUpRight size={16} />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 border-3 border-ink bg-white rounded-xl shadow-neo-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} className="text-ink" /> : <Menu size={20} className="text-ink" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[79px] left-0 right-0 z-40 bg-cream border-b-3 border-ink shadow-neo p-6 lg:hidden flex flex-col gap-3 font-jakarta select-none"
          >
            {navLinks.map((link, idx) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="w-full px-4 py-3 border-3 border-transparent hover:border-ink hover:bg-white rounded-xl font-bold text-lg text-ink flex items-center justify-between group transition-all"
              >
                {link.name}
                <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            ))}
            <motion.a
              href="mailto:asamyukta2006@gmail.com"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.05 }}
              className="w-full mt-2 text-center py-4 bg-neopink text-white border-3 border-ink rounded-xl font-extrabold text-lg shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg transition-all"
            >
              Get in Touch ✉️
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
