import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const generateDecayData = () => {
  const data = [];
  for (let t = 1; t <= 50; t++) {
    data.push({
      time: t,
      high: Math.exp(-0.02 * (t - 1)),
      mid: 0.7 * Math.exp(-0.05 * (t - 1)),
      low: 0.4 * Math.exp(-0.1 * (t - 1)),
    });
  }
  return data;
};

const SignalDecayAnalyzer = () => {
  const data = useMemo(generateDecayData, []);

  return (
    <div className="glass-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3>Signal Decay Analyzer</h3>
        <span className="status-badge" style={{ background: 'rgba(112, 0, 255, 0.1)', color: '#7000ff', borderColor: 'rgba(112, 0, 255, 0.2)' }}>Predictive</span>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
            <defs>
              <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7000ff" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#7000ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="#8b949e" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
              label={{ value: 'Time Horizon (T)', position: 'insideBottom', offset: -10, fill: '#8b949e', fontSize: 10 }}
            />
            <YAxis 
              stroke="#8b949e" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
              label={{ value: 'Signal Strength', angle: -90, position: 'insideLeft', fill: '#8b949e', fontSize: 10 }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(13, 17, 23, 0.9)', 
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                fontSize: '12px'
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="high" 
              stroke="#00f2ff" 
              fillOpacity={1} 
              fill="url(#colorHigh)" 
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="mid" 
              stroke="#7000ff" 
              fillOpacity={1} 
              fill="url(#colorMid)" 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '1rem' }}>
        Exponential signal decay across multiple strategy horizons. Alpha half-life: 12.4 periods.
      </p>
    </div>
  );
};

export default SignalDecayAnalyzer;
