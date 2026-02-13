import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Trophy, Zap, Target, Clock, RotateCcw, Sparkles } from 'lucide-react';

export default function Results() {
  const {
    testStatus,
    wpm,
    accuracy,
    correctChars,
    incorrectChars,
    wpmHistory,
    timeLimit,
    timeLeft,
    personalBest,
    resetTest,
  } = useStore();

  const isVisible = testStatus === 'finished';
  const elapsedTime = timeLimit - timeLeft;
  const isNewBest = wpm >= personalBest && wpm > 0;

  const chartData = wpmHistory.map((w, i) => ({
    time: (i + 1) * 2,
    wpm: w,
  }));

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && resetTest()}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 40 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="w-full max-w-lg rounded-2xl border border-white/10 bg-gray-900/95 backdrop-blur-xl p-6 md:p-8 shadow-[0_0_60px_rgba(0,240,255,0.1)]"
          >
            {/* Header */}
            <div className="text-center mb-6">
              {isNewBest && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.3, 1] }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="flex items-center justify-center gap-2 mb-2"
                >
                  <Sparkles className="w-5 h-5 text-neon-yellow" />
                  <span className="text-neon-yellow font-orbitron text-sm font-bold animate-glow-pulse">NEW PERSONAL BEST!</span>
                  <Sparkles className="w-5 h-5 text-neon-yellow" />
                </motion.div>
              )}
              <h2 className="font-orbitron text-2xl font-bold bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
                Test Complete
              </h2>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="p-4 rounded-xl bg-neon-cyan/5 border border-neon-cyan/20 text-center"
              >
                <Zap className="w-5 h-5 text-neon-cyan mx-auto mb-1" />
                <p className="text-3xl font-orbitron font-bold text-neon-cyan">{wpm}</p>
                <p className="text-xs text-gray-400 font-rajdhani uppercase">Words/min</p>
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="p-4 rounded-xl bg-neon-green/5 border border-neon-green/20 text-center"
              >
                <Target className="w-5 h-5 text-neon-green mx-auto mb-1" />
                <p className="text-3xl font-orbitron font-bold text-neon-green">{accuracy}%</p>
                <p className="text-xs text-gray-400 font-rajdhani uppercase">Accuracy</p>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 text-center"
              >
                <Clock className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                <p className="text-2xl font-orbitron font-bold text-gray-200">{elapsedTime}s</p>
                <p className="text-xs text-gray-400 font-rajdhani uppercase">Time</p>
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 text-center"
              >
                <Trophy className="w-5 h-5 text-neon-yellow mx-auto mb-1" />
                <p className="text-lg font-rajdhani">
                  <span className="text-neon-green font-bold">{correctChars}</span>
                  <span className="text-gray-500 mx-1">/</span>
                  <span className="text-neon-red font-bold">{incorrectChars}</span>
                </p>
                <p className="text-xs text-gray-400 font-rajdhani uppercase">Correct/Errors</p>
              </motion.div>
            </div>

            {/* WPM Chart */}
            {chartData.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-6 p-4 rounded-xl bg-black/30 border border-white/5"
              >
                <p className="text-xs text-gray-400 font-rajdhani uppercase mb-2">Speed Curve</p>
                <ResponsiveContainer width="100%" height={120}>
                  <LineChart data={chartData}>
                    <XAxis dataKey="time" tick={{ fill: '#555', fontSize: 10 }} tickLine={false} />
                    <YAxis tick={{ fill: '#555', fontSize: 10 }} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(0,0,0,0.9)',
                        border: '1px solid rgba(0,240,255,0.3)',
                        borderRadius: '8px',
                        fontFamily: 'Rajdhani',
                        fontSize: '12px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="wpm"
                      stroke="#00f0ff"
                      strokeWidth={2}
                      dot={{ fill: '#00f0ff', r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            )}

            {/* Action */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={resetTest}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-rajdhani font-bold text-sm uppercase
                bg-gradient-to-r from-neon-cyan to-neon-magenta text-black
                shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]
                transition-shadow"
            >
              <RotateCcw className="w-4 h-4" />
              Try Again
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
