'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface Skill {
  name: string;
  projects?: string[];
  area?: string;
}

interface Category {
  color: string;
  skills: Skill[];
}

const categories: Record<string, Category> = {
  Languages: {
    color: '#F08DAA',
    skills: [
      { name: 'Go', area: 'Systems & Backend', projects: ['LIBR', 'PanCache'] },
      { name: 'C++', area: 'Competitive & Systems', projects: ['Algorithms', 'Systems'] },
      { name: 'Python', area: 'AI/ML & Backend', projects: ['MATs', 'COVID Detection'] },
      { name: 'Java', area: 'Backend & Android', projects: ['Enterprise Apps'] },
      { name: 'JavaScript', area: 'Full Stack', projects: ['BookMyShow 2.0', 'Adobe Inter-IIT'] },
    ],
  },
  Backend: {
    color: '#7C5CFF',
    skills: [
      { name: 'FastAPI', area: 'REST APIs', projects: ['MATs', 'COVID Detection'] },
      { name: 'Node.js', area: 'Backend Services', projects: ['BookMyShow 2.0'] },
      { name: 'PostgreSQL', area: 'Relational DB', projects: ['LIBR', 'Production Apps'] },
      { name: 'MongoDB', area: 'Document Store', projects: ['MATs', 'Web Apps'] },
    ],
  },
  'AI/ML': {
    color: '#C94F7C',
    skills: [
      { name: 'PyTorch', area: 'Deep Learning', projects: ['COVID Detection'] },
      { name: 'TensorFlow', area: 'ML Pipelines', projects: ['COVID Detection'] },
      { name: 'OpenCV', area: 'Computer Vision', projects: ['COVID Detection', 'Adobe Inter-IIT'] },
      { name: 'HuggingFace', area: 'NLP & Transformers', projects: ['MATs', 'COVID Detection'] },
      { name: 'Federated Learning', area: 'Distributed ML', projects: ['Research'] },
    ],
  },
  Systems: {
    color: '#FF8C42',
    skills: [
      { name: 'Distributed Systems', area: 'Architecture', projects: ['LIBR', 'PanCache'] },
      { name: 'Kademlia DHT', area: 'P2P Networks', projects: ['LIBR'] },
      { name: 'Blockchain', area: 'Decentralized', projects: ['BookMyShow 2.0'] },
      { name: 'Docker', area: 'Containerization', projects: ['PanCache', 'Deployments'] },
    ],
  },
};

function SkillNode({ skill, color, isActive, isHighlighted, onHover, onLeave }: {
  skill: Skill;
  color: string;
  isActive: boolean;
  isHighlighted: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  return (
    <motion.div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`relative group cursor-pointer transition-all duration-300 ${!isActive && !isHighlighted ? 'opacity-25' : ''}`}
      whileHover={{ scale: 1.08 }}
    >
      <div className={`relative flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300
        ${isHighlighted
          ? 'border-opacity-50 shadow-lg'
          : 'border-[#23232D] hover:border-opacity-40'
        }`}
        style={{
          borderColor: isHighlighted ? color : undefined,
          backgroundColor: isHighlighted ? color + '10' : 'rgba(16, 16, 20, 0.6)',
          boxShadow: isHighlighted ? `0 0 25px ${color}15, 0 0 50px ${color}08` : undefined,
        }}
      >
        {/* Glow dot */}
        <div className="relative flex-shrink-0">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
          <div className="absolute inset-0 w-2.5 h-2.5 rounded-full animate-pulse-soft"
            style={{ backgroundColor: color, filter: 'blur(4px)' }} />
        </div>

        <span className="text-sm font-medium text-white whitespace-nowrap">{skill.name}</span>
      </div>

      {/* Tooltip */}
      <AnimatePresence>
        {isHighlighted && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-3 pointer-events-none"
          >
            <div className="glass-strong rounded-xl px-4 py-3 min-w-[180px] shadow-2xl" style={{ borderColor: color + '30' }}>
              <p className="text-sm font-semibold text-white mb-1">{skill.name}</p>
              {skill.area && (
                <p className="text-xs text-[#9CA3AF] mb-2">{skill.area}</p>
              )}
              {skill.projects && skill.projects.length > 0 && (
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color }}>Used in</p>
                  {skill.projects.map((p) => (
                    <p key={p} className="text-xs text-[#9CA3AF]">• {p}</p>
                  ))}
                </div>
              )}
              {/* Tooltip arrow */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#15151C] border-r border-b" style={{ borderColor: 'rgba(35,35,45,0.7)' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function CategoryCluster({ name, category, activeCategory, hoveredSkill, onSkillHover, onSkillLeave, index }: {
  name: string;
  category: Category;
  activeCategory: string | null;
  hoveredSkill: string | null;
  onSkillHover: (name: string) => void;
  onSkillLeave: () => void;
  index: number;
}) {
  const isActive = activeCategory === null || activeCategory === name;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
      className={`relative transition-opacity duration-300 ${isActive ? '' : 'opacity-30'}`}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-5 h-5 rounded-md flex items-center justify-center"
          style={{ backgroundColor: category.color + '20' }}>
          <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: category.color }} />
        </div>
        <h4 className="text-sm font-semibold tracking-wide" style={{ color: category.color }}>{name}</h4>
        <div className="flex-1 h-[1px]" style={{ background: `linear-gradient(to right, ${category.color}20, transparent)` }} />
      </div>

      {/* Skill nodes */}
      <div className="flex flex-wrap gap-2.5">
        {category.skills.map((skill) => (
          <SkillNode
            key={skill.name}
            skill={skill}
            color={category.color}
            isActive={isActive}
            isHighlighted={hoveredSkill === skill.name}
            onHover={() => onSkillHover(skill.name)}
            onLeave={onSkillLeave}
          />
        ))}
      </div>

      {/* Decorative connection lines between nodes (CSS-based) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/2 left-1/2 w-[200px] h-[200px] rounded-full -translate-x-1/2 -translate-y-1/2 opacity-[0.03]"
          style={{ background: `radial-gradient(circle, ${category.color}, transparent)` }} />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}
          className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#F08DAA] to-transparent" />
            <span className="text-[#F08DAA] text-sm font-medium tracking-widest uppercase">Skills</span>
          </div>
          <h2 className="text-section-title mb-4">
            Skill <span className="text-gradient">Ecosystem</span>
          </h2>
          <p className="text-section-subtitle max-w-xl">
            An interactive network of technologies I work with daily. Hover to explore connections.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-10">
          <button onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
              activeCategory === null ? 'bg-[#F08DAA]/20 text-[#F08DAA] border border-[#F08DAA]/30' : 'text-[#9CA3AF] border border-[#23232D] hover:border-[#F08DAA]/20'
            }`}>All</button>
          {Object.entries(categories).map(([name, cat]) => (
            <button key={name} onClick={() => setActiveCategory(name === activeCategory ? null : name)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
                activeCategory === name ? 'border' : 'text-[#9CA3AF] border border-[#23232D] hover:border-[#F08DAA]/20'
              }`}
              style={activeCategory === name ? { backgroundColor: cat.color + '20', color: cat.color, borderColor: cat.color + '50' } : {}}>
              {name}
            </button>
          ))}
        </motion.div>

        {/* Skill Network */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="glass rounded-2xl p-6 md:p-10 relative overflow-hidden"
        >
          {/* Background decorations */}
          <div className="absolute inset-0 bg-grid-fine opacity-10 pointer-events-none" />
          <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-[#F08DAA] rounded-full opacity-[0.02] blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-[#7C5CFF] rounded-full opacity-[0.02] blur-[100px]" />

          <div className="relative z-10 grid md:grid-cols-2 gap-10">
            {Object.entries(categories).map(([name, cat], i) => (
              <CategoryCluster
                key={name}
                name={name}
                category={cat}
                activeCategory={activeCategory}
                hoveredSkill={hoveredSkill}
                onSkillHover={setHoveredSkill}
                onSkillLeave={() => setHoveredSkill(null)}
                index={i}
              />
            ))}
          </div>
        </motion.div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          {Object.entries(categories).map(([name, cat]) => (
            <div key={name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
              <span className="text-xs text-[#9CA3AF]">{name}</span>
              <span className="text-[10px] text-[#9CA3AF]/50">({cat.skills.length})</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
