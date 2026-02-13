import { useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { useTypingTest } from '../hooks/useTypingTest';
import { useTimer } from '../hooks/useTimer';
import { useAudio } from '../hooks/useAudio';
import { Play, Pause, RotateCcw, Loader2 } from 'lucide-react';
import ProgressBar from './ProgressBar';

export default function TypingArea() {
  const {
    quote,
    typedText,
    testStatus,
    isLoading,
    setTestStatus,
    resetTest,
    difficulty,
    setDifficulty,
  } = useStore();

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const prevLengthRef = useRef(0);
  const { handleInput } = useTypingTest();
  useTimer();
  const { playKeySound, playErrorSound, playCompleteSound } = useAudio();

  // Focus textarea
  useEffect(() => {
    if (testStatus === 'running' && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [testStatus]);

  // Play sounds on typing
  useEffect(() => {
    if (typedText.length > prevLengthRef.current && testStatus === 'running') {
      const lastIndex = typedText.length - 1;
      if (lastIndex < quote.length && typedText[lastIndex] === quote[lastIndex]) {
        playKeySound();
      } else {
        playErrorSound();
      }
    }
    prevLengthRef.current = typedText.length;
  }, [typedText, quote, testStatus, playKeySound, playErrorSound]);

  // Play complete sound
  useEffect(() => {
    if (testStatus === 'finished') {
      playCompleteSound();
    }
  }, [testStatus, playCompleteSound]);

  // Render highlighted quote
  const renderedQuote = useMemo(() => {
    if (!quote) return null;
    return quote.split('').map((char, i) => {
      let className = 'text-gray-500'; // not yet typed
      if (i < typedText.length) {
        if (typedText[i] === char) {
          className = 'text-neon-green drop-shadow-[0_0_4px_#39ff14]';
        } else {
          className = 'text-neon-red bg-red-500/20 drop-shadow-[0_0_4px_#ff3131] animate-pulse';
        }
      } else if (i === typedText.length) {
        className = 'text-gray-400 border-l-2 border-neon-cyan animate-pulse';
      }
      return (
        <span key={i} className={`${className} transition-colors duration-75`}>
          {char}
        </span>
      );
    });
  }, [quote, typedText]);

  const handlePauseResume = () => {
    if (testStatus === 'running') {
      setTestStatus('paused');
    } else if (testStatus === 'paused') {
      setTestStatus('running');
      textareaRef.current?.focus();
    }
  };

  const handleStart = () => {
    if (testStatus === 'idle' && !isLoading && quote) {
      setTestStatus('running');
      textareaRef.current?.focus();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative z-10 max-w-3xl mx-auto px-4"
    >
      {/* Settings row */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
        {/* Difficulty */}
        <div className="flex rounded-lg overflow-hidden border border-white/10 backdrop-blur-sm">
          {(['easy', 'medium', 'hard'] as const).map((d) => (
            <button
              key={d}
              onClick={() => { setDifficulty(d); resetTest(); }}
              disabled={testStatus === 'running'}
              className={`px-3 py-1.5 text-xs font-rajdhani font-semibold uppercase transition-all ${
                difficulty === d
                  ? 'bg-neon-cyan/20 text-neon-cyan'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
              } ${testStatus === 'running' ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Main typing card */}
      <div className="relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-6 md:p-8 shadow-[0_0_40px_rgba(0,240,255,0.05)]">
        {/* Quote display */}
        <div className="mb-6 min-h-[100px] font-mono text-lg md:text-xl leading-relaxed tracking-wider select-none" style={{ letterSpacing: '0.1em' }}>
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center py-8"
              >
                <Loader2 className="w-8 h-8 text-neon-cyan animate-spin" />
                <span className="ml-3 text-gray-400 font-rajdhani">Fetching quote...</span>
              </motion.div>
            ) : (
              <motion.div
                key="quote"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {renderedQuote}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Hidden textarea for input */}
        <textarea
          ref={textareaRef}
          value={typedText}
          onChange={handleInput}
          disabled={testStatus === 'finished' || isLoading}
          className={`absolute inset-0 w-full h-full opacity-0 cursor-default resize-none ${testStatus === 'running' || testStatus === 'paused' ? 'pointer-events-auto' : 'pointer-events-none'}`}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Type the displayed quote here"
        />

        {/* Progress */}
        <ProgressBar />

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-6">
          {testStatus === 'idle' && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStart}
              disabled={isLoading || !quote}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-rajdhani font-bold text-sm uppercase
                bg-gradient-to-r from-neon-cyan to-neon-magenta text-black
                shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]
                transition-shadow disabled:opacity-50"
            >
              <Play className="w-4 h-4" />
              Start Test
            </motion.button>
          )}

          {(testStatus === 'running' || testStatus === 'paused') && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePauseResume}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-rajdhani font-bold text-sm uppercase
                border border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10 transition-colors"
            >
              {testStatus === 'running' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {testStatus === 'running' ? 'Pause' : 'Resume'}
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetTest}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-rajdhani font-bold text-sm uppercase
              border border-white/20 text-gray-300 hover:bg-white/5 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </motion.button>
        </div>


      </div>
    </motion.div>
  );
}
