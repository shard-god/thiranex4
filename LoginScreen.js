import React from 'react';
import BottomNav from './BottomNav';

function LoginScreen({ onLogin }) {
  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Student Assignment Manager</h2>
      <div className="input-group">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" placeholder="student@example.com" />
      </div>
      <div className="input-group">
        <label htmlFor="password">Password</label>
        <input type="password" id="password" placeholder="••••••••" />
      </div>
      <button className="button" onClick={onLogin}>Login</button>
      <div className="link">Don't have an account? Register</div>
      {/* Simple validation placeholder */}
      <div style={{ marginTop: '12px', color: '#666666' }}>/* validation messages appear here */</div>
    </div>
  );
}

export default LoginScreen;
