import React from 'react';
import { TrendingUp, BarChart2, Activity } from 'lucide-react';

export default function Performance() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div className="glass-panel stat-card">
          <div className="flex-between">
            <span className="text-sm">Total Distance</span>
            <Activity size={18} opacity={0.8} />
          </div>
          <h2 className="stat-value">24.5<span style={{ fontSize: '1.2rem' }}>km</span></h2>
          <p className="text-xs">+2.4km from yesterday</p>
        </div>
        <div className="glass-panel stat-card">
          <div className="flex-between">
            <span className="text-sm">Avg Pace</span>
            <TrendingUp size={18} opacity={0.8} />
          </div>
          <h2 className="stat-value">12:40<span style={{ fontSize: '1.2rem' }}>/km</span></h2>
          <p className="text-xs">Consistent with target</p>
        </div>
        <div className="glass-panel stat-card">
          <div className="flex-between">
            <span className="text-sm">Calories Burned</span>
            <BarChart2 size={18} opacity={0.8} />
          </div>
          <h2 className="stat-value text-gradient">3,240</h2>
          <p className="text-xs">Peak exertion zone</p>
        </div>
      </div>

      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div className="flex-between" style={{ marginBottom: '20px' }}>
          <h3>Weekly Performance Overview</h3>
          <button className="glass-button text-xs">Export Data</button>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '20px', padding: '20px 0' }}>
          {/* Larger Bar Chart for Performance Page */}
          {[40, 55, 30, 80, 65, 90, 75].map((val, i) => (
            <div key={i} style={{ 
              flex: 1, 
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              height: '100%'
            }}>
              <div style={{ 
                width: '100%', 
                background: i === 5 ? 'linear-gradient(to top, #F472B6, #D8B4E2)' : 'linear-gradient(to top, #3B82F6, #8B5CF6)', 
                height: `${val}%`, 
                borderRadius: '8px 8px 0 0',
                opacity: 0.9,
                transition: 'height 0.3s ease'
              }}></div>
              <span className="text-sm" style={{ marginTop: '10px' }}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
