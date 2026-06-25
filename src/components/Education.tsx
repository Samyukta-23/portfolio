import React from 'react';
import { motion } from 'framer-motion';
import { UnderlineSquiggle } from './Doodles';
import { GraduationCap, Calendar, Award } from 'lucide-react';

interface EduItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreVal: string;
  bullets: string[];
  bg: string;
  accent: string;
}

export const Education: React.FC = () => {
  const educationList: EduItem[] = [
    {
      degree: 'B.Tech Information Technology',
      institution: 'Dr N.G.P. Institute of Technology, Coimbatore',
      period: '2023 – 2027 · Current',
      scoreLabel: 'CGPA',
      scoreVal: '8.84 / 10',
      bullets: [
        'Rigorous engineering coursework covering Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Relational Databases (RDBMS), Operating Systems, and Computer Networks.',
        'Actively leading department tasks as VP of the XEMAC IT student association.',
        'Engaging in hackathons, cloud labs, and green technology research.'
      ],
      bg: 'bg-sticky-blue',
      accent: 'bg-neopink'
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Sri Ramakrishna Vidyalaya Matric Hr Sec School, Coimbatore',
      period: '2009 – 2023 · Completed',
      scoreLabel: 'Percentage',
      scoreVal: '89%',
      bullets: [
        'Focused on Computer Science, Mathematics, Physics, and Chemistry.',
        'Built base logic skills, command-line coding basics, and participated in school-level mathematics challenges.',
        'Formed foundational academic habits and public speaking interests.'
      ],
      bg: 'bg-sticky-yellow',
      accent: 'bg-neoyellow'
    }
  ];

  return (
    <section id="education" className="py-20 px-6 md:px-12 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col items-start text-left mb-16 relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-neopink/20 border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink/80">
              Academic Journey
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-ink relative">
            Education
            <UnderlineSquiggle color="#FF4D8F" className="bottom-[-8px] scale-95" />
          </h2>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {educationList.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ rotate: idx === 0 ? 0.5 : -0.5, y: -4 }}
              className={`border-3 border-ink rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-neo hover:shadow-neo-lg transition-all relative ${edu.bg}`}
            >
              
              {/* Binder spiral rings at top to simulate a notebook */}
              <div className="absolute top-[-14px] left-10 right-10 flex justify-between px-4 pointer-events-none">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-2.5 h-6 bg-gray-400 border-2 border-ink rounded-full shadow-md z-20" />
                    <div className="w-1.5 h-1.5 rounded-full bg-ink/30 -mt-1" />
                  </div>
                ))}
              </div>

              <div className="mt-4">
                {/* Period & Icon */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="px-3 py-1 bg-white border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink flex items-center gap-1.5 shadow-neo-sm">
                    <Calendar size={12} /> {edu.period}
                  </span>
                  <div className="w-10 h-10 bg-white border-2 border-ink rounded-lg flex items-center justify-center text-ink shadow-neo-sm">
                    <GraduationCap size={18} />
                  </div>
                </div>

                {/* Degree and Institution */}
                <h3 className="font-syne font-extrabold text-lg md:text-xl text-ink text-left mb-1.5">
                  {edu.degree}
                </h3>
                <h4 className="font-jakarta font-bold text-xs md:text-sm text-ink/75 text-left mb-6 uppercase tracking-wider">
                  {edu.institution}
                </h4>

                {/* Bullets */}
                <ul className="space-y-3.5 font-jakarta text-xs md:text-sm font-semibold text-ink/75 text-left pl-1 border-t-2 border-dashed border-ink/10 pt-5">
                  {edu.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2">
                      <span className="text-neopink font-bold mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Score / CGPA Badge */}
              <div className="mt-8 pt-5 border-t-2 border-dashed border-ink/10 flex items-center justify-between">
                <span className="font-caveat font-extrabold text-base text-ink/50">
                  Focus &amp; Academic discipline
                </span>
                
                <div className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-ink rounded-xl shadow-neo-sm">
                  <Award size={16} className="text-neopink" />
                  <div className="flex flex-col text-left">
                    <span className="font-syne font-extrabold text-[8px] text-ink/55 uppercase tracking-wider">
                      {edu.scoreLabel}
                    </span>
                    <span className="font-jakarta font-extrabold text-xs md:text-sm text-ink">
                      {edu.scoreVal}
                    </span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
