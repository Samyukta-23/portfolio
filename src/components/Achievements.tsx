import React from 'react';
import { motion } from 'framer-motion';
import { UnderlineSquiggle, StarDoodle } from './Doodles';


interface Achievement {
  title: string;
  description: string;
  category: 'Competition' | 'Leadership' | 'Academics';
  icon: string;
  bg: string;
}

interface Certification {
  title: string;
  issuer: string;
  date: string;
  score?: string;
  bg: string;
  icon: string;
}

export const Achievements: React.FC = () => {
  const achievements: Achievement[] = [
    {
      title: '1st Prize - SREC Tech Quiz',
      description: 'Won the first prize in the prestigious Inter-College Technical Quiz competition held at Sri Ramakrishna Engineering College.',
      category: 'Competition',
      icon: '🥇',
      bg: 'bg-sticky-yellow'
    },
    {
      title: 'IIT Guwahati S&T Finalist',
      description: 'Reached national finals of the Science & Technology Hackathon at IIT Guwahati under the theme "Ideas for Viksit Bharat 2024".',
      category: 'Competition',
      icon: '🏆',
      bg: 'bg-sticky-pink'
    },
    {
      title: 'ICT Youth Talk Pre-Finals',
      description: 'Selected for the Regional Pre-finals of the ICT Academy Youth Talk competition (2024) showcasing public speaking and tech advocacy.',
      category: 'Leadership',
      icon: '🎤',
      bg: 'bg-sticky-blue'
    },
    {
      title: 'Learn with GUVI Program',
      description: 'Completed technical coding tracks and logic assessments in Python and basic data structures organized by GUVI.',
      category: 'Academics',
      icon: '💻',
      bg: 'bg-sticky-green'
    }
  ];

  const certifications: Certification[] = [
    {
      title: 'Programming Using Java',
      issuer: 'Infosys Springboard',
      date: 'May 2026',
      bg: 'bg-white',
      icon: '☕'
    },
    {
      title: 'Intro to Industry 4.0 & Industrial IoT',
      issuer: 'NPTEL · IIT Kharagpur',
      date: 'Jul – Oct 2025',
      score: 'Elite + Silver (Score: 75%)',
      bg: 'bg-white',
      icon: '🥈'
    },
    {
      title: 'Learnathon 2024 Certificate',
      issuer: 'ICT Academy',
      date: '2024',
      bg: 'bg-white',
      icon: '🎓'
    }
  ];

  return (
    <section id="achievements" className="py-20 px-6 md:px-12 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col items-start text-left mb-16 relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-neopurple/20 border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink/80">
              Prizes &amp; Credentials
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-ink relative">
            Achievements &amp; Certs
            <UnderlineSquiggle color="#C084FC" className="bottom-[-8px] scale-95" />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Grid: Achievements (Interactive Cards) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((ach, idx) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ rotate: idx % 2 === 0 ? 1 : -1, y: -4 }}
                className={`border-3 border-ink rounded-2xl p-6 shadow-neo hover:shadow-neo-lg transition-all relative ${ach.bg}`}
              >
                {/* Custom tape styling */}
                <div className="absolute -top-3 left-8 w-12 h-4 tape bg-white/40" />

                <div className="flex items-center justify-between mb-3 mt-1">
                  <span className="font-syne font-extrabold text-[10px] uppercase tracking-wider text-ink/50 border-2 border-ink/10 rounded px-2 py-0.5 bg-white/40">
                    {ach.category}
                  </span>
                  <span className="text-2xl">{ach.icon}</span>
                </div>
                <h3 className="font-syne font-extrabold text-base text-ink mb-2 text-left leading-tight">
                  {ach.title}
                </h3>
                <p className="font-jakarta font-semibold text-xs text-ink/75 text-left leading-relaxed">
                  {ach.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Certifications Board */}
          <div className="lg:col-span-4 border-3 border-ink rounded-3xl bg-sticky-purple p-6 shadow-neo relative">
            
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-5 tape bg-white/60" />

            <h3 className="font-syne font-extrabold text-lg text-ink mb-6 flex items-center gap-2 border-b-2 border-dashed border-ink/20 pb-4">
              📜 Verified Credentials <StarDoodle color="#FF4D8F" size={16} />
            </h3>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="p-4 border-2 border-ink bg-white rounded-xl shadow-neo-sm hover:rotate-1 transition-transform flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 bg-cream border-2 border-ink rounded-lg flex items-center justify-center text-xl shrink-0">
                    {cert.icon}
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <h4 className="font-syne font-extrabold text-xs md:text-sm text-ink truncate leading-snug">
                      {cert.title}
                    </h4>
                    <p className="font-jakarta font-bold text-[10px] text-ink/60 mt-0.5">
                      {cert.issuer}
                    </p>
                    {cert.score && (
                      <span className="inline-block mt-1 font-jakarta font-extrabold text-[9px] bg-neogreen/20 text-ink border border-neogreen/50 px-1.5 py-0.5 rounded">
                        {cert.score}
                      </span>
                    )}
                    <span className="block mt-1 font-jakarta font-bold text-[9px] text-ink/40">
                      {cert.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <span className="font-caveat font-extrabold text-sm text-ink/65">
                Always learning, daily coding!
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
