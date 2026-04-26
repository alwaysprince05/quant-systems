import React, { useState } from 'react';
import { Save, RefreshCw } from 'lucide-react';

const SettingsView = () => {
  const [decayRate, setDecayRate] = useState(0.08);
  const [noiseLevel, setNoiseLevel] = useState(0.25);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}>
      <div className="glass-panel">
        <h3 style={{ marginBottom: '2rem' }}>Simulation Parameters</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Alpha Decay Rate (λ)</label>
              <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>{decayRate}</span>
            </div>
            <input 
              type="range" 
              min="0.01" 
              max="0.2" 
              step="0.01" 
              value={decayRate} 
              onChange={(e) => setDecayRate(e.target.value)}
              style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Market Noise Level</label>
              <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>{noiseLevel}</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05" 
              value={noiseLevel} 
              onChange={(e) => setNoiseLevel(e.target.value)}
              style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button className="glass-panel" style={{ 
              flex: 1, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.5rem',
              padding: '0.75rem',
              cursor: 'pointer',
              background: 'rgba(0, 242, 255, 0.1)',
              border: '1px solid var(--accent-primary)'
            }}>
              <Save size={18} color="var(--accent-primary)" />
              <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Save Config</span>
            </button>
            <button className="glass-panel" style={{ 
              flex: 1, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.5rem',
              padding: '0.75rem',
              cursor: 'pointer'
            }}>
              <RefreshCw size={18} />
              <span>Reset Defaults</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
