import { useEffect } from 'react';
import { useStore } from './store/useStore';
import ParticleBackground from './components/ParticleBackground';
import Header from './components/Header';
import TypingArea from './components/TypingArea';
import Results from './components/Results';
import StatsChart from './components/StatsChart';
import ThemeSwitcher from './components/ThemeSwitcher';

const themeClass: Record<string, string> = {
  cyberpunk: 'bg-[#0a0a0a]',
  matrix: 'bg-[#050a05]',
  cosmic: 'bg-[#0a0515]',
};

export default function App() {
  const theme = useStore((s) => s.theme);
  const fetchQuote = useStore((s) => s.fetchQuote);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  return (
    <div className={`min-h-screen ${themeClass[theme] || themeClass.cyberpunk} text-white overflow-hidden transition-colors duration-500`}>
      <ParticleBackground />
      <Header />

      <main className="relative z-10 flex flex-col items-center justify-center py-8 md:py-16">
        <TypingArea />

        {/* Stats history section */}
        <div className="w-full max-w-3xl px-4 mt-8">
          <StatsChart />
        </div>

        {/* Footer: theme switcher */}
        <div className="mt-8 flex items-center justify-center">
          <ThemeSwitcher />
        </div>
      </main>

      <Results />
    </div>
  );
}
