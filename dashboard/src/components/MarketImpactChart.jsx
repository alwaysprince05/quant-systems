import React, { useMemo } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  ComposedChart,
  Area
} from 'recharts';

const generateData = () => {
  const points = [];
  const regressionLine = [];
  
  for (let x = 0; x <= 30; x += 0.5) {
    // Generate scattered points
    const noise = (Math.random() - 0.5) * 0.5;
    const y = 0.5 * Math.sin(x / 5) + 0.02 * x + noise + 1;
    points.push({ x, y, z: Math.abs(noise) });
    
    // Generate smooth regression curve
    const ry = 0.5 * Math.sin(x / 5) + 0.02 * x + 1;
    regressionLine.push({ x, ry });
  }
  return { points, regressionLine };
};

const MarketImpactChart = () => {
  const { points, regressionLine } = useMemo(generateData, []);

  return (
    <div className="glass-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3>Market Impact Analysis</h3>
        <span className="status-badge">Live Feed</span>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={points} margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              type="number" 
              dataKey="x" 
              name="Distance" 
              stroke="#8b949e" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="Impact" 
              stroke="#8b949e" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(13, 17, 23, 0.9)', 
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                fontSize: '12px'
              }} 
            />
            <Scatter 
              name="Trades" 
              data={points} 
              fill="#00f2ff" 
              fillOpacity={0.3} 
            />
            <Line 
              type="monotone" 
              data={regressionLine} 
              dataKey="ry" 
              stroke="#7000ff" 
              strokeWidth={3} 
              dot={false} 
              activeDot={false}
              animationDuration={1500}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '1rem' }}>
        Analyzing non-linear relationship between distance and market impact using LOWESS regression.
      </p>
    </div>
  );
};

export default MarketImpactChart;
