import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UnderlineSquiggle } from './Doodles';
import { Mail, Phone, Trophy, Send, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  const contactLinks = [
    { name: 'asamyukta2006@gmail.com', href: 'mailto:asamyukta2006@gmail.com', icon: <Mail size={16} />, bg: 'bg-sticky-pink' },
    { name: '+91 93444 47970', href: 'tel:+919344447970', icon: <Phone size={16} />, bg: 'bg-sticky-green' },
    { name: 'linkedin.com/in/samyukta-a', href: 'http://www.linkedin.com/in/samyukta-a-778060275', icon: <LinkedinIcon size={16} />, bg: 'bg-sticky-blue' },
    { name: 'github.com/Samyukta-23', href: 'https://github.com/Samyukta-23', icon: <GithubIcon size={16} />, bg: 'bg-sticky-teal' },
    { name: 'leetcode.com/Samyukta_23', href: 'https://leetcode.com/Samyukta_23/', icon: <Trophy size={16} />, bg: 'bg-sticky-yellow' },
  ];

  return (
    <section id="contact" className="py-20 px-6 md:px-12 relative overflow-hidden bg-white border-t-3 border-ink select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col items-start text-left mb-16 relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-neoteal/20 border-2 border-ink rounded-full font-jakarta font-extrabold text-xs text-ink/80">
              Get in Touch
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-ink relative">
            Let's Talk
            <UnderlineSquiggle color="#4DC9C9" className="bottom-[-8px] scale-95" />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Links as Stickers */}
          <div className="lg:col-span-5 flex flex-col gap-5 text-left">
            <h3 className="font-syne font-extrabold text-xl text-ink mb-2">
              Have an idea or opportunity? 👋
            </h3>
            <p className="font-jakarta font-semibold text-sm md:text-base text-ink/75 leading-relaxed mb-6">
              I'm always open to discussing new projects, internships, coding collaborations, or just a chat about cloud, Java, or sustainability!
            </p>

            <div className="flex flex-col gap-4">
              {contactLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 6, rotate: idx % 2 === 0 ? 0.5 : -0.5 }}
                  className={`flex items-center gap-4 p-4 border-3 border-ink rounded-2xl shadow-neo hover:shadow-neo-lg transition-all ${link.bg}`}
                >
                  {/* Tape decoration */}
                  <div className="absolute -top-3 left-6 w-10 h-3.5 tape bg-white/40" />

                  <div className="w-9 h-9 bg-white border-2 border-ink rounded-lg flex items-center justify-center text-ink shadow-neo-sm shrink-0">
                    {link.icon}
                  </div>
                  <span className="font-jakarta font-extrabold text-xs md:text-sm text-ink truncate">
                    {link.name}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right Column: Handwritten Pinned Letter Form */}
          <div className="lg:col-span-7 border-3 border-ink rounded-3xl bg-cream p-6 md:p-8 shadow-neo relative">
            {/* Pinned pushpin effect */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-neopink border-3 border-ink shadow-neo-sm flex items-center justify-center z-10">
              <div className="w-2.5 h-2.5 rounded-full bg-white/60" />
            </div>

            <div className="mb-6 border-b-2 border-dashed border-ink/15 pb-4">
              <h3 className="font-syne font-extrabold text-lg md:text-xl text-ink mb-1 text-center">
                Send a Message
              </h3>
              <p className="font-caveat font-extrabold text-base text-ink/60 text-center">
                I will get back to you within 24 hours!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div className="flex flex-col gap-1.5">
                <label className="font-syne font-bold text-xs uppercase tracking-wider text-ink/70">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Zariah Niles"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="px-4 py-3 border-3 border-ink rounded-xl font-jakarta font-semibold text-sm text-ink bg-white shadow-neo-sm focus:outline-none focus:bg-white focus:-translate-y-0.5 focus:shadow-neo transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-syne font-bold text-xs uppercase tracking-wider text-ink/70">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="px-4 py-3 border-3 border-ink rounded-xl font-jakarta font-semibold text-sm text-ink bg-white shadow-neo-sm focus:outline-none focus:bg-white focus:-translate-y-0.5 focus:shadow-neo transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-syne font-bold text-xs uppercase tracking-wider text-ink/70">
                  About Project / Opportunities
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me what you'd like to discuss..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="px-4 py-3 border-3 border-ink rounded-xl font-jakarta font-semibold text-sm text-ink bg-white shadow-neo-sm focus:outline-none focus:bg-white focus:-translate-y-0.5 focus:shadow-neo transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSent}
                className="w-full py-4 bg-ink text-white border-3 border-ink rounded-xl font-jakarta font-extrabold text-sm md:text-base flex items-center justify-center gap-2 shadow-neo hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-lg active:translate-x-0 active:translate-y-0 active:shadow-neo transition-all cursor-pointer disabled:bg-ink/50 disabled:cursor-not-allowed select-none"
              >
                {isSubmitting ? (
                  <span>Sending Letter... ✉️</span>
                ) : isSent ? (
                  <span className="text-neogreen flex items-center gap-1.5">
                    Message Pinned! <Check size={16} />
                  </span>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
