import React from 'react';
import BottomNav from './BottomNav';

function DashboardScreen({ assignments, onOpenList, onOpenDetails, onNavigate }) {
  const total = assignments.length;
  const pending = assignments.filter((a) => a.status === 'Pending').length;
  const completed = assignments.filter((a) => a.status === 'Completed').length;
  const upcoming = [...assignments]
    .sort((a, b) => new Date(a.due) - new Date(b.due))
    .slice(0, 3);

  return (
    <>
      <div className="header">
        <span>Student Assignment Manager</span>
        <span>Hi, Riya!</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
        <div className="card" style={{ flex: 1, marginRight: '4px' }}>
          <div className="title">Total</div>
          <div>{total}</div>
        </div>
        <div className="card" style={{ flex: 1, margin: '0 4px' }}>
          <div className="title">Pending</div>
          <div>{pending}</div>
        </div>
        <div className="card" style={{ flex: 1, marginLeft: '4px' }}>
          <div className="title">Completed</div>
          <div>{completed}</div>
        </div>
      </div>
      <div style={{ marginTop: '16px' }}>
        <h3>Upcoming Deadlines</h3>
        {upcoming.map((a) => (
          <div key={a.id} className="card" onClick={() => onOpenDetails(a)} style={{ cursor: 'pointer' }}>
            <div className="title">{a.title}</div>
            <div>{a.subject} – {a.due}</div>
          </div>
        ))}
      </div>
      <BottomNav current="dashboard" onNavigate={onNavigate} />
    </>
  );
}

export default DashboardScreen;
  // placeholder data
  const upcoming = [
    { id: 1, title: 'Quiz 3', subject: 'CS', due: '2026-05-10' },
    { id: 2, title: 'Paper', subject: 'Psychology', due: '2026-05-12' },
  ];

  return (
    <>
      <div className="header">
        <span>Student Assignment Manager</span>
        <span>Hi, Riya!</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
        <div className="card" style={{ flex: 1, marginRight: '4px' }}>
          <div className="title">Total</div>
          <div>12</div>
        </div>
        <div className="card" style={{ flex: 1, margin: '0 4px' }}>
          <div className="title">Pending</div>
          <div>8</div>
        </div>
        <div className="card" style={{ flex: 1, marginLeft: '4px' }}>
          <div className="title">Completed</div>
          <div>4</div>
        </div>
      </div>
      <div style={{ marginTop: '16px' }}>
        <h3>Upcoming Deadlines</h3>
        {upcoming.map((a) => (
          <div key={a.id} className="card" onClick={() => onOpenDetails(a)} style={{ cursor: 'pointer' }}>
            <div className="title">{a.title}</div>
            <div>{a.subject} – {a.due}</div>
          </div>
        ))}
      </div>
      <BottomNav current="dashboard" onNavigate={(screen) => {
        if (screen === 'list') onOpenList();
        else if (screen === 'calendar') onNavigate('calendar');
        else if (screen === 'profile') onNavigate('profile');
        // add and other tabs could be added later
      }} />
    </>
  );
}

export default DashboardScreen;
