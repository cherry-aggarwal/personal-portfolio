'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Developer & Open Source Contributor',
    org: 'Devlup Labs',
    period: 'Active Member',
    description: 'Contributing to open-source projects, building developer tools, and collaborating with a community of passionate engineers at IIT Jodhpur.',
    tags: ['Open Source', 'Developer Tools', 'Community'],
    icon: '💻',
    accentColor: '#F08DAA',
  },
  {
    role: 'Athletics Team Member',
    org: 'Athletics Society, IIT Jodhpur',
    period: 'Active Member',
    description: 'Representing IIT Jodhpur in inter-IIT athletic competitions. Training and competing at national-level events while maintaining academic excellence.',
    tags: ['Athletics', 'Team Sports', 'Competition'],
    icon: '🏃',
    accentColor: '#7C5CFF',
  },
  {
    role: 'Committee Member',
    org: 'Student Wellbeing Committee',
    period: 'Active Member',
    description: 'Working towards improving student mental health and wellbeing initiatives on campus. Organizing events and creating support systems for the student body.',
    tags: ['Leadership', 'Mental Health', 'Community Service'],
    icon: '🤝',
    accentColor: '#C94F7C',
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[#7C5CFF] rounded-full opacity-[0.02] blur-[120px]" />

      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}
          className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#F08DAA] to-transparent" />
            <span className="text-[#F08DAA] text-sm font-medium tracking-widest uppercase">Experience</span>
          </div>
          <h2 className="text-section-title mb-4">
            Experience & <span className="text-gradient">Leadership</span>
          </h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#F08DAA]/30 via-[#7C5CFF]/20 to-transparent md:-translate-x-[0.5px]" />

          {experiences.map((exp, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className={`relative mb-12 md:mb-16 pl-12 md:pl-0 ${
                i % 2 === 0 ? 'md:pr-[calc(50%+2rem)] md:text-right' : 'md:pl-[calc(50%+2rem)]'
              }`}>
              {/* Timeline Node */}
              <div className="absolute left-0 md:left-1/2 top-6 w-4 h-4 rounded-full border-2 -translate-x-[7px] md:-translate-x-[8px] z-10 transition-colors duration-300"
                style={{ borderColor: exp.accentColor, backgroundColor: '#07070A' }}>
                <div className="absolute inset-0 rounded-full animate-pulse-soft"
                  style={{ backgroundColor: exp.accentColor, opacity: 0.3 }} />
              </div>

              {/* Card */}
              <div className="glass rounded-xl p-6 card-hover group">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xl">{exp.icon}</span>
                  <div>
                    <h3 className="text-white font-semibold text-lg group-hover:text-[#F08DAA] transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm" style={{ color: exp.accentColor }}>{exp.org}</p>
                  </div>
                </div>
                <p className="text-xs text-[#9CA3AF] mb-3 font-medium tracking-wide uppercase">{exp.period}</p>
                <p className="text-[#9CA3AF] text-sm leading-relaxed mb-4">{exp.description}</p>
                <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                  {exp.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium text-[#9CA3AF] bg-[#101014] border border-[#23232D]">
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
}
