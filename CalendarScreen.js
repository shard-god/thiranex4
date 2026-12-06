import React, { useState } from 'react';
import BottomNav from './BottomNav';

function CalendarScreen({ assignments, onOpenDetails, onBack }) {
  // selected date state
  const [selectedDate, setSelectedDate] = useState('2026-05-10');
  const month = 'May 2026';

  const assignmentsForDay = assignments.filter((a) => a.due === selectedDate);

  // generate days 1-30 for simplicity
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <>
      <div className="header">
        <button onClick={onBack} style={{ background: 'none', border: 'none', fontSize: '16px' }}>◀</button>
        <span>{month}</span>
        <button style={{ visibility: 'hidden' }}>⋮</button>
      </div>
      <div
        className="calendar-grid"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginTop: '12px' }}
      >
        {days.map((d) => {
          const dateStr = `2026-05-${d.toString().padStart(2, '0')}`;
          const hasAssignment = assignments.some((a) => a.due === dateStr);
          return (
            <div
              key={d}
              onClick={() => setSelectedDate(dateStr)}
              style={{
                padding: '8px',
                border: selectedDate === dateStr ? '2px solid #666666' : '1px solid #cccccc',
                borderRadius: '4px',
                textAlign: 'center',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              {d}
              {hasAssignment && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '4px',
                    right: '4px',
                    width: '6px',
                    height: '6px',
                    background: '#666666',
                    borderRadius: '50%',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: '16px' }}>
        <h3>Assignments on {selectedDate}</h3>
        {assignmentsForDay.length === 0 && <div>No assignments.</div>}
        {assignmentsForDay.map((a) => (
          <div key={a.id} className="card" onClick={() => onOpenDetails(a)} style={{ cursor: 'pointer' }}>
            <div className="title">{a.title}</div>
            <div>{a.subject}</div>
          </div>
        ))}
      </div>
      <BottomNav current="calendar" onNavigate={(screen) => {
        if (screen !== 'calendar') onBack();
      }} />
    </>
  );
}

  // sample assignments with due dates (YYYY-MM-DD)
  const assignments = [
    { id: 1, title: 'Quiz 3', subject: 'CS', due: '2026-05-10' },
    { id: 2, title: 'Essay', subject: 'Psychology', due: '2026-05-12' },
    { id: 3, title: 'Lab Report', subject: 'Math', due: '2026-05-14' },
  ];

  const [selectedDate, setSelectedDate] = useState('2026-05-10');
  const month = 'May 2026';

  // generate days 1-30 for simplicity
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const assignmentsForDay = assignments.filter((a) => a.due === selectedDate);

  return (
    <>
      <div className="header">
        <button onClick={onBack} style={{ background: 'none', border: 'none', fontSize: '16px' }}>◀</button>
        <span>{month}</span>
        <button style={{ visibility: 'hidden' }}>⋮</button>
      </div>
      <div className="calendar-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginTop: '12px' }}>
        {days.map((d) => {
          const dateStr = `2026-05-${d.toString().padStart(2, '0')}`;
          const hasAssignment = assignments.some((a) => a.due === dateStr);
          return (
            <div
              key={d}
              onClick={() => setSelectedDate(dateStr)}
              style={{
                padding: '8px',
                border: selectedDate === dateStr ? '2px solid #666666' : '1px solid #cccccc',
                borderRadius: '4px',
                textAlign: 'center',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              {d}
              {hasAssignment && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '4px',
                    right: '4px',
                    width: '6px',
                    height: '6px',
                    background: '#666666',
                    borderRadius: '50%',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: '16px' }}>
        <h3>Assignments on {selectedDate}</h3>
        {assignmentsForDay.length === 0 && <div>No assignments.</div>}
        {assignmentsForDay.map((a) => (
          <div key={a.id} className="card" onClick={() => onOpenDetails(a)} style={{ cursor: 'pointer' }}>
            <div className="title">{a.title}</div>
            <div>{a.subject}</div>
          </div>
        ))}
      </div>
      <BottomNav current="calendar" onNavigate={(screen) => {
        // simple handling: go back to dashboard for any other tab
        if (screen !== 'calendar') onBack();
      }} />
    </>
  );
}

export default CalendarScreen;
