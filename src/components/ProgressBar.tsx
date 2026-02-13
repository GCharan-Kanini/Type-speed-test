import { useStore } from '../store/useStore';
import { motion } from 'framer-motion';

export default function ProgressBar() {
  const quote = useStore((s) => s.quote);
  const typedText = useStore((s) => s.typedText);
  const timeLeft = useStore((s) => s.timeLeft);
  const timeLimit = useStore((s) => s.timeLimit);
  const testStatus = useStore((s) => s.testStatus);

  const charProgress = quote.length > 0 ? (typedText.length / quote.length) * 100 : 0;
  const timeProgress = (timeLeft / timeLimit) * 100;

  return (
    <div className="space-y-3">
      {/* Character progress */}
      <div className="relative">
        <div className="flex justify-between mb-1">
          <span className="text-xs font-rajdhani text-gray-400">Progress</span>
          <span className="text-xs font-rajdhani text-gray-400">{Math.round(charProgress)}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/5 overflow-hidden backdrop-blur-sm">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta relative"
            style={{ width: `${charProgress}%` }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer bg-[length:200%_100%]" />
          </motion.div>
        </div>
      </div>

      {/* Timer bar */}
      {testStatus !== 'idle' && (
        <div className="relative">
          <div className="flex justify-between mb-1">
            <span className="text-xs font-rajdhani text-gray-400">Time</span>
            <span className={`text-xs font-orbitron font-bold ${timeLeft <= 10 ? 'text-neon-red animate-pulse' : 'text-neon-cyan'}`}>
              {timeLeft}s
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/5 overflow-hidden backdrop-blur-sm">
            <motion.div
              className={`h-full rounded-full ${
                timeLeft <= 10
                  ? 'bg-gradient-to-r from-neon-red to-neon-yellow'
                  : 'bg-gradient-to-r from-neon-green to-neon-cyan'
              }`}
              animate={{ width: `${timeProgress}%` }}
              transition={{ duration: 0.5, ease: 'linear' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
