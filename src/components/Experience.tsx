import React from 'react';
import { motion } from 'framer-motion';
import { UnderlineSquiggle } from './Doodles';
import { Briefcase, Cloud, Terminal, Calendar } from 'lucide-react';

interface ExpItem {
  role: string;
  company: string;
  date: string;
  bullets: string[];
  tags: string[];
  icon: React.ReactNode;
  bg: string;
}

export const Experience: React.FC = () => {
  const experiences: ExpItem[] = [
    {
      role: 'AWS Intern',
      company: 'App Innovation Technologies Pvt Ltd · Coimbatore, Tamil Nadu',
      date: 'June 2025 · 15 days',
      bullets: [
        'Gained hands-on experience with AWS core services in a structured 15-day in-person internship program.',
        'Provisioned compute instances with EC2, configured secure storage buckets on S3, and designed role-based access controls using IAM.',
        'Explored scalability patterns by setting up Auto Scaling Groups and configured application monitoring/logging with CloudWatch.',
        'Collaborated with cloud mentors to study real-world deployment patterns and server administration workflows.'
      ],
      tags: ['AWS EC2', 'AWS S3', 'IAM', 'Auto Scaling', 'CloudWatch'],
      icon: <Briefcase size={18} />,
      bg: 'bg-sticky-teal'
    },
    {
      role: 'AWS Cloud Learner',
      company: 'Self-Paced Cloud Laboratory & Academy',
      date: '2024 – Present',
      bullets: [
        'Practiced cloud infrastructure management through self-paced AWS academy labs and courses.',
        'Configured static web hosting, set up REST APIs integrated with AWS services, and practiced deploying microservice configurations.',
        'Implemented cloud security guardrails, learning database backups and resource tracking practices.'
      ],
      tags: ['Cloud Security', 'Serverless', 'Microservices', 'AWS Academy'],
      icon: <Cloud size={18} />,
      bg: 'bg-sticky-yellow'
    },
    {
      role: 'Technical Events & Workshops Participant',
      company: 'Dr N.G.P. Institute of Technology',
      date: '2023 – Present',
      bullets: [
        'Participated in hands-on seminars covering Industry 4.0, Industrial Internet of Things (IIoT), and modern database systems.',
        'Eagerly attended coding symposiums and technical quizzes to test algorithmic logic and system design knowledge.'
      ],
      tags: ['IIoT', 'Industry 4.0', 'Databases', 'Web Symposiums'],
      icon: <Terminal size={18} />,
      bg: 'bg-sticky-pink'
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 md:px-12 relative overflow-hidden bg-white border-y-3 border-ink select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col items-start text-left mb-16 relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-neoyellow/20 border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink/80">
              My Professional Path
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-ink relative">
            Work Experience
            <UnderlineSquiggle color="#FFD84D" className="bottom-[-8px] scale-95" />
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto flex flex-col gap-10 relative">
          {/* Vertical connecting line */}
          <div className="absolute left-6 top-3 bottom-3 w-0.5 bg-ink/10 border-l-2 border-dashed border-ink/20" />

          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex items-start gap-6 relative"
            >
              
              {/* Bullet circle badge */}
              <div className="w-12 h-12 rounded-xl bg-white border-3 border-ink flex items-center justify-center shadow-neo-sm shrink-0 z-10">
                {exp.icon}
              </div>

              {/* Card content */}
              <div className={`flex-1 border-3 border-ink rounded-2xl p-6 md:p-8 shadow-neo hover:shadow-neo-lg transition-all relative ${exp.bg}`}>
                
                {/* Simulated piece of tape */}
                <div className="absolute -top-3.5 left-8 w-14 h-4 tape bg-white/40" />

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="text-left">
                    <h3 className="font-syne font-extrabold text-lg md:text-xl text-ink leading-tight">
                      {exp.role}
                    </h3>
                    <span className="font-jakarta font-bold text-xs md:text-sm text-ink/70">
                      {exp.company}
                    </span>
                  </div>
                  <span className="px-3 py-1 bg-white border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink flex items-center gap-1.5 shadow-neo-sm">
                    <Calendar size={12} /> {exp.date}
                  </span>
                </div>

                {/* Bullets */}
                <ul className="space-y-3 font-jakarta text-sm font-semibold text-ink/80 text-left pl-1">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2">
                      <span className="text-neopink font-bold mt-0.5">→</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t-2 border-dashed border-ink/10">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-white border-2 border-ink rounded-lg font-jakarta font-bold text-[10px] text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
