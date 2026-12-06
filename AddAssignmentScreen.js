import React, { useState } from 'react';
import BottomNav from './BottomNav';

function AddAssignmentScreen({ onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [due, setDue] = useState('');
  const [status, setStatus] = useState('Pending');

  const handleSave = () => {
    // In a real app we would persist data; here we just log and call onSave.
    console.log('Saving assignment', { title, subject, description, due, status });
    if (onSave) onSave();
  };

  return (
    <>
      <div className="header">
        <button onClick={onCancel} style={{ background: 'none', border: 'none', fontSize: '16px' }}>◀</button>
        <span>Add Assignment</span>
        <button style={{ visibility: 'hidden' }}>⋮</button>
      </div>
      <div className="input-group">
        <label htmlFor="title">Title</label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Assignment title" />
      </div>
      <div className="input-group">
        <label htmlFor="subject">Subject</label>
        <input id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />
      </div>
      <div className="input-group">
        <label htmlFor="due">Due Date</label>
        <input id="due" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
      </div>
      <div className="input-group">
        <label htmlFor="status">Status</label>
        <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </div>
      <div className="input-group">
        <label htmlFor="desc">Description</label>
        <textarea id="desc" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Optional description" />
      </div>
      <button className="button" onClick={handleSave}>Save</button>
      <button className="button secondary" onClick={onCancel}>Cancel</button>
      <BottomNav current="add" onNavigate={onCancel} />
    </>
  );
}

export default AddAssignmentScreen;
