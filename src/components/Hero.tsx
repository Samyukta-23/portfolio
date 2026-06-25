import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDoodle, CircleHighlight } from './Doodles';
import { Award, Code2, Cloud, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const stickyCards = [
    {
      title: 'Java Development',
      label: 'Core Language',
      desc: 'Building robust backend logic, algorithms, and OOP schemas.',
      icon: '☕',
      bg: 'bg-sticky-yellow',
      rotation: -3,
      position: 'top-2 right-12',
    },
    {
      title: 'React & Frontend',
      label: 'UI & UX Design',
      desc: 'Designing rich interactive interfaces using modern tools.',
      icon: '⚛️',
      bg: 'bg-sticky-blue',
      rotation: 2.5,
      position: 'top-24 right-48',
    },
    {
      title: 'AWS Cloud Services',
      label: 'Infrastructure',
      desc: 'Deploying secure backend microservices on EC2, S3, and IAM.',
      icon: '☁️',
      bg: 'bg-sticky-teal',
      rotation: -1.5,
      position: 'bottom-8 right-60',
    },
    {
      title: 'Spring Boot APIs',
      label: 'Backend Framework',
      desc: 'Developing scalable REST APIs and secure microservices.',
      icon: '🐘',
      bg: 'bg-sticky-pink',
      rotation: 3,
      position: 'bottom-4 right-10',
    },
  ];

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[92vh] pt-28 pb-16 px-6 md:px-12 flex items-center justify-center overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Side Copy */}
        <div className="lg:col-span-7 flex flex-col items-start text-left relative">
          
          {/* Status Badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="flex items-center gap-2 px-4 py-2 bg-white border-3 border-ink rounded-full font-jakarta font-extrabold text-xs shadow-neo-sm hover:rotate-1 transition-transform mb-6"
          >
            <span className="w-2.5 h-2.5 bg-neogreen rounded-full animate-ping" />
            <span className="text-ink">Actively Seeking Opportunities</span>
          </motion.div>

          {/* Heading */}
          <div className="relative mb-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-syne font-extrabold leading-[1.1] text-ink tracking-tight">
              I Build <span className="relative inline-block px-1">
                Real-World
                <CircleHighlight className="scale-105" />
              </span>{' '}
              Tech Solutions.
            </h1>
          </div>

          {/* Subheading */}
          <p className="text-base md:text-lg font-jakarta font-semibold text-ink/75 leading-relaxed max-w-xl mb-8">
            Transforming ideas into impactful software through Java, Full Stack Development, Cloud Technologies, and AI-powered innovation. B.Tech IT student with an eye for detail.
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4 items-center mb-10">
            <a href="#projects" className="neo-btn-primary flex items-center gap-2">
              View Work <Code2 size={18} />
            </a>
            <a href="#contact" className="neo-btn-accent flex items-center gap-2">
              Let's Talk <Sparkles size={18} />
            </a>
          </div>

          {/* Milestones / Sticker Grid */}
          <div className="w-full flex flex-wrap gap-4 relative">
            
            {/* Hand-drawn arrow decorator */}
            <div className="absolute -top-14 right-20 hidden md:block opacity-75">
              <ArrowDoodle rotation={45} />
              <span className="font-caveat font-bold text-ink text-sm absolute -top-4 -right-16 -rotate-6">
                practice pays off!
              </span>
            </div>

            {/* LeetCode badge */}
            <a
              href="https://leetcode.com/Samyukta_23/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-4.5 py-3 bg-sticky-yellow border-3 border-ink rounded-xl shadow-neo hover:rotate-2 hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            >
              <span className="text-2xl">🏆</span>
              <div className="flex flex-col text-left">
                <span className="font-syne font-extrabold text-xs text-ink/60 uppercase tracking-wider">LeetCode</span>
                <span className="font-jakarta font-extrabold text-sm text-ink">400+ Solved</span>
              </div>
            </a>

            {/* Quiz badge */}
            <div className="flex items-center gap-3 px-4.5 py-3 bg-sticky-pink border-3 border-ink rounded-xl shadow-neo hover:-rotate-2 hover:-translate-y-0.5 transition-all">
              <Award className="text-ink" size={24} />
              <div className="flex flex-col text-left">
                <span className="font-syne font-extrabold text-xs text-ink/60 uppercase tracking-wider">Tech Quiz</span>
                <span className="font-jakarta font-extrabold text-sm text-ink">1st Place SREC</span>
              </div>
            </div>

            {/* AWS badge */}
            <div className="flex items-center gap-3 px-4.5 py-3 bg-sticky-teal border-3 border-ink rounded-xl shadow-neo hover:rotate-1 hover:-translate-y-0.5 transition-all">
              <Cloud className="text-ink" size={24} />
              <div className="flex flex-col text-left">
                <span className="font-syne font-extrabold text-xs text-ink/60 uppercase tracking-wider">Cloud Internship</span>
                <span className="font-jakarta font-extrabold text-sm text-ink">AWS Trained</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side Draggable Sticky Notes Whiteboard */}
        <div className="lg:col-span-5 h-[450px] relative mt-8 lg:mt-0 flex items-center justify-center bg-white/20 border-3 border-dashed border-ink/30 rounded-3xl p-6 shadow-inner">
          <div className="absolute top-4 left-6 font-caveat font-extrabold text-ink/40 text-lg select-none">
            📍 Whiteboard (Drag elements!)
          </div>

          <div className="relative w-full h-full flex flex-wrap gap-4 items-center justify-center lg:block">
            {stickyCards.map((card, index) => (
              <motion.div
                key={index}
                drag
                dragConstraints={containerRef}
                dragElastic={0.2}
                whileDrag={{ scale: 1.05, zIndex: 50, rotate: 0 }}
                initial={{ opacity: 0, scale: 0.8, rotate: card.rotation }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 100, delay: 0.2 + index * 0.1 }}
                className={`draggable-item relative lg:absolute cursor-grab active:cursor-grabbing w-[210px] p-5 border-3 border-ink rounded-xl shadow-neo hover:shadow-neo-lg transition-shadow duration-200 select-none ${card.bg} ${
                  index === 0 ? 'lg:top-4 lg:left-6' : 
                  index === 1 ? 'lg:top-10 lg:right-6' : 
                  index === 2 ? 'lg:bottom-6 lg:left-4' : 
                  'lg:bottom-4 lg:right-4'
                }`}
              >
                {/* Simulated piece of tape holding the note */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-16 h-5 tape" />
                
                <div className="flex items-center justify-between mb-2 mt-1">
                  <span className="font-caveat font-extrabold text-xs text-ink/50 uppercase tracking-wider">
                    {card.label}
                  </span>
                  <span className="text-xl">{card.icon}</span>
                </div>
                <h3 className="font-syne font-extrabold text-sm text-ink mb-1.5 leading-tight">
                  {card.title}
                </h3>
                <p className="font-jakarta font-medium text-[11px] text-ink/75 leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
