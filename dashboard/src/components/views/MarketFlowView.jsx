import React from 'react';
import { Terminal, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const trades = [
  { id: 'T102', asset: 'AAPL', size: '500', price: '182.42', side: 'Buy', impact: '-0.02%', time: '18:22:04' },
  { id: 'T101', asset: 'TSLA', size: '1200', price: '164.10', side: 'Sell', impact: '-0.14%', time: '18:21:58' },
  { id: 'T100', asset: 'NVDA', size: '300', price: '894.22', side: 'Buy', impact: '-0.01%', time: '18:21:42' },
  { id: 'T099', asset: 'MSFT', size: '2000', price: '421.15', side: 'Sell', impact: '-0.22%', time: '18:21:30' },
  { id: 'T098', asset: 'BTC', size: '0.4', price: '64,240', side: 'Buy', impact: '-0.05%', time: '18:21:12' },
];

const MarketFlowView = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Terminal size={20} color="var(--accent-primary)" />
            <h3>Execution Tape</h3>
          </div>
          <span className="status-badge">Processing</span>
        </div>
        
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
              {['Trade ID', 'Asset', 'Side', 'Size', 'Price', 'Impact', 'Time'].map(h => (
                <th key={h} style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {trades.map((trade, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                <td style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{trade.id}</td>
                <td style={{ padding: '1rem', fontWeight: 600 }}>{trade.asset}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.25rem',
                    color: trade.side === 'Buy' ? '#00f2ff' : '#ff4b4b' 
                  }}>
                    {trade.side === 'Buy' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {trade.side}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>{trade.size}</td>
                <td style={{ padding: '1rem' }}>${trade.price}</td>
                <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{trade.impact}</td>
                <td style={{ padding: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{trade.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarketFlowView;
