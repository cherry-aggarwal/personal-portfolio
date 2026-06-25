'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { GitFork, ExternalLink, Award } from 'lucide-react';
import { useRef } from 'react';

interface Project {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  gradient: string;
  accentColor: string;
  badges?: string[];
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: 'LIBR',
    tagline: 'Censorship-Resilient Social Network',
    description: 'A moderated, decentralized social network using Kademlia DHT, distributed moderation, and consensus protocols for censorship-resilient communication.',
    tech: ['Go', 'Kademlia DHT', 'gRPC', 'Raft'],
    github: 'https://github.com/libr-forum/libr',
    gradient: 'from-[#F08DAA]/20 to-[#7C5CFF]/20',
    accentColor: '#F08DAA',
  },
  {
    title: 'Adobe Inter-IIT',
    tagline: 'Intelligent Document Understanding',
    description: 'Built for Adobe\'s problem statement at Inter-IIT Tech Meet 14.0. Developed AI-powered document understanding, information extraction, and intelligent workflow automation at national-level competition scale.',
    tech: ['Python', 'Computer Vision', 'AI/ML', 'FastAPI', 'React'],
    github: 'https://github.com/lakshyajain-0291/adobe-inter-iit',
    live: 'https://adobe-inter-iit.vercel.app',
    gradient: 'from-[#FF4500]/15 via-[#F08DAA]/10 to-[#7C5CFF]/20',
    accentColor: '#FF4500',
    badges: ['Inter-IIT Tech Meet 14.0', 'National Finalist Project'],
    featured: true,
  },
  {
    title: 'MATs',
    tagline: 'Multi-Agent Trading Assistant',
    description: 'An AI-powered multi-agent system for automated trading analysis, utilizing LLMs for market research, sentiment analysis, and trade execution strategies.',
    tech: ['Python', 'LangChain', 'FastAPI', 'OpenAI'],
    github: 'https://github.com/cherry-aggarwal/WARP-BlackRock',
    gradient: 'from-[#7C5CFF]/20 to-[#F08DAA]/20',
    accentColor: '#7C5CFF',
  },
  {
    title: 'BookMyShow 2.0',
    tagline: 'Decentralized Ticket Platform',
    description: 'A blockchain-based ticketing platform eliminating scalping and fraud through smart contracts, NFT tickets, and decentralized verification.',
    tech: ['Solidity', 'React', 'Node.js', 'Ethereum'],
    github: 'https://github.com/cherry-aggarwal',
    gradient: 'from-[#F08DAA]/20 to-[#C94F7C]/20',
    accentColor: '#C94F7C',
  },
  {
    title: 'PanCache',
    tagline: 'High-Performance Caching System',
    description: 'A distributed caching layer with consistent hashing, LRU eviction, and replication for high-throughput, low-latency data access in microservices.',
    tech: ['Go', 'Redis', 'Docker', 'gRPC'],
    github: 'https://github.com/dkstlzk/PANCache',
    gradient: 'from-[#7C5CFF]/20 to-[#9CA3AF]/10',
    accentColor: '#7C5CFF',
  },
  {
    title: 'COVID Detection',
    tagline: 'Multimodal Deep Learning Pipeline',
    description: 'A multimodal deep learning pipeline combining chest X-ray imaging with clinical metadata for accurate COVID-19 detection using ensemble models.',
    tech: ['Python', 'PyTorch', 'OpenCV', 'HuggingFace'],
    github: 'https://github.com/cherry-aggarwal/Covid_Detection',
    gradient: 'from-[#F08DAA]/20 to-[#7C5CFF]/20',
    accentColor: '#F08DAA',
  },
];

/* ──────────────────────────────────────────────
   Adobe Inter-IIT Mockup SVG
   ────────────────────────────────────────────── */
function AdobeMockup() {
  return (
    <svg viewBox="0 0 280 160" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="adobeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF4500" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#F08DAA" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0.6" />
        </linearGradient>
        <filter id="aGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* Grid */}
      <g opacity="0.06">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 20} x2="280" y2={i * 20} stroke="#7C5CFF" strokeWidth="0.5" />
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="160" stroke="#7C5CFF" strokeWidth="0.5" />
        ))}
      </g>
      {/* Document icon */}
      <rect x="105" y="30" width="70" height="90" rx="6" fill="#15151C" stroke="#FF4500" strokeWidth="1.2" opacity="0.7" />
      <rect x="115" y="45" width="30" height="3" rx="1.5" fill="#FF4500" opacity="0.5" />
      <rect x="115" y="53" width="45" height="2" rx="1" fill="#9CA3AF" opacity="0.3" />
      <rect x="115" y="59" width="40" height="2" rx="1" fill="#9CA3AF" opacity="0.25" />
      <rect x="115" y="65" width="42" height="2" rx="1" fill="#9CA3AF" opacity="0.2" />
      <rect x="115" y="75" width="20" height="12" rx="3" fill="#FF4500" opacity="0.15" stroke="#FF4500" strokeWidth="0.5" />
      <rect x="140" y="75" width="20" height="12" rx="3" fill="#7C5CFF" opacity="0.15" stroke="#7C5CFF" strokeWidth="0.5" />
      {/* AI scan lines */}
      <line x1="100" y1="55" x2="75" y2="45" stroke="#F08DAA" strokeWidth="0.6" opacity="0.3" strokeDasharray="3,3">
        <animate attributeName="stroke-dashoffset" from="0" to="-60" dur="4s" repeatCount="indefinite" />
      </line>
      <line x1="100" y1="75" x2="60" y2="95" stroke="#7C5CFF" strokeWidth="0.6" opacity="0.3" strokeDasharray="3,3">
        <animate attributeName="stroke-dashoffset" from="0" to="-60" dur="5s" repeatCount="indefinite" />
      </line>
      <line x1="180" y1="55" x2="210" y2="40" stroke="#FF4500" strokeWidth="0.6" opacity="0.3" strokeDasharray="3,3">
        <animate attributeName="stroke-dashoffset" from="0" to="-60" dur="4.5s" repeatCount="indefinite" />
      </line>
      <line x1="180" y1="80" x2="220" y2="100" stroke="#F08DAA" strokeWidth="0.6" opacity="0.3" strokeDasharray="3,3">
        <animate attributeName="stroke-dashoffset" from="0" to="-60" dur="5.5s" repeatCount="indefinite" />
      </line>
      {/* Extraction nodes */}
      {[
        { x: 60, y: 40, label: 'CV' },
        { x: 50, y: 95, label: 'NLP' },
        { x: 220, y: 35, label: 'AI' },
        { x: 230, y: 105, label: 'OCR' },
      ].map((n, i) => (
        <g key={i} filter="url(#aGlow)">
          <circle cx={n.x} cy={n.y} r="12" fill="#15151C" stroke="url(#adobeGrad)" strokeWidth="0.8" opacity="0.7" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fill="#FF4500" fontSize="7" fontWeight="600" opacity="0.8">{n.label}</text>
          <circle cx={n.x} cy={n.y} r="16" fill="none" stroke="#FF4500" strokeWidth="0.3" opacity="0.2">
            <animate attributeName="r" values="14;20;14" dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.2;0.05;0.2" dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      {/* Scanning beam */}
      <rect x="108" y="35" width="64" height="2" rx="1" fill="url(#adobeGrad)" opacity="0.3">
        <animate attributeName="y" values="35;115;35" dur="6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.1;0.4;0.1" dur="6s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Featured Adobe Card (full-width)
   ────────────────────────────────────────────── */
function FeaturedProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7 }}
      className="col-span-full mb-4"
    >
      <div className="glass rounded-2xl overflow-hidden card-hover group relative border border-[#FF4500]/10 hover:border-[#FF4500]/25 transition-all duration-500">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF4500] via-[#F08DAA] to-[#7C5CFF]" />

        <div className="grid md:grid-cols-2 gap-0">
          {/* Visual Side */}
          <div className="relative h-64 md:h-auto bg-gradient-to-br from-[#FF4500]/10 via-[#F08DAA]/5 to-[#7C5CFF]/10 flex items-center justify-center overflow-hidden p-8">
            <div className="absolute inset-0 bg-grid-fine opacity-20" />
            <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-[#FF4500] rounded-full opacity-[0.04] blur-[80px] -translate-x-1/2 -translate-y-1/2" />
            <div className="relative z-10 w-full max-w-[280px]">
              <AdobeMockup />
            </div>
          </div>

          {/* Content Side */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.badges?.map((badge) => (
                <span key={badge} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide uppercase bg-[#FF4500]/10 text-[#FF4500] border border-[#FF4500]/20">
                  <Award className="w-3 h-3" />
                  {badge}
                </span>
              ))}
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-[#FF4500] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-[#FF4500]/70 font-medium mb-4">{project.tagline}</p>
            <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Tech */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full text-xs font-medium text-[#9CA3AF] bg-[#101014] border border-[#23232D]">
                  {t}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-[#23232D] hover:border-[#FF4500]/30 hover:bg-[#FF4500]/5 transition-all duration-300">
                <GitFork className="w-4 h-4" /> GitHub
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#FF4500]/80 to-[#F08DAA]/80 hover:shadow-[0_0_20px_rgba(255,69,0,0.25)] transition-all duration-300">
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Standard Project Card
   ────────────────────────────────────────────── */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-150, 150], [5, -5]);
  const rotateY = useTransform(x, [-150, 150], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div ref={cardRef}
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.6 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
      className="glass rounded-2xl overflow-hidden card-hover group cursor-pointer"
    >
      {/* Project Visual */}
      <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-grid-fine opacity-30" />
        <motion.div whileHover={{ scale: 1.05 }} className="relative z-10">
          <div className="w-20 h-20 rounded-2xl border-2 flex items-center justify-center"
            style={{ borderColor: project.accentColor + '40', background: '#15151C' }}>
            <span className="text-2xl font-bold" style={{ color: project.accentColor }}>
              {project.title.charAt(0)}
            </span>
          </div>
        </motion.div>
        <div className="absolute top-4 right-4 w-2 h-2 rounded-full animate-pulse-soft"
          style={{ backgroundColor: project.accentColor }} />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-white group-hover:text-[#F08DAA] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-[#9CA3AF] mt-0.5">{project.tagline}</p>
          </div>
          <div className="flex gap-2">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-[#23232D] transition-colors"
              onClick={(e) => e.stopPropagation()}>
              <GitFork className="w-4 h-4 text-[#9CA3AF] hover:text-white transition-colors" />
            </a>
            {project.live ? (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-[#23232D] transition-colors"
                onClick={(e) => e.stopPropagation()}>
                <ExternalLink className="w-4 h-4 text-[#9CA3AF] hover:text-white transition-colors" />
              </a>
            ) : (
              <span className="p-2 rounded-lg opacity-30">
                <ExternalLink className="w-4 h-4 text-[#9CA3AF]" />
              </span>
            )}
          </div>
        </div>

        <p className="text-[#9CA3AF] text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="px-3 py-1 rounded-full text-xs font-medium text-[#9CA3AF] bg-[#101014] border border-[#23232D]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Projects Section
   ────────────────────────────────────────────── */
export default function ProjectsSection() {
  const featuredProjects = projects.filter((p) => p.featured);
  const regularProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}
          className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#F08DAA] to-transparent" />
            <span className="text-[#F08DAA] text-sm font-medium tracking-widest uppercase">Projects</span>
          </div>
          <h2 className="text-section-title mb-4">
            Things I&apos;ve <span className="text-gradient">Built</span>
          </h2>
          <p className="text-section-subtitle max-w-xl">
            A collection of projects spanning distributed systems, AI/ML, and decentralized technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured projects render full-width first */}
          {featuredProjects.map((project, i) => (
            <FeaturedProjectCard key={project.title} project={project} index={i} />
          ))}
          {/* Regular projects */}
          {regularProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i + featuredProjects.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
