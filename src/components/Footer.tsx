import { Mail, Trophy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const socials = [
    { name: 'GitHub', href: 'https://github.com/Samyukta-23', icon: <GithubIcon size={18} /> },
    { name: 'LinkedIn', href: 'http://www.linkedin.com/in/samyukta-a-778060275', icon: <LinkedinIcon size={18} /> },
    { name: 'LeetCode', href: 'https://leetcode.com/Samyukta_23/', icon: <Trophy size={18} /> },
    { name: 'Email', href: 'mailto:asamyukta2006@gmail.com', icon: <Mail size={18} /> },
  ];

  return (
    <footer className="bg-ink text-cream py-16 border-t-3 border-ink select-none text-center">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Brand block */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-12 h-12 bg-neopink border-3 border-cream rounded-xl flex items-center justify-center font-syne font-extrabold text-white text-2xl shadow-[4px_4px_0px_#FFFFFF] mb-4">
            S
          </div>
          <h2 className="font-syne font-extrabold text-xl md:text-2xl text-white tracking-tight">
            Samyukta A
          </h2>
          <p className="font-jakarta font-bold text-xs text-cream/60 mt-1 uppercase tracking-wider">
            B.Tech Information Technology Student
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-10 font-jakarta font-extrabold text-sm text-cream/75">
          <a href="#about" className="hover:text-neoyellow transition-colors">About</a>
          <a href="#skills" className="hover:text-neoyellow transition-colors">Skills</a>
          <a href="#projects" className="hover:text-neoyellow transition-colors">Projects</a>
          <a href="#experience" className="hover:text-neoyellow transition-colors">Experience</a>
          <a href="#achievements" className="hover:text-neoyellow transition-colors">Achievements</a>
          <a href="#education" className="hover:text-neoyellow transition-colors">Education</a>
          <a href="#contact" className="hover:text-neoyellow transition-colors">Contact</a>
        </div>

        {/* Social Buttons */}
        <div className="flex justify-center gap-4 mb-10">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              title={social.name}
              className="w-10 h-10 bg-cream/10 border-2 border-cream rounded-xl flex items-center justify-center text-cream hover:bg-neopink hover:text-white hover:-translate-y-1 transition-all"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full max-w-md mx-auto border-t border-dashed border-cream/15 pt-8">
          <p className="font-jakarta font-semibold text-xs text-cream/45">
            © 2026 Samyukta A · Built with ❤️, React &amp; ☕
          </p>
        </div>

      </div>
    </footer>
  );
};
