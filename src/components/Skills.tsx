import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UnderlineSquiggle } from './Doodles';


interface Skill {
  name: string;
  category: 'programming' | 'frontend' | 'backend' | 'database' | 'cloud' | 'ai' | 'tools';
  icon: string;
  bg: string;
  rotation: number;
}

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Skills', icon: '🌟' },
    { id: 'programming', name: 'Languages', icon: '💻' },
    { id: 'frontend', name: 'Frontend', icon: '🎨' },
    { id: 'backend', name: 'Backend', icon: '⚙️' },
    { id: 'database', name: 'Databases', icon: '🗄️' },
    { id: 'cloud', name: 'Cloud & DevOps', icon: '☁️' },
    { id: 'ai', name: 'AI / ML', icon: '🤖' },
    { id: 'tools', name: 'Tools', icon: '🛠️' },
  ];

  const skillsList: Skill[] = [
    // Programming Languages
    { name: 'Java', category: 'programming', icon: '☕', bg: 'bg-sticky-yellow', rotation: -2.5 },
    { name: 'Python', category: 'programming', icon: '🐍', bg: 'bg-sticky-blue', rotation: 2 },
    { name: 'C Language', category: 'programming', icon: '👾', bg: 'bg-sticky-purple', rotation: -1.5 },
    
    // Frontend
    { name: 'React', category: 'frontend', icon: '⚛️', bg: 'bg-sticky-teal', rotation: 3 },
    { name: 'JavaScript', category: 'frontend', icon: '🟨', bg: 'bg-sticky-yellow', rotation: -2 },
    { name: 'Tailwind CSS', category: 'frontend', icon: '🌊', bg: 'bg-sticky-pink', rotation: 1.5 },
    { name: 'HTML5', category: 'frontend', icon: '🌐', bg: 'bg-sticky-blue', rotation: -3 },
    { name: 'CSS3', category: 'frontend', icon: '🎨', bg: 'bg-sticky-green', rotation: 2.5 },
    
    // Backend
    { name: 'Spring Boot', category: 'backend', icon: '🌱', bg: 'bg-sticky-green', rotation: -2 },
    { name: 'Spring Security', category: 'backend', icon: '🔒', bg: 'bg-sticky-purple', rotation: 1.5 },
    { name: 'RESTful APIs', category: 'backend', icon: '🔌', bg: 'bg-sticky-yellow', rotation: -1 },
    
    // Databases
    { name: 'PostgreSQL', category: 'database', icon: '🐘', bg: 'bg-sticky-blue', rotation: 2.5 },
    { name: 'SQL', category: 'database', icon: '🗄️', bg: 'bg-sticky-teal', rotation: -2 },
    
    // Cloud
    { name: 'AWS EC2', category: 'cloud', icon: '☁️', bg: 'bg-sticky-pink', rotation: -1.5 },
    { name: 'AWS S3', category: 'cloud', icon: '📦', bg: 'bg-sticky-yellow', rotation: 2.5 },
    { name: 'AWS IAM', category: 'cloud', icon: '🔑', bg: 'bg-sticky-blue', rotation: -2 },
    { name: 'CloudWatch', category: 'cloud', icon: '📊', bg: 'bg-sticky-green', rotation: 3 },
    { name: 'Auto Scaling', category: 'cloud', icon: '⚖️', bg: 'bg-sticky-purple', rotation: -2.5 },
    
    // AI/ML
    { name: 'Streamlit', category: 'ai', icon: '🎈', bg: 'bg-sticky-teal', rotation: 1 },
    { name: 'Gemini API', category: 'ai', icon: '🤖', bg: 'bg-sticky-pink', rotation: -2.5 },
    { name: 'AI Prompt Eng.', category: 'ai', icon: '💡', bg: 'bg-sticky-yellow', rotation: 2 },
    
    // Tools
    { name: 'GitHub', category: 'tools', icon: '🐙', bg: 'bg-sticky-blue', rotation: -1 },
    { name: 'VS Code', category: 'tools', icon: '💻', bg: 'bg-sticky-green', rotation: 2.5 },
    { name: 'Postman', category: 'tools', icon: '🚀', bg: 'bg-sticky-purple', rotation: -2.5 },
    { name: 'IntelliJ IDEA', category: 'tools', icon: '💎', bg: 'bg-sticky-pink', rotation: 1.5 },
  ];

  const filteredSkills = activeTab === 'all'
    ? skillsList
    : skillsList.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="py-20 px-6 md:px-12 relative overflow-hidden bg-white border-y-3 border-ink select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col items-start text-left mb-12 relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-neoteal/20 border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink/80">
              Technical Stack
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-ink relative">
            Tech Toolkit
            <UnderlineSquiggle color="#4DC9C9" className="bottom-[-8px] scale-95" />
          </h2>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-2.5 mb-12 pb-2 border-b-2 border-dashed border-ink/10">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 border-3 border-ink rounded-xl font-jakarta font-extrabold text-xs md:text-sm flex items-center gap-1.5 transition-all shadow-neo-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo active:translate-x-0 active:translate-y-0 active:shadow-neo-sm cursor-pointer select-none ${
                activeTab === tab.id
                  ? 'bg-neoteal text-ink'
                  : 'bg-white text-ink/85'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>

        {/* Skills Board */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-center items-center"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                whileHover={{ rotate: 0, scale: 1.08, zIndex: 10 }}
                style={{ rotate: `${skill.rotation}deg` }}
                className={`p-4 border-3 border-ink rounded-xl shadow-neo hover:shadow-neo-lg transition-shadow duration-200 select-none flex flex-col items-center justify-center text-center ${skill.bg}`}
              >
                {/* Simulated piece of tape holding the note */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-14 h-4 tape bg-white/40" />

                <div className="w-10 h-10 rounded-full bg-white border-2 border-ink flex items-center justify-center text-xl shadow-neo-sm mb-3">
                  {skill.icon}
                </div>
                <h3 className="font-syne font-extrabold text-sm text-ink mb-1 tracking-tight">
                  {skill.name}
                </h3>
                <span className="font-caveat font-bold text-xs text-ink/50 capitalize">
                  {skill.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
