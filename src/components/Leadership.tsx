import React from 'react';
import { motion } from 'framer-motion';
import { UnderlineSquiggle } from './Doodles';
import { Users, HeartHandshake, Shield, Sparkles } from 'lucide-react';

interface LeaderCard {
  role: string;
  org: string;
  period: string;
  bullets: string[];
  color: string;
  icon: string;
}

export const Leadership: React.FC = () => {
  const leadershipRoles: LeaderCard[] = [
    {
      role: 'Vice President',
      org: 'XEMAC Association · IT Department',
      period: '2023 – Present',
      bullets: [
        'Elected by peers to represent a classroom of 64 IT students, serving as a liaison between department faculty and peers.',
        'Spearheaded organization of technical workshops, guest lectures, coding events, and departmental symposiums.',
        'Managed resource logistics and student committee operations for cultural and academic functions.'
      ],
      color: 'bg-sticky-yellow',
      icon: '🏛️'
    },
    {
      role: 'Chair — Climate Change Vertical',
      org: 'Yi-YUVA Club · Dr N.G.P. Institute of Technology',
      period: '2023 – Present',
      bullets: [
        'Appointed to lead environmental awareness campaigns, carbon consciousness initiatives, and climate seminars.',
        'Invited domain experts for interactive forums and coordinated student community projects targeting sustainability.'
      ],
      color: 'bg-sticky-green',
      icon: '🌱'
    }
  ];

  const strengths = [
    { name: 'Team Collaboration', desc: 'Active mediator bridging gaps between management, faculty, and student teams.', icon: <Users size={16} /> },
    { name: 'Crisis Adaptability', desc: 'Quick to adjust, reorganize event setups, and troubleshoot logistics under pressure.', icon: <HeartHandshake size={16} /> },
    { name: 'Clear Communication', desc: 'Pre-finals selection in Youth Talk; articulate in presentation, pitching, and peer mentoring.', icon: <Shield size={16} /> },
  ];

  return (
    <section id="leadership" className="py-20 px-6 md:px-12 relative overflow-hidden bg-white border-y-3 border-ink select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Section title */}
        <div className="flex flex-col items-start text-left mb-16 relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-neogreen/20 border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink/80">
              Roles &amp; Responsibility
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-ink relative">
            Student Leadership
            <UnderlineSquiggle color="#4ADE80" className="bottom-[-8px] scale-95" />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left: The Leadership Roles Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadershipRoles.map((role, idx) => (
              <motion.div
                key={role.role}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ rotate: idx === 0 ? -1 : 1, y: -4 }}
                className={`border-3 border-ink rounded-2xl p-6 md:p-8 shadow-neo hover:shadow-neo-lg transition-all flex flex-col justify-between relative ${role.color}`}
              >
                {/* simulated piece of tape */}
                <div className="absolute -top-3.5 left-8 w-14 h-4 tape bg-white/40" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-white border-2 border-ink rounded-lg flex items-center justify-center text-xl shadow-neo-sm">
                      {role.icon}
                    </div>
                    <span className="font-jakarta font-extrabold text-[10px] bg-white border-2 border-ink px-2.5 py-0.5 rounded-full">
                      {role.period}
                    </span>
                  </div>

                  <h3 className="font-syne font-extrabold text-lg md:text-xl text-ink text-left mb-1">
                    {role.role}
                  </h3>
                  <h4 className="font-jakarta font-bold text-xs text-ink/65 text-left mb-4 uppercase tracking-wider">
                    {role.org}
                  </h4>

                  <ul className="space-y-3 font-jakarta text-xs md:text-sm font-semibold text-ink/80 text-left pl-1">
                    {role.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-1.5">
                        <span className="text-neopink font-bold mt-0.5">▪</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-dashed border-ink/10 text-left">
                  <span className="font-caveat font-extrabold text-sm text-ink/50">
                    Bridging communication &amp; driving impact
                  </span>
                </div>

              </motion.div>
            ))}
          </div>

          {/* Right: Strengths & Characteristics */}
          <div className="lg:col-span-4 border-3 border-ink rounded-3xl bg-sticky-pink p-6 shadow-neo flex flex-col justify-between relative">
            {/* simulated piece of tape */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-5 tape bg-white/50" />

            <div>
              <h3 className="font-syne font-extrabold text-base text-ink mb-6 flex items-center gap-1.5 border-b-2 border-dashed border-ink/20 pb-4">
                💼 Core Leadership Strengths <Sparkles size={16} className="text-ink" />
              </h3>

              <div className="space-y-5">
                {strengths.map((strength) => (
                  <div key={strength.name} className="text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-6 h-6 bg-white border border-ink rounded flex items-center justify-center text-ink shrink-0 shadow-neo-sm">
                        {strength.icon}
                      </div>
                      <h4 className="font-syne font-extrabold text-xs md:text-sm text-ink">
                        {strength.name}
                      </h4>
                    </div>
                    <p className="font-jakarta font-semibold text-[11px] text-ink/75 leading-relaxed pl-8">
                      {strength.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-dashed border-ink/15 text-center">
              <span className="font-caveat font-extrabold text-base text-ink/65">
                Connecting students, faculty &amp; goals
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
