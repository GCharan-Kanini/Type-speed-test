export type Theme = 'cyberpunk' | 'matrix' | 'cosmic';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type TestStatus = 'idle' | 'running' | 'paused' | 'finished';

export interface SessionResult {
  id: string;
  wpm: number;
  accuracy: number;
  date: string;
  difficulty: Difficulty;
  timeLimit: number;
  quoteLength: number;
}

export interface AppState {
  // Test state
  quote: string;
  typedText: string;
  testStatus: TestStatus;
  timeLeft: number;
  timeLimit: number;
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  wpmHistory: number[];

  // Settings
  theme: Theme;
  difficulty: Difficulty;
  soundEnabled: boolean;

  // Stats
  sessions: SessionResult[];
  personalBest: number;

  // Loading
  isLoading: boolean;
  error: string | null;
}

export interface AppActions {
  setQuote: (quote: string) => void;
  setTypedText: (text: string) => void;
  setTestStatus: (status: TestStatus) => void;
  setTimeLeft: (time: number) => void;
  setTimeLimit: (time: number) => void;
  setWpm: (wpm: number) => void;
  setAccuracy: (accuracy: number) => void;
  setCorrectChars: (count: number) => void;
  setIncorrectChars: (count: number) => void;
  addWpmSnapshot: (wpm: number) => void;
  setTheme: (theme: Theme) => void;
  setDifficulty: (difficulty: Difficulty) => void;
  setSoundEnabled: (enabled: boolean) => void;
  addSession: (session: SessionResult) => void;
  setPersonalBest: (wpm: number) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  resetTest: () => void;
  fetchQuote: () => Promise<void>;
}
