'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { GitFork, Globe, Mail, Send } from 'lucide-react';

const socials = [
  { name: 'GitHub', href: 'https://github.com/cherry-aggarwal', icon: GitFork, color: '#F08DAA' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/cherry-aggarwal', icon: Globe, color: '#7C5CFF' },
  { name: 'Email', href: 'mailto:cherry@example.com', icon: Mail, color: '#C94F7C' },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-0 left-1/2 w-[800px] h-[800px] bg-[#F08DAA] rounded-full opacity-[0.02] blur-[200px] -translate-x-1/2" />

      <div className="section-container relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}
          className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#F08DAA]" />
            <span className="text-[#F08DAA] text-sm font-medium tracking-widest uppercase">Contact</span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#F08DAA]" />
          </div>
          <h2 className="text-section-title mb-6">
            Let&apos;s Build Something{' '}
            <span className="text-gradient">Meaningful</span>
          </h2>
          <p className="text-section-subtitle max-w-xl mx-auto">
            Have an idea, a project, or just want to connect? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Social Links */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.7 }}>
            <h3 className="text-xl font-semibold text-white mb-8">Find me online</h3>
            <div className="space-y-4">
              {socials.map((social, i) => {
                const Icon = social.icon;
                return (
                  <motion.a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-4 p-4 glass rounded-xl card-hover group">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300"
                      style={{ backgroundColor: social.color + '15' }}>
                      <Icon className="w-5 h-5 transition-colors duration-300" style={{ color: social.color }} />
                    </div>
                    <div>
                      <span className="text-white font-medium group-hover:text-[#F08DAA] transition-colors">{social.name}</span>
                      <p className="text-xs text-[#9CA3AF] mt-0.5">{social.href.replace('https://', '').replace('mailto:', '')}</p>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M4 12L12 4M12 4H6M12 4V10" stroke={social.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.7 }}>
            <h3 className="text-xl font-semibold text-white mb-8">Send a message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm text-[#9CA3AF] mb-2 font-medium">Name</label>
                <input id="name" type="text" required value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 bg-[#101014] border border-[#23232D] rounded-xl text-white text-sm focus:outline-none focus:border-[#F08DAA]/50 transition-colors placeholder:text-[#9CA3AF]/50"
                  placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-[#9CA3AF] mb-2 font-medium">Email</label>
                <input id="email" type="email" required value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-3 bg-[#101014] border border-[#23232D] rounded-xl text-white text-sm focus:outline-none focus:border-[#F08DAA]/50 transition-colors placeholder:text-[#9CA3AF]/50"
                  placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-[#9CA3AF] mb-2 font-medium">Message</label>
                <textarea id="message" required rows={5} value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full px-4 py-3 bg-[#101014] border border-[#23232D] rounded-xl text-white text-sm focus:outline-none focus:border-[#F08DAA]/50 transition-colors resize-none placeholder:text-[#9CA3AF]/50"
                  placeholder="Tell me about your project..." />
              </div>
              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 bg-gradient-to-r from-[#F08DAA] to-[#C94F7C] rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(240,141,170,0.3)] transition-shadow">
                {submitted ? (
                  <span>Message Sent! ✨</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.5 }}
          className="mt-24 pt-12 border-t border-[#23232D] text-center">
          <p className="text-[#9CA3AF] text-sm">
            Designed & Built by{' '}
            <span className="text-[#F08DAA] font-medium">Cherry Aggarwal</span>
          </p>
          <p className="text-[#9CA3AF]/50 text-xs mt-2">© 2024 — All rights reserved</p>
        </motion.div>
      </div>
    </section>
  );
}
