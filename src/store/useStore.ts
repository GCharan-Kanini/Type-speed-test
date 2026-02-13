import { create } from 'zustand';
import type { AppState, AppActions, SessionResult, Difficulty } from '../types';
import { getRandomFallbackQuote } from '../data/fallbackQuotes';

const getMaxLength = (difficulty: Difficulty): number => {
  switch (difficulty) {
    case 'easy': return 300;
    case 'medium': return 500;
    case 'hard': return 800;
  }
};

const loadSessions = (): SessionResult[] => {
  try {
    const data = localStorage.getItem('typing-nebula-sessions');
    return data ? JSON.parse(data) : [];
  } catch { return []; }
};

const loadPersonalBest = (): number => {
  try {
    const data = localStorage.getItem('typing-nebula-pb');
    return data ? Number(data) : 0;
  } catch { return 0; }
};

const loadTheme = () => {
  try {
    return (localStorage.getItem('typing-nebula-theme') as AppState['theme']) || 'cyberpunk';
  } catch { return 'cyberpunk' as const; }
};

const loadSound = () => {
  try {
    return localStorage.getItem('typing-nebula-sound') !== 'false';
  } catch { return true; }
};

export const useStore = create<AppState & AppActions>((set, get) => ({
  // Test state
  quote: '',
  typedText: '',
  testStatus: 'idle',
  timeLeft: 60,
  timeLimit: 60,
  wpm: 0,
  accuracy: 100,
  correctChars: 0,
  incorrectChars: 0,
  wpmHistory: [],

  // Settings
  theme: loadTheme(),
  difficulty: 'medium',
  soundEnabled: loadSound(),

  // Stats
  sessions: loadSessions(),
  personalBest: loadPersonalBest(),

  // Loading
  isLoading: false,
  error: null,

  // Actions
  setQuote: (quote) => set({ quote }),
  setTypedText: (text) => set({ typedText: text }),
  setTestStatus: (status) => set({ testStatus: status }),
  setTimeLeft: (time) => set({ timeLeft: time }),
  setTimeLimit: (time) => set({ timeLimit: time, timeLeft: time }),
  setWpm: (wpm) => set({ wpm }),
  setAccuracy: (accuracy) => set({ accuracy }),
  setCorrectChars: (count) => set({ correctChars: count }),
  setIncorrectChars: (count) => set({ incorrectChars: count }),
  addWpmSnapshot: (wpm) => set((s) => ({ wpmHistory: [...s.wpmHistory, wpm] })),
  setTheme: (theme) => {
    localStorage.setItem('typing-nebula-theme', theme);
    set({ theme });
  },
  setDifficulty: (difficulty) => set({ difficulty }),
  setSoundEnabled: (enabled) => {
    localStorage.setItem('typing-nebula-sound', String(enabled));
    set({ soundEnabled: enabled });
  },
  addSession: (session) => {
    const sessions = [...get().sessions, session].slice(-50);
    localStorage.setItem('typing-nebula-sessions', JSON.stringify(sessions));
    set({ sessions });
  },
  setPersonalBest: (wpm) => {
    localStorage.setItem('typing-nebula-pb', String(wpm));
    set({ personalBest: wpm });
  },
  setIsLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  resetTest: () => {
    set({
      typedText: '',
      testStatus: 'idle',
      timeLeft: get().timeLimit,
      wpm: 0,
      accuracy: 100,
      correctChars: 0,
      incorrectChars: 0,
      wpmHistory: [],
      error: null,
    });
    get().fetchQuote();
  },

  fetchQuote: async () => {
    set({ isLoading: true, error: null });
    const maxLen = getMaxLength(get().difficulty);
    const minLen = Math.round(maxLen * 0.5);
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(
        `https://api.quotable.io/random?minLength=${minLen}&maxLength=${maxLen}`,
        { signal: controller.signal }
      );
      clearTimeout(timeout);
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      set({ quote: data.content, isLoading: false });
    } catch {
      // Fallback to local quotes
      set({ quote: getRandomFallbackQuote(), isLoading: false });
    }
  },
}));
