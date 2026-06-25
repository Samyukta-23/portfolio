import React from 'react';
import { motion } from 'framer-motion';
import { UnderlineSquiggle } from './Doodles';
import { ExternalLink, ShieldCheck, HelpCircle, Hammer, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';

interface Project {
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  impact?: string;
  tech: string[];
  github: string;
  live?: string;
  status: 'Live' | 'WIP' | 'Hackathon';
  bgColor: string;
  accentColor: string;
  icon: string;
  note?: string;
}

export const Projects: React.FC = () => {
  const projectsList: Project[] = [
    {
      title: 'PrintQ',
      subtitle: 'PrintShop Queue System',
      problem: 'College print shops get heavily crowded during lab submissions, causing students to waste hours waiting in lines.',
      solution: 'Developed a full-stack token-based queue management system. Students upload documents remotely, generate status tokens, and track real-time queue status.',
      impact: 'Streamlined waiting lines, reduced average submission wait time by 60%, and automated order sorting for print shop operators.',
      tech: ['React', 'Spring Boot', 'PostgreSQL', 'REST API'],
      github: 'https://github.com/Samyukta-23',
      status: 'WIP',
      bgColor: 'bg-sticky-blue',
      accentColor: 'border-neopink',
      icon: '🖨️',
      note: 'Built for campus lab submissions!',
    },
    {
      title: 'EcoMealz',
      subtitle: 'Carbon Footprint Tracker',
      problem: 'Consumers struggle to track and visualize the carbon footprint of their daily food choices, leading to unsustainable diets.',
      solution: 'Created an eco-friendly carbon emission calculator for foods. Suggests green alternative recipes, features gamified targets, and visualizes a virtual growing forest.',
      impact: 'Helped 50+ students log daily food footprints and choose low-emission alternatives through intelligent analytics.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'AI Prompts'],
      github: 'https://github.com/Samyukta-23',
      status: 'Live',
      bgColor: 'bg-sticky-green',
      accentColor: 'border-neogreen',
      icon: '🌿',
      note: 'Climate focus 🌎',
    },
    {
      title: 'DriveMentor',
      subtitle: 'Driving Practice Platform',
      problem: 'Licensed but anxious drivers lack a safe, structured environment to practice, and struggle to find peer mentors.',
      solution: 'Created a platform matching hesitant drivers with verified mentors. Features booking portals, skill-scoring trackers, and AI recommendations.',
      tech: ['React.js', 'Spring Boot', 'Spring Security', 'Tailwind CSS'],
      github: 'https://github.com/Samyukta-23',
      status: 'WIP',
      bgColor: 'bg-sticky-yellow',
      accentColor: 'border-neoyellow',
      icon: '🚗',
    },
    {
      title: 'Academic AI Chatbot',
      subtitle: 'Gemini-Powered assistant',
      problem: 'Students face delays accessing scattered academic curriculums, course resources, and administrative syllabi.',
      solution: 'Engineered a custom educational RAG chatbot using Streamlit and Gemini API, indexing course curriculum data for instant search.',
      impact: 'Resolved 100+ student queries about exam syllabus, course pre-requisites, and lab materials instantaneously.',
      tech: ['Python', 'Gemini API', 'Streamlit', 'RAG Engine'],
      github: 'https://github.com/Samyukta-23',
      status: 'Live',
      bgColor: 'bg-sticky-pink',
      accentColor: 'border-neopink',
      icon: '🤖',
      note: 'Google Gemini integration ⚡',
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 md:px-12 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16 relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-neopink/20 border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink/80">
              My Creations
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-ink relative">
            Featured Projects
            <UnderlineSquiggle color="#FF4D8F" className="bottom-[-8px] scale-95" />
          </h2>
        </div>

        {/* Project Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projectsList.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className={`border-3 border-ink rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-neo hover:shadow-neo-lg transition-all relative ${project.bgColor}`}
            >
              
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white border-3 border-ink flex items-center justify-center text-2xl shadow-neo-sm">
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="font-syne font-extrabold text-xl text-ink leading-tight">
                        {project.title}
                      </h3>
                      <span className="font-jakarta font-semibold text-xs text-ink/65 uppercase tracking-wide">
                        {project.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <span className={`px-3 py-1 border-2 border-ink rounded-full font-jakarta font-extrabold text-xs flex items-center gap-1 shadow-neo-sm ${
                    project.status === 'Live' ? 'bg-neogreen text-ink' : 'bg-neoyellow text-ink'
                  }`}>
                    {project.status === 'Live' ? <CheckCircle2 size={12} /> : <Hammer size={12} />}
                    {project.status}
                  </span>
                </div>

                {/* Handdrawn sticky note style annotation */}
                {project.note && (
                  <div className="absolute top-[-24px] right-[40px] hidden sm:block -rotate-6 bg-white border-2 border-ink py-1 px-3 rounded-lg shadow-neo-sm z-20">
                    <span className="font-caveat font-extrabold text-sm text-ink/80 flex items-center gap-1.5">
                      📌 {project.note}
                    </span>
                  </div>
                )}

                {/* Problem & Solution block */}
                <div className="space-y-4 my-6 border-y-2 border-dashed border-ink/10 py-5">
                  <div className="flex items-start gap-2.5">
                    <HelpCircle size={18} className="text-ink/60 shrink-0 mt-0.5" />
                    <div className="text-left">
                      <span className="font-syne font-bold text-xs uppercase tracking-wider text-ink/60 block mb-0.5">Problem</span>
                      <p className="font-jakarta font-semibold text-sm text-ink/80 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <ShieldCheck size={18} className="text-ink/60 shrink-0 mt-0.5" />
                    <div className="text-left">
                      <span className="font-syne font-bold text-xs uppercase tracking-wider text-ink/60 block mb-0.5">Solution</span>
                      <p className="font-jakarta font-semibold text-sm text-ink/80 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {project.impact && (
                    <div className="flex items-start gap-2.5 bg-white/45 p-3 border-2 border-ink/10 rounded-xl">
                      <span className="text-sm shrink-0">🎯</span>
                      <div className="text-left">
                        <span className="font-syne font-bold text-[10px] uppercase tracking-wider text-ink/50 block">Impact / Results</span>
                        <p className="font-jakarta font-bold text-xs text-ink/85 leading-relaxed">
                          {project.impact}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer */}
              <div>
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-white border-2 border-ink rounded-lg font-jakarta font-bold text-[11px] text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 bg-white border-3 border-ink rounded-xl font-jakarta font-extrabold text-xs text-ink flex items-center justify-center gap-1.5 shadow-neo-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo transition-all"
                  >
                    <GithubIcon size={14} /> GitHub Code
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-3 bg-neopink text-white border-3 border-ink rounded-xl font-jakarta font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-neo-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo transition-all"
                    >
                      <ExternalLink size={14} /> Live Link
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
