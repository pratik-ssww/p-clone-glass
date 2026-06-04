import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { Search, Bell, Activity, CloudRain, Settings as SettingsIcon, LayoutDashboard, Menu } from 'lucide-react';
import './index.css';

import Dashboard from './pages/Dashboard';
import Weather from './pages/Weather';
import Performance from './pages/Performance';
import Settings from './pages/Settings';

// Inner component to access useLocation
function AppContent() {
  const location = useLocation();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app-container">
      {/* Background Image Layer */}
      <img src="/mountain_bg.png" alt="Mountain Background" className="window-bg" style={{ opacity: 0.8 }} />
      
      {/* Sidebar Navigation */}
      <div className="sidebar">
        <div style={{ padding: '0 24px 30px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '20px' }}>
          <h2 className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Menu size={24} color="white" /> GLASSPRO
          </h2>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <NavLink to="/" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} end>
            <LayoutDashboard size={20} /> Dashboard
          </NavLink>
          <NavLink to="/weather" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            <CloudRain size={20} /> Weather
          </NavLink>
          <NavLink to="/performance" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            <Activity size={20} /> Performance
          </NavLink>
          <NavLink to="/settings" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            <SettingsIcon size={20} /> Settings
          </NavLink>
        </nav>

        <div style={{ marginTop: 'auto', padding: '24px' }}>
          <div className="glass-panel" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px', animation: 'none' }}>
            <img src="https://i.pravatar.cc/100?img=33" alt="User" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
            <div>
              <div className="text-sm" style={{ fontWeight: 'bold' }}>Alex Explorer</div>
              <div className="text-xs">Pro Member</div>
            </div>
          </div>
        </div>
      </div>

      {/* Page Wrapper */}
      <div className="page-wrapper">
        {/* Top Bar */}
        <div className="top-bar">
          <div className="flex-center" style={{ gap: '15px' }}>
            <span className="text-sm font-semibold" style={{ letterSpacing: '1px' }}>
              {location.pathname === '/' ? 'OVERVIEW' : location.pathname.substring(1).toUpperCase()}
            </span>
          </div>
          
          <div className="flex-center" style={{ gap: '20px' }}>
            {/* Real-time Clock */}
            <div className="text-sm" style={{ fontWeight: 500, opacity: 0.8, letterSpacing: '1px' }}>
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '10px', border: '1px solid rgba(255,255,255,0.2)' }}>
              <Search size={16} opacity={0.7} />
              <input type="text" placeholder="Search..." style={{ background: 'transparent', border: 'none', color: 'white', outline: 'none', width: '150px' }} />
            </div>
            <div className="icon-box pulse" style={{ width: '36px', height: '36px', borderRadius: '50%' }}>
              <Bell size={18} />
            </div>
          </div>
        </div>

        {/* Main Content Area with page transitions */}
        <div className="main-content" key={location.pathname}>
          <div className="page-transition-enter" style={{ width: '100%', display: 'flex', flex: 1, gap: '30px' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/performance" element={<Performance />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
