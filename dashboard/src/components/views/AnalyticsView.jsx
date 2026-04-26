import React from 'react';
import { Shield, Activity, TrendingUp } from 'lucide-react';
import MarketImpactChart from '../MarketImpactChart';
import SignalDecayAnalyzer from '../SignalDecayAnalyzer';
import RiskSurface3D from '../RiskSurface3D';

const StatCard = ({ title, value, change, icon: Icon, color }) => (
  <div className="glass-panel" style={{ padding: '1.25rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>{title}</p>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{value}</h2>
        <p style={{ color: change.startsWith('+') ? '#00f2ff' : '#ff4b4b', fontSize: '0.75rem', fontWeight: 600 }}>
          {change} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>from last session</span>
        </p>
      </div>
      <div style={{ 
        background: `rgba(${color}, 0.1)`, 
        padding: '0.75rem', 
        borderRadius: '12px',
        border: `1px solid rgba(${color}, 0.2)`
      }}>
        <Icon size={20} color={`rgb(${color})`} />
      </div>
    </div>
  </div>
);

const AnalyticsView = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <section className="metric-grid">
        <StatCard title="Total Exposure" value="$4.2M" change="+12.4%" icon={Shield} color="0, 242, 255" />
        <StatCard title="Portfolio Volatility" value="1.84%" change="-2.1%" icon={Activity} color="112, 0, 255" />
        <StatCard title="Alpha Generation" value="0.42" change="+4.2%" icon={TrendingUp} color="0, 242, 255" />
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <MarketImpactChart />
        <SignalDecayAnalyzer />
        <RiskSurface3D />
      </section>
    </div>
  );
};

export default AnalyticsView;
