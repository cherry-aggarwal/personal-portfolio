'use client';

import { motion } from 'framer-motion';

const athleticsHighlights = [
  {
    title: 'Inter-IIT Sports Meet',
    description: 'Represented IIT Jodhpur in track and field events, competing against top athletes from premier institutes across India.',
    stat: 'IIT Representative',
    icon: '🏅',
  },
  {
    title: 'National-Level Performance',
    description: 'Competed at national-level athletics events, pushing physical and mental boundaries while maintaining academic excellence.',
    stat: 'National Level',
    icon: '🏆',
  },
  {
    title: 'The Athlete\'s Journey',
    description: 'Athletics has shaped my approach to engineering — discipline, resilience, iterative improvement, and the pursuit of excellence under pressure.',
    stat: 'Ongoing',
    icon: '🏃',
  },
];

export default function AthleticsSection() {
  return (
    <section id="athletics" className="relative py-32 overflow-hidden">
      {/* Dynamic background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[#7C5CFF]/[0.02] to-transparent" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#F08DAA] rounded-full opacity-[0.02] blur-[150px]" />
      </div>

      <div className="section-container relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}
          className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#F08DAA] to-transparent" />
            <span className="text-[#F08DAA] text-sm font-medium tracking-widest uppercase">Athletics</span>
          </div>
          <h2 className="text-section-title mb-4">
            Beyond <span className="text-gradient">Code</span>
          </h2>
          <p className="text-section-subtitle max-w-xl">
            The discipline of athletics mirrors the discipline of engineering — both demand persistence, precision, and peak performance.
          </p>
        </motion.div>

        {/* Athletics Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {athleticsHighlights.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="relative group">
              <div className="glass rounded-2xl p-8 card-hover h-full relative overflow-hidden">
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#F08DAA] to-[#7C5CFF] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="text-4xl mb-6">{item.icon}</div>

                <div className="text-xs font-semibold tracking-widest uppercase text-[#F08DAA] mb-3">
                  {item.stat}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#F08DAA] transition-colors">
                  {item.title}
                </h3>

                <p className="text-[#9CA3AF] text-sm leading-relaxed">
                  {item.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-[#23232D] group-hover:border-[#F08DAA]/30 transition-colors duration-300 rounded-br-lg" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.5 }}
          className="mt-16 text-center max-w-2xl mx-auto">
          <blockquote className="text-xl md:text-2xl text-[#9CA3AF] font-light italic leading-relaxed">
            &quot;The same mindset that pushes you to shave seconds off your personal best
            is what drives you to optimize systems for milliseconds.&quot;
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
