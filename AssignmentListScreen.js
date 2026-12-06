import React, { useState } from 'react';
import BottomNav from './BottomNav';

function AssignmentListScreen({ assignments, onOpenDetails, onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('');
  const filtered = assignments.filter((a) =>
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="header">
        <button onClick={() => onNavigate('dashboard')} style={{ background: 'none', border: 'none', fontSize: '16px' }}>◀</button>
        <span>Assignments</span>
        <button style={{ visibility: 'hidden' }}>🔍</button>
      </div>
      <div className="input-group">
        <label htmlFor="search">Search</label>
        <input id="search" type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search assignments..." />
      </div>
      <div style={{ marginTop: '12px' }}>
        {filtered.map((a) => (
          <div key={a.id} className="card" onClick={() => onOpenDetails(a)} style={{ cursor: 'pointer' }}>
            <div className="title">{a.title}</div>
            <div>{a.subject} – {a.due}</div>
            <div className={`status ${a.status.toLowerCase()}`}>{a.status}</div>
          </div>
        ))}
      </div>
      {/* Floating Action Button */}
      <button className="button secondary" style={{ position: 'fixed', bottom: '70px', right: '16px' }} onClick={() => onNavigate('add')}>+ Add</button>
      <BottomNav current="list" onNavigate={onNavigate} />
    </>
  );
}

  const assignments = [
    { id: 1, title: 'Quiz 3', subject: 'CS', due: '2026-05-10', status: 'Pending' },
    { id: 2, title: 'Essay', subject: 'Psychology', due: '2026-05-12', status: 'Pending' },
    { id: 3, title: 'Lab Report', subject: 'Math', due: '2026-05-14', status: 'Completed' },
  ];

  return (
    <>
      <div className="header">
        <button onClick={() => window.history.back()} style={{ background: 'none', border: 'none', fontSize: '16px' }}>◀</button>
        <span>Assignments</span>
        <button style={{ visibility: 'hidden' }}>🔍</button>
      </div>
      <div className="input-group">
        <label htmlFor="search">Search</label>
        <input type="text" id="search" placeholder="Search assignments..." />
      </div>
      <div style={{ marginTop: '12px' }}>
        {assignments.map((a) => (
          <div key={a.id} className="card" onClick={() => onOpenDetails(a)} style={{ cursor: 'pointer' }}>
            <div className="title">{a.title}</div>
            <div>{a.subject} – {a.due}</div>
            <div className={`status ${a.status.toLowerCase()}`}>{a.status}</div>
          </div>
        ))}
      </div>
      {/* Floating Action Button */}
      <button className="button secondary" style={{ position: 'fixed', bottom: '70px', right: '16px' }} onClick={() => onNavigate('add')}>+ Add</button>
      <BottomNav current="list" onNavigate={(screen) => {
        // In this prototype we only handle navigation to dashboard or list
        if (screen === 'dashboard') window.location.reload(); // simple placeholder
      }} />
    </>
  );
}

export default AssignmentListScreen;
