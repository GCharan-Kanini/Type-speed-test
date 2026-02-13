import { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function StatsChart() {
  const sessions = useStore((s) => s.sessions);

  const chartData = useMemo(() => {
    const last10 = sessions.slice(-10);
    return last10.map((s, i) => ({
      session: i + 1,
      wpm: s.wpm,
      accuracy: s.accuracy,
    }));
  }, [sessions]);

  if (sessions.length === 0) return null;

  const avgWpm = Math.round(sessions.slice(-10).reduce((a, s) => a + s.wpm, 0) / Math.min(sessions.length, 10));
  const avgAcc = Math.round(sessions.slice(-10).reduce((a, s) => a + s.accuracy, 0) / Math.min(sessions.length, 10));

  return (
    <div className="mt-4 p-4 rounded-xl bg-black/30 border border-white/10 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-orbitron text-sm text-gray-400">Performance History</h3>
        <div className="flex gap-4 font-rajdhani text-xs text-gray-400">
          <span>Avg WPM: <span className="text-neon-cyan font-bold">{avgWpm}</span></span>
          <span>Avg Acc: <span className="text-neon-green font-bold">{avgAcc}%</span></span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={150}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="session" tick={{ fill: '#666', fontSize: 10 }} tickLine={false} />
          <YAxis tick={{ fill: '#666', fontSize: 10 }} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0,0,0,0.8)',
              border: '1px solid rgba(0,240,255,0.3)',
              borderRadius: '8px',
              fontFamily: 'Rajdhani',
              fontSize: '12px',
            }}
          />
          <Line type="monotone" dataKey="wpm" stroke="#00f0ff" strokeWidth={2} dot={{ fill: '#00f0ff', r: 3 }} />
          <Line type="monotone" dataKey="accuracy" stroke="#39ff14" strokeWidth={2} dot={{ fill: '#39ff14', r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
