import React from 'react';
import { CloudRain, Sun, Wind, Cloud, Droplets } from 'lucide-react';

export default function Weather() {
  return (
    <div className="left-sidebar" style={{ flexDirection: 'row', width: '100%', flex: 1 }}>
      <div className="glass-panel" style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
        <div className="flex-between" style={{ marginBottom: '30px' }}>
          <h2>Current Weather</h2>
          <div className="icon-box"><Sun size={24} color="#FBD38D" /></div>
        </div>
        
        <div className="flex-center" style={{ flexDirection: 'column', flex: 1 }}>
          <h1 className="stat-value text-gradient" style={{ fontSize: '5rem', margin: 0 }}>72°</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>Partly Cloudy</p>
          <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
            <span className="text-sm">H: 78°</span>
            <span className="text-sm">L: 64°</span>
          </div>
        </div>
      </div>

      <div style={{ flex: '2', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="glass-panel">
          <h3 style={{ marginBottom: '20px' }}>Hourly Forecast</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
            {['12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'].map((time, i) => (
              <div key={i} className="flex-center" style={{ flexDirection: 'column', gap: '10px' }}>
                <span className="text-sm">{time}</span>
                {i % 2 === 0 ? <Sun size={24} color="#FBD38D" /> : <CloudRain size={24} color="#93C5FD" />}
                <span className="text-sm">{72 - i}°</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ flex: 1 }}>
          <h3 style={{ marginBottom: '20px' }}>Conditions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="list-item">
              <div className="icon-box"><Wind size={20} color="#8B5CF6"/></div>
              <div>
                <div className="text-sm">Wind</div>
                <div className="text-xs">12 mph NE</div>
              </div>
            </div>
            <div className="list-item">
              <div className="icon-box"><Droplets size={20} color="#3B82F6"/></div>
              <div>
                <div className="text-sm">Humidity</div>
                <div className="text-xs">45%</div>
              </div>
            </div>
            <div className="list-item">
              <div className="icon-box"><Cloud size={20} color="#D8B4E2"/></div>
              <div>
                <div className="text-sm">Cloud Cover</div>
                <div className="text-xs">30%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
