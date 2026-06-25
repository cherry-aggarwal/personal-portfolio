'use client';

import { motion } from 'framer-motion';

const timeline = [
  { label: 'Student', icon: '📚', desc: 'IIT Jodhpur — AI & Data Science' },
  { label: 'Developer', icon: '💻', desc: 'Open Source & Systems' },
  { label: 'Researcher', icon: '🔬', desc: 'AI/ML & Distributed Systems' },
  { label: 'Builder', icon: '🏗️', desc: 'Production-Grade Applications' },
  { label: 'Athlete', icon: '🏃', desc: 'National-Level Athletics' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 w-[500px] h-[500px] bg-[#7C5CFF] rounded-full opacity-[0.02] blur-[150px] -translate-x-1/2" />

      <div className="section-container">
        {/* Section Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}
          className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#F08DAA] to-transparent" />
            <span className="text-[#F08DAA] text-sm font-medium tracking-widest uppercase">About</span>
          </div>
          <h2 className="text-section-title mb-6">
            The <span className="text-gradient">Story</span> So Far
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Story Content */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6">
            <p className="text-lg text-[#9CA3AF] leading-relaxed">
              I&apos;m a student at{' '}
              <span className="text-white font-medium">IIT Jodhpur</span>, pursuing{' '}
              <span className="text-white font-medium">Artificial Intelligence & Data Science</span>.
              My passion lies at the intersection of distributed systems, machine learning, and building
              tools that solve real problems at scale.
            </p>
            <p className="text-lg text-[#9CA3AF] leading-relaxed">
              From architecting{' '}
              <span className="text-[#F08DAA]">censorship-resilient networks</span> to building{' '}
              <span className="text-[#F08DAA]">multi-agent AI systems</span>, I thrive on turning
              complex ideas into elegant, production-ready software.
            </p>
            <p className="text-lg text-[#9CA3AF] leading-relaxed">
              Beyond code, I&apos;m a <span className="text-white font-medium">national-level athlete</span>,
              bringing the same discipline, perseverance, and competitive spirit from the track to
              every project I build.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-[#23232D]">
              {[
                { value: 'B.Tech', label: 'AI & DS' },
                { value: 'IIT', label: 'Jodhpur' },
                { value: '5+', label: 'Projects' },
              ].map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1 }}>
                  <div className="text-2xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-sm text-[#9CA3AF] mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Growth Timeline */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.4 }}
            className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#F08DAA]/30 via-[#7C5CFF]/20 to-transparent" />

            <div className="space-y-1">
              {timeline.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.15 }}
                  className="relative pl-20 py-5 group">
                  {/* Node */}
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#15151C] border-2 border-[#23232D] group-hover:border-[#F08DAA] transition-colors duration-300 flex items-center justify-center text-xs">
                    {item.icon}
                  </div>
                  {/* Content */}
                  <div className="glass rounded-xl px-6 py-5 group-hover:border-[#F08DAA]/20 transition-all duration-300">
                    <h4 className="text-white font-semibold text-lg">{item.label}</h4>
                    <p className="text-[#9CA3AF] text-sm mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
