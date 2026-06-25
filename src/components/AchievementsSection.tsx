'use client';

import { motion } from 'framer-motion';
import { useInView, useCountUp } from '@/hooks/useAnimations';
import { Trophy, Zap, GitBranch, Server, Medal } from 'lucide-react';

const achievements = [
  {
    label: 'Inter-IIT Tech Meet',
    description: 'Finalist',
    value: 0,
    displayText: 'Finalist',
    icon: Trophy,
    color: '#F08DAA',
    isText: true,
  },
  {
    label: 'National Athletics',
    description: 'Representation',
    value: 0,
    displayText: 'National',
    icon: Medal,
    color: '#7C5CFF',
    isText: true,
  },
  {
    label: 'Deployments',
    description: 'Shipped to production',
    value: 100,
    suffix: '+',
    icon: Zap,
    color: '#C94F7C',
    isText: false,
  },
  {
    label: 'Production Systems',
    description: 'Built & maintained',
    value: 5,
    suffix: '+',
    icon: Server,
    color: '#F08DAA',
    isText: false,
  },
  {
    label: 'Open Source',
    description: 'Contributions',
    value: 20,
    suffix: '+',
    icon: GitBranch,
    color: '#7C5CFF',
    isText: false,
  },
];

function StatCard({ achievement, index }: { achievement: typeof achievements[0]; index: number }) {
  const { ref, isInView } = useInView(0.3);
  const count = useCountUp(
    achievement.isText ? 0 : achievement.value,
    2000,
    isInView
  );

  const Icon = achievement.icon;

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.6 }}
      className="glass rounded-2xl p-5 md:p-6 card-hover group relative overflow-hidden min-h-[160px] flex flex-col">
      {/* Accent glow */}
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-[0.06]"
        style={{ backgroundColor: achievement.color }} />

      <div className="relative z-10 flex flex-col flex-1">
        <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl flex items-center justify-center mb-3 transition-colors duration-300"
          style={{ backgroundColor: achievement.color + '15' }}>
          <Icon className="w-4 h-4 md:w-5 md:h-5" style={{ color: achievement.color }} />
        </div>

        <div className="counter-number text-2xl md:text-3xl font-bold text-white mb-1 leading-tight">
          {achievement.isText ? (
            <span style={{ color: achievement.color }}>{achievement.displayText}</span>
          ) : (
            <>
              {count}
              <span style={{ color: achievement.color }}>{achievement.suffix}</span>
            </>
          )}
        </div>

        <p className="text-xs md:text-sm text-[#9CA3AF] font-medium leading-snug mt-auto">{achievement.label}</p>
        {achievement.description && (
          <p className="text-[11px] text-[#9CA3AF]/60 mt-0.5">{achievement.description}</p>
        )}
      </div>
    </motion.div>
  );
}

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-10" />

      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}
          className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#F08DAA]" />
            <span className="text-[#F08DAA] text-sm font-medium tracking-widest uppercase">Achievements</span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#F08DAA]" />
          </div>
          <h2 className="text-section-title">
            By the <span className="text-gradient">Numbers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 max-w-6xl mx-auto">
          {achievements.map((a, i) => (
            <StatCard key={a.label} achievement={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
