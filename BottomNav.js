import React from 'react';

function BottomNav({ current, onNavigate }) {
  const tabs = [
    { key: 'dashboard', label: 'Home' },
    { key: 'list', label: 'Assignments' },
    { key: 'add', label: 'Add' },
    { key: 'calendar', label: 'Calendar' },
    { key: 'profile', label: 'Profile' },
  ];
  return (
    <div className="bottom-nav">
      {tabs.map((t) => (
        <button key={t.key} onClick={() => onNavigate(t.key)} style={{ fontWeight: current===t.key ? 'bold' : 'normal' }}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

export default BottomNav;
