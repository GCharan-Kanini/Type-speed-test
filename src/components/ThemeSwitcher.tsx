import { useStore } from '../store/useStore';
import { Palette, Volume2, VolumeX } from 'lucide-react';
import type { Theme } from '../types';

const themes: { id: Theme; label: string; colors: string }[] = [
  { id: 'cyberpunk', label: 'Cyberpunk', colors: 'from-cyan-400 to-fuchsia-500' },
  { id: 'matrix', label: 'Matrix', colors: 'from-green-400 to-emerald-600' },
  { id: 'cosmic', label: 'Cosmic', colors: 'from-violet-400 to-indigo-600' },
];

export default function ThemeSwitcher() {
  const theme = useStore((s) => s.theme);
  const setTheme = useStore((s) => s.setTheme);
  const soundEnabled = useStore((s) => s.soundEnabled);
  const setSoundEnabled = useStore((s) => s.setSoundEnabled);

  return (
    <div className="flex items-center gap-3">
      <Palette className="w-4 h-4 text-gray-500" />
      <div className="flex gap-2">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            title={t.label}
            className={`w-6 h-6 rounded-full bg-gradient-to-br ${t.colors} transition-all ${
              theme === t.id
                ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-110'
                : 'opacity-50 hover:opacity-80'
            }`}
            aria-label={`Switch to ${t.label} theme`}
          />
        ))}
      </div>
      <button
        onClick={() => setSoundEnabled(!soundEnabled)}
        className="ml-2 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
        aria-label={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
      >
        {soundEnabled ? (
          <Volume2 className="w-4 h-4 text-neon-cyan" />
        ) : (
          <VolumeX className="w-4 h-4 text-gray-500" />
        )}
      </button>
    </div>
  );
}
