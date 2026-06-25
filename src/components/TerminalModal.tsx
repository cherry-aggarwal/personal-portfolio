'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const commands: Record<string, string[]> = {
  whoami: [
    '┌─────────────────────────────────┐',
    '│  Cherry Aggarwal                │',
    '│  IIT Jodhpur                    │',
    '│  AI Engineer                    │',
    '│  Athlete                        │',
    '│  Builder                        │',
    '└─────────────────────────────────┘',
  ],
  'open libr': [
    '🌐 Opening LIBR Showcase...',
    '',
    'LIBR — Moderated Censorship-Resilient Social Network',
    '├── Architecture: Kademlia DHT + Raft Consensus',
    '├── Stack: Go, gRPC, Protocol Buffers',
    '├── Features: P2P, Distributed Moderation',
    '└── Status: Active Development',
    '',
    'Scrolling to Featured section...',
  ],
  stats: [
    '📊 Cherry Aggarwal — Stats',
    '',
    '  Inter-IIT Tech Meet    → Finalist',
    '  Athletics              → National Level',
    '  Deployments            → 100+',
    '  Production Systems     → 5+',
    '  Open Source             → 20+ contributions',
  ],
  help: [
    'Available commands:',
    '',
    '  whoami      — Who is Cherry?',
    '  open libr   — View LIBR showcase',
    '  stats       — Display achievements',
    '  skills      — List tech skills',
    '  clear       — Clear terminal',
    '  help        — Show this message',
  ],
  skills: [
    '🛠️ Technical Skills',
    '',
    '  Languages   → Go, C++, Python, Java, JavaScript',
    '  Backend     → FastAPI, Node.js, PostgreSQL, MongoDB',
    '  AI/ML       → PyTorch, TensorFlow, OpenCV, HuggingFace',
    '  Systems     → Distributed Systems, DHT, Blockchain, Docker',
  ],
};

export default function TerminalModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [lines, setLines] = useState<{ type: 'input' | 'output'; content: string }[]>([
    { type: 'output', content: 'Welcome to Cherry\'s Terminal. Type "help" for commands.' },
    { type: 'output', content: '' },
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [keyBuffer, setKeyBuffer] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const executeCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: { type: 'input' | 'output'; content: string }[] = [{ type: 'input', content: `$ ${cmd}` }];

    if (trimmed === 'clear') {
      setLines([{ type: 'output', content: 'Terminal cleared.' }, { type: 'output', content: '' }]);
      return;
    }

    if (trimmed === 'open libr') {
      const el = document.getElementById('featured');
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 500);
    }

    const output = commands[trimmed];
    if (output) {
      output.forEach((line) => newLines.push({ type: 'output', content: line }));
    } else {
      newLines.push({ type: 'output', content: `Command not found: ${cmd}. Type "help" for available commands.` });
    }
    newLines.push({ type: 'output', content: '' });

    setLines((prev) => [...prev, ...newLines]);
  }, []);

  // Listen for "whoami" keystrokes
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen) return;

      const newBuffer = (keyBuffer + e.key).slice(-6);
      setKeyBuffer(newBuffer);

      if (newBuffer.endsWith('whoami')) {
        setIsOpen(true);
        setKeyBuffer('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyBuffer, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInput.trim()) return;
    executeCommand(currentInput);
    setCurrentInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#0a0a0f] border border-[#23232D] rounded-xl overflow-hidden shadow-2xl">
            {/* Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#101014] border-b border-[#23232D]">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              <span className="text-xs text-[#9CA3AF] font-mono">cherry@portfolio:~</span>
              <button onClick={() => setIsOpen(false)}
                className="text-[#9CA3AF] hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Terminal Body */}
            <div ref={scrollRef}
              className="p-4 h-80 overflow-y-auto font-mono text-sm"
              onClick={() => inputRef.current?.focus()}>
              {lines.map((line, i) => (
                <div key={i} className={`${line.type === 'input' ? 'text-[#F08DAA]' : 'text-[#9CA3AF]'} leading-relaxed whitespace-pre`}>
                  {line.content}
                </div>
              ))}

              {/* Input Line */}
              <form onSubmit={handleSubmit} className="flex items-center mt-1">
                <span className="text-[#F08DAA] mr-2">$</span>
                <input ref={inputRef} type="text" value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  className="flex-1 bg-transparent text-white outline-none font-mono text-sm"
                  autoFocus spellCheck={false} />
                <span className="terminal-cursor" />
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
