import { useStore } from '../store/useStore';
import { Keyboard, Trophy, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const personalBest = useStore((s) => s.personalBest);
  const wpm = useStore((s) => s.wpm);
  const accuracy = useStore((s) => s.accuracy);
  const testStatus = useStore((s) => s.testStatus);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative z-10 flex items-center justify-between px-6 py-4"
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Keyboard className="w-8 h-8 text-neon-cyan drop-shadow-[0_0_8px_#00f0ff]" />
        </motion.div>
        <h1 className="font-orbitron text-xl md:text-2xl font-bold bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
          Speed Nebula
        </h1>
      </div>

      {/* Live Stats */}
      <div className="flex items-center gap-4 md:gap-6">
        {testStatus === 'running' && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-4"
          >
            <div className="flex items-center gap-1.5 text-neon-cyan font-rajdhani">
              <Zap className="w-4 h-4" />
              <span className="text-lg font-bold">{wpm}</span>
              <span className="text-xs text-gray-400">WPM</span>
            </div>
            <div className="font-rajdhani">
              <span className={`text-lg font-bold ${accuracy >= 90 ? 'text-neon-green' : accuracy >= 70 ? 'text-neon-yellow' : 'text-neon-red'}`}>
                {accuracy}%
              </span>
            </div>
          </motion.div>
        )}

        {/* Personal Best */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
          <Trophy className="w-4 h-4 text-neon-yellow" />
          <span className="font-rajdhani text-sm font-semibold text-gray-300">
            PB: <span className="text-neon-yellow">{personalBest}</span> WPM
          </span>
        </div>
      </div>
    </motion.header>
  );
}
