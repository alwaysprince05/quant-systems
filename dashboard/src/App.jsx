import React, { useState } from 'react';
import { 
  TrendingUp, 
  Activity, 
  Shield, 
  BarChart3, 
  Layers, 
  Settings, 
  Search,
  Zap,
  Menu,
  Bell,
  User
} from 'lucide-react';
import AnalyticsView from './components/views/AnalyticsView';
import MarketFlowView from './components/views/MarketFlowView';
import RiskMetricsView from './components/views/RiskMetricsView';
import SettingsView from './components/views/SettingsView';

const App = () => {
  const [activeTab, setActiveTab] = useState('Analytics');

  const navigationItems = [
    { id: 'Analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'Market Flow', icon: Activity, label: 'Market Flow' },
    { id: 'Risk Metrics', icon: Shield, label: 'Risk Metrics' },
    { id: 'Portfolios', icon: Layers, label: 'Portfolios' },
    { id: 'Configuration', icon: Settings, label: 'Configuration' }
  ];

  const renderActiveView = () => {
    switch (activeTab) {
      case 'Analytics':
        return <AnalyticsView />;
      case 'Market Flow':
        return <MarketFlowView />;
      case 'Risk Metrics':
        return <RiskMetricsView />;
      case 'Configuration':
        return <SettingsView />;
      default:
        return <AnalyticsView />;
    }
  };

  return (
    <div className="dashboard-container">
      <aside>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ 
            background: 'var(--accent-primary)', 
            width: '32px', 
            height: '32px', 
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <TrendingUp size={20} color="#000" />
          </div>
          <h2 style={{ fontSize: '1.25rem' }}>Quant<span className="accent-text">Systems</span></h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
          {navigationItems.map((item) => (
            <div 
              key={item.id} 
              onClick={() => setActiveTab(item.id)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                background: activeTab === item.id ? 'rgba(0, 242, 255, 0.08)' : 'transparent',
                color: activeTab === item.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                border: activeTab === item.id ? '1px solid rgba(0, 242, 255, 0.1)' : '1px solid transparent'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <item.icon size={18} />
                <span style={{ fontSize: '0.9rem', fontWeight: activeTab === item.id ? 600 : 500 }}>{item.label}</span>
              </div>
              {activeTab === item.id && <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-primary)', boxShadow: 'var(--neon-glow)' }} />}
            </div>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Zap size={14} color="var(--accent-primary)" />
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>System Health</span>
          </div>
          <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ width: '92%', height: '100%', background: 'var(--accent-primary)' }} />
          </div>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Uptime: 99.98% | Latency: 4ms
          </p>
        </div>
      </aside>

      <main>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{activeTab} <span className="accent-text">Module</span></h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Prince Maurya / Production Environment</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} size={16} />
              <input 
                type="text" 
                placeholder="Search metrics..." 
                style={{ 
                  background: 'var(--panel-bg)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: '10px', 
                  padding: '0.6rem 1rem 0.6rem 2.5rem',
                  color: '#fff',
                  fontSize: '0.9rem',
                  width: '240px'
                }} 
              />
            </div>
            <div className="glass-panel" style={{ padding: '0.6rem', borderRadius: '10px', display: 'flex', gap: '0.75rem' }}>
              <Bell size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
              <div style={{ width: '1px', background: 'var(--border-color)' }} />
              <User size={20} color="var(--accent-primary)" style={{ cursor: 'pointer' }} />
            </div>
          </div>
        </header>

        {renderActiveView()}
      </main>
    </div>
  );
};

export default App;
