import React from 'react';
import RiskSurface3D from '../RiskSurface3D';

const RiskMetricsView = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <RiskSurface3D />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="glass-panel">
          <h3>Value at Risk (VaR)</h3>
          <div style={{ marginTop: '1rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span color="var(--text-secondary)">95% Confidence</span>
              <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>$24,420</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span color="var(--text-secondary)">99% Confidence</span>
              <span style={{ fontWeight: 600, color: '#7000ff' }}>$48,120</span>
            </div>
          </div>
        </div>
        <div className="glass-panel">
          <h3>Beta Exposure</h3>
          <div style={{ marginTop: '1rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span color="var(--text-secondary)">Market Beta (SPY)</span>
              <span style={{ fontWeight: 600 }}>1.12</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span color="var(--text-secondary)">Sector Beta (XLK)</span>
              <span style={{ fontWeight: 600 }}>0.84</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskMetricsView;
