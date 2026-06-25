import React from 'react';
import { motion } from 'framer-motion';
import { UnderlineSquiggle, StarDoodle } from './Doodles';
import { User, Heart, GraduationCap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-12 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Section title */}
        <div className="flex flex-col items-start text-left mb-12 relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-neopurple/20 border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink/80">
              Get to Know Me
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-ink relative">
            My Story
            <UnderlineSquiggle color="#C084FC" className="bottom-[-8px] scale-95" />
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Notepad Page (Samyu's narrative) */}
          <div className="lg:col-span-8 border-3 border-ink rounded-3xl bg-white shadow-neo p-6 md:p-10 relative overflow-hidden flex flex-col justify-between">
            {/* Red margin line of notebook paper */}
            <div className="absolute top-0 bottom-0 left-6 md:left-10 w-0.5 bg-red-400/50" />
            
            <div className="pl-6 md:pl-10 relative">
              {/* Binder holes at top/side to simulate a notebook page */}
              <div className="flex gap-4 mb-6 -ml-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-5 h-5 rounded-full bg-cream border-3 border-ink shadow-inner" />
                ))}
              </div>

              <h3 className="font-syne font-extrabold text-xl md:text-2xl text-ink mb-6 flex items-center gap-2">
                Curiosity-Driven Developer <StarDoodle color="#FFD84D" size={24} />
              </h3>

              <div className="space-y-4 font-jakarta text-sm md:text-base font-semibold text-ink/80 leading-relaxed">
                <p>
                  I'm <span className="highlight-yellow font-extrabold text-ink">Samyukta A</span>, an IT engineering student at Dr N.G.P. Institute of Technology. Ever since I typed my first lines of code, I've been fascinated by how logic can be translated into tools that solve real-world problems.
                </p>
                <p>
                  My toolkit ranges from writing database schemas and backend APIs using <span className="font-extrabold text-ink underline decoration-neopink decoration-2">Java & Spring Boot</span> to designing web layouts in <span className="font-extrabold text-ink underline decoration-neoteal decoration-2">React</span>. My learning journey took a big leap forward during my hands-on AWS cloud internship, where I discovered the power of deploying secure, auto-scaling architectures in the cloud.
                </p>
                <p>
                  Beyond standard coursework, I believe in tech for good. That's why I led climate change initiatives as Yi-YUVA Club Vertical Chair and designed carbon footprint trackers. Whether debugging a complex Java algorithm, practicing DSA on LeetCode, or leading student associations, I approach every challenge with energy and a desire to learn.
                </p>
              </div>
            </div>

            {/* Custom signature/badge */}
            <div className="pl-6 md:pl-10 mt-8 flex flex-wrap gap-4 items-center justify-between border-t-2 border-dashed border-ink/10 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-neoyellow border-2 border-ink rounded-full flex items-center justify-center font-bold text-lg shadow-neo-sm">
                  💡
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-syne font-extrabold text-xs text-ink/60 uppercase">Mindset</span>
                  <span className="font-jakarta font-bold text-xs text-ink">Continuous learning &amp; Empathy</span>
                </div>
              </div>
              <span className="font-caveat font-extrabold text-2xl text-neopink -rotate-3 select-none">
                ~ Samyukta A
              </span>
            </div>
          </div>

          {/* Right Side: Quick info cards grid */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            
            {/* Quick Card 1 - Leadership */}
            <motion.div
              whileHover={{ rotate: 1.5, scale: 1.02 }}
              className="p-6 border-3 border-ink rounded-2xl bg-sticky-teal shadow-neo relative"
            >
              <div className="absolute -top-3.5 left-8 w-14 h-5 tape bg-white/60" />
              <div className="flex items-center gap-3 mb-3 mt-1">
                <div className="w-9 h-9 bg-white border-2 border-ink rounded-lg flex items-center justify-center text-ink shadow-neo-sm">
                  <User size={18} />
                </div>
                <h4 className="font-syne font-extrabold text-base text-ink">Student Leader</h4>
              </div>
              <p className="font-jakarta font-semibold text-xs text-ink/80 leading-relaxed">
                Elected Vice President of XEMAC IT Association, representing 64 peers and bridging communications with college faculty.
              </p>
            </motion.div>

            {/* Quick Card 2 - Sustainability */}
            <motion.div
              whileHover={{ rotate: -1.5, scale: 1.02 }}
              className="p-6 border-3 border-ink rounded-2xl bg-sticky-green shadow-neo relative"
            >
              <div className="absolute -top-3.5 left-8 w-14 h-5 tape bg-white/60" />
              <div className="flex items-center gap-3 mb-3 mt-1">
                <div className="w-9 h-9 bg-white border-2 border-ink rounded-lg flex items-center justify-center text-ink shadow-neo-sm">
                  <Heart size={18} />
                </div>
                <h4 className="font-syne font-extrabold text-base text-ink">Eco &amp; AI Enthusiast</h4>
              </div>
              <p className="font-jakarta font-semibold text-xs text-ink/80 leading-relaxed">
                Organized sustainability campaigns as Yi-YUVA Club Climate Chair. Love combining AI with green technologies (like carbon trackers).
              </p>
            </motion.div>

            {/* Quick Card 3 - Academics */}
            <motion.div
              whileHover={{ rotate: 1, scale: 1.02 }}
              className="p-6 border-3 border-ink rounded-2xl bg-sticky-yellow shadow-neo relative"
            >
              <div className="absolute -top-3.5 left-8 w-14 h-5 tape bg-white/60" />
              <div className="flex items-center gap-3 mb-3 mt-1">
                <div className="w-9 h-9 bg-white border-2 border-ink rounded-lg flex items-center justify-center text-ink shadow-neo-sm">
                  <GraduationCap size={18} />
                </div>
                <h4 className="font-syne font-extrabold text-base text-ink">B.Tech IT Scholar</h4>
              </div>
              <p className="font-jakarta font-semibold text-xs text-ink/80 leading-relaxed">
                Maintained a solid 8.84 CGPA at Dr N.G.P. Institute of Technology. Rigorous focus on DSA, OOP, databases and network design.
              </p>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
