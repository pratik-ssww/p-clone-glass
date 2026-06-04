import React from 'react';
import { User, Bell, Shield, Smartphone } from 'lucide-react';

export default function Settings() {
  return (
    <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ marginBottom: '30px' }}>Settings</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '40px', flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button className="glass-button" style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.2)' }}>
            <User size={18} /> Account Profile
          </button>
          <button className="glass-button" style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '10px', background: 'transparent', border: 'none' }}>
            <Bell size={18} /> Notifications
          </button>
          <button className="glass-button" style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '10px', background: 'transparent', border: 'none' }}>
            <Shield size={18} /> Privacy & Security
          </button>
          <button className="glass-button" style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '10px', background: 'transparent', border: 'none' }}>
            <Smartphone size={18} /> Device Sync
          </button>
        </div>

        <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
          <h3 style={{ marginBottom: '20px' }}>Account Information</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label className="text-sm" style={{ display: 'block', marginBottom: '8px' }}>Full Name</label>
              <input type="text" defaultValue="Alex Explorer" style={{ 
                width: '100%', 
                padding: '12px', 
                background: 'rgba(255,255,255,0.1)', 
                border: '1px solid rgba(255,255,255,0.2)', 
                borderRadius: '8px',
                color: 'white',
                outline: 'none'
              }} />
            </div>
            <div>
              <label className="text-sm" style={{ display: 'block', marginBottom: '8px' }}>Email Address</label>
              <input type="email" defaultValue="alex@adventure.com" style={{ 
                width: '100%', 
                padding: '12px', 
                background: 'rgba(255,255,255,0.1)', 
                border: '1px solid rgba(255,255,255,0.2)', 
                borderRadius: '8px',
                color: 'white',
                outline: 'none'
              }} />
            </div>
            
            <div className="flex-between" style={{ marginTop: '20px', padding: '15px 0', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <div>
                <h4>Two-Factor Authentication</h4>
                <p className="text-xs">Add an extra layer of security to your account.</p>
              </div>
              <button className="glass-button">Enable</button>
            </div>
            
            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
              <button className="glass-button" style={{ background: 'var(--primary-blue)' }}>Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
