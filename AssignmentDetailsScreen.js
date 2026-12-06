import React from 'react';
import BottomNav from './BottomNav';

function AssignmentDetailsScreen({ assignment, onBack, onUpdateStatus }) {
  if (!assignment) return <div>No assignment selected.</div>;
  const toggleStatus = () => {
    const newStatus = assignment.status === 'Pending' ? 'Completed' : 'Pending';
    if (onUpdateStatus) onUpdateStatus(assignment.id, newStatus);
  };

  return (
    <>
      <div className="header">
        <button onClick={onBack} style={{ background: 'none', border: 'none', fontSize: '16px' }}>◀</button>
        <span>{assignment.title}</span>
        <button style={{ visibility: 'hidden' }}>⋮</button>
      </div>
      <div className="card" style={{ marginTop: '12px' }}>
        <div className="title">Subject</div>
        <div>{assignment.subject}</div>
        <div className="title" style={{ marginTop: '8px' }}>Due Date</div>
        <div>{assignment.due}</div>
        <div className="title" style={{ marginTop: '8px' }}>Status</div>
        <div className={`status ${assignment.status.toLowerCase()}`}>{assignment.status}</div>
        <div className="title" style={{ marginTop: '8px' }}>Description</div>
        <div>{assignment.description || 'No description provided.'}</div>
        <button className="button" style={{ marginTop: '12px' }} onClick={toggleStatus}>
          Mark as {assignment.status === 'Pending' ? 'Completed' : 'Pending'}
        </button>
      </div>
      <BottomNav current="details" onNavigate={() => {}} />
    </>
  );
}

export default AssignmentDetailsScreen;
