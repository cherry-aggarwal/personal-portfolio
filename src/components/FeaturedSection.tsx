'use client';

import { motion } from 'framer-motion';

const features = [
  { title: 'Kademlia DHT', desc: 'Distributed hash table for decentralized content addressing and peer discovery', icon: '🌐' },
  { title: 'Distributed Moderation', desc: 'Community-driven content moderation without centralized authority', icon: '🛡️' },
  { title: 'Consensus Layer', desc: 'Byzantine fault-tolerant consensus for consistent state across nodes', icon: '⚡' },
  { title: 'P2P Network', desc: 'Peer-to-peer communication layer with NAT traversal and relay support', icon: '🔗' },
];

function ArchitectureDiagram() {
  return (
    <svg viewBox="0 0 600 400" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fgAccent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F08DAA" />
          <stop offset="100%" stopColor="#7C5CFF" />
        </linearGradient>
        <filter id="fgGlow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Grid background */}
      <g opacity="0.08">
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 20} x2="600" y2={i * 20} stroke="#7C5CFF" strokeWidth="0.5" />
        ))}
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="400" stroke="#7C5CFF" strokeWidth="0.5" />
        ))}
      </g>

      {/* Central node */}
      <g filter="url(#fgGlow)">
        <circle cx="300" cy="200" r="35" fill="none" stroke="url(#fgAccent)" strokeWidth="2" opacity="0.6">
          <animate attributeName="r" values="35;40;35" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="300" cy="200" r="20" fill="#15151C" stroke="#F08DAA" strokeWidth="1.5" />
        <text x="300" y="205" textAnchor="middle" fill="#F08DAA" fontSize="12" fontWeight="bold">LIBR</text>
      </g>

      {/* Outer nodes */}
      {[
        { x: 120, y: 80, label: 'DHT' },
        { x: 480, y: 80, label: 'MOD' },
        { x: 120, y: 320, label: 'P2P' },
        { x: 480, y: 320, label: 'CON' },
        { x: 80, y: 200, label: 'CLI' },
        { x: 520, y: 200, label: 'API' },
      ].map((node, i) => (
        <g key={i}>
          <line x1="300" y1="200" x2={node.x} y2={node.y}
            stroke="#7C5CFF" strokeWidth="0.8" opacity="0.2" strokeDasharray="4,4">
            <animate attributeName="stroke-dashoffset" from="0" to="-80" dur={`${5 + i}s`} repeatCount="indefinite" />
          </line>
          <circle cx={node.x} cy={node.y} r="18" fill="#15151C" stroke="#23232D" strokeWidth="1" />
          <circle cx={node.x} cy={node.y} r="18" fill="none" stroke="#7C5CFF" strokeWidth="0.5" opacity="0.3">
            <animate attributeName="r" values="18;24;18" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.05;0.3" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
          </circle>
          <text x={node.x} y={node.y + 4} textAnchor="middle" fill="#9CA3AF" fontSize="9" fontWeight="600">{node.label}</text>
        </g>
      ))}

      {/* Data packets flowing */}
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} r="3" fill="#F08DAA" opacity="0.6" filter="url(#fgGlow)">
          <animate attributeName="cx" values={`300;${[120, 480, 120, 480][i]};300`}
            dur={`${3 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.8}s`} />
          <animate attributeName="cy" values={`200;${[80, 80, 320, 320][i]};200`}
            dur={`${3 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.8}s`} />
          <animate attributeName="opacity" values="0;0.8;0" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.8}s`} />
        </circle>
      ))}
    </svg>
  );
}

export default function FeaturedSection() {
  return (
    <section id="featured" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-20" />
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-[#F08DAA] rounded-full opacity-[0.02] blur-[200px] -translate-x-1/2 -translate-y-1/2" />

      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}
          className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#F08DAA]" />
            <span className="text-[#F08DAA] text-sm font-medium tracking-widest uppercase">Featured Project</span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#F08DAA]" />
          </div>
          <h2 className="text-section-title mb-4">
            <span className="text-gradient">LIBR</span>
          </h2>
          <p className="text-section-subtitle max-w-2xl mx-auto">
            A moderated, censorship-resilient social network built on distributed systems primitives
          </p>
        </motion.div>

        {/* Architecture Visualization */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-2xl p-8 md:p-12 mb-16 max-w-4xl mx-auto">
          <ArchitectureDiagram />
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1 }}
              className="glass rounded-xl p-6 card-hover group">
              <div className="text-2xl mb-4">{feature.icon}</div>
              <h4 className="text-white font-semibold mb-2 group-hover:text-[#F08DAA] transition-colors">{feature.title}</h4>
              <p className="text-[#9CA3AF] text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Pills */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mt-12">
          {['Go', 'Kademlia DHT', 'gRPC', 'Protocol Buffers', 'Raft Consensus', 'WebSocket'].map((tech) => (
            <span key={tech} className="px-4 py-2 rounded-full text-xs font-medium text-[#9CA3AF] border border-[#23232D] bg-[#101014]/50 hover:border-[#F08DAA]/30 hover:text-[#F08DAA] transition-all duration-300">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
