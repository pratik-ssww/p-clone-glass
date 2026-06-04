import React from 'react';
import { Activity, CloudRain, Compass, Map, PieChart, Layers } from 'lucide-react';

export default function Dashboard() {
  return (
    <>
      {/* Left Sidebar */}
      <div className="left-sidebar">
        <div className="glass-panel" style={{ flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="flex-between">
              <div className="icon-box"><CloudRain size={20} color="#F472B6" /></div>
              <span className="text-xs">Weather Update</span>
            </div>
            <h2 className="stat-value text-gradient" style={{ marginTop: '20px' }}>172°<span style={{ fontSize: '1rem' }}>F</span></h2>
            <p className="text-sm">High altitude conditions. Clear skies expected throughout the day.</p>
            
            <div className="progress-container">
              <div className="flex-between text-xs" style={{ marginBottom: '5px' }}>
                <span>Visibility</span>
                <span>85%</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button className="glass-button" style={{ flex: 1 }}>Forecast</button>
            <button className="glass-button" style={{ flex: 1 }}>History</button>
          </div>
        </div>

        <div className="glass-panel" style={{ flex: '0.8' }}>
          <h3 style={{ marginBottom: '15px' }}>Quick Stats</h3>
          <div className="list-item">
            <div className="icon-box" style={{ width: '30px', height: '30px' }}><Activity size={16} color="#8B5CF6"/></div>
            <div style={{ flex: 1 }}>
              <div className="text-sm">Elevation Gain</div>
              <div className="text-xs">2,450m</div>
            </div>
          </div>
          <div className="list-item">
            <div className="icon-box" style={{ width: '30px', height: '30px' }}><Compass size={16} color="#3B82F6"/></div>
            <div style={{ flex: 1 }}>
              <div className="text-sm">Heading</div>
              <div className="text-xs">NW 340°</div>
            </div>
          </div>
          <div className="list-item">
            <div className="icon-box" style={{ width: '30px', height: '30px' }}><Map size={16} color="#F472B6"/></div>
            <div style={{ flex: 1 }}>
              <div className="text-sm">Route Progress</div>
              <div className="text-xs">65%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="right-content">
        {/* Top Left Panel in Right Section */}
        <div className="glass-panel stat-card">
          <div className="flex-between">
            <span className="text-sm">Completion</span>
            <PieChart size={18} opacity={0.8} />
          </div>
          <div className="circle-chart" style={{ margin: '20px auto' }}>
            <span className="circle-chart-value">65%</span>
          </div>
          <p className="text-xs text-center">On track to reach summit by 14:00.</p>
        </div>

        {/* Top Right Panel in Right Section */}
        <div className="glass-panel stat-card" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.4), rgba(59, 130, 246, 0.1))' }}>
          <div className="flex-between">
            <span className="text-sm">Oxygen Level</span>
            <Layers size={18} opacity={0.8} />
          </div>
          <h2 className="stat-value">92<span style={{ fontSize: '1.2rem' }}>%</span></h2>
          <p className="text-xs">Optimal range. Monitor closely above 4000m.</p>
          
          <div className="progress-container">
            <div className="progress-bar-bg" style={{ height: '4px' }}>
              <div className="progress-bar-fill" style={{ width: '92%', background: '#27C93F' }}></div>
            </div>
          </div>
        </div>

        {/* Bottom Wide Panel in Right Section */}
        <div className="glass-panel" style={{ gridColumn: '1 / span 2', display: 'flex', flexDirection: 'column' }}>
          <div className="flex-between" style={{ marginBottom: '20px' }}>
            <h3>Performance Metrics</h3>
            <div className="flex-center" style={{ gap: '10px' }}>
              <span className="text-xs" style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '10px' }}>Daily</span>
              <span className="text-xs" style={{ opacity: 0.6 }}>Weekly</span>
            </div>
          </div>
          
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '15px', padding: '10px 0' }}>
            {/* Dummy Bar Chart */}
            {[40, 70, 45, 90, 60, 85, 50, 75, 100, 65, 80, 50, 95, 60].map((val, i) => (
              <div key={i} style={{ 
                flex: 1, 
                background: i % 2 === 0 ? 'linear-gradient(to top, #8B5CF6, #D8B4E2)' : 'linear-gradient(to top, #3B82F6, #A88BEB)', 
                height: `${val}%`, 
                borderRadius: '4px 4px 0 0',
                opacity: 0.8
              }}></div>
            ))}
          </div>
          
          <div className="flex-between text-xs" style={{ marginTop: '15px', opacity: 0.7 }}>
            <span>08:00</span>
            <span>10:00</span>
            <span>12:00</span>
            <span>14:00</span>
            <span>16:00</span>
            <span>18:00</span>
          </div>
        </div>
      </div>
    </>
  );
}
