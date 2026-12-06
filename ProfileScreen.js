import React from 'react';
import BottomNav from './BottomNav';

function ProfileScreen({ onLogout, onBack }) {
  // placeholder profile data
  const profile = {
    name: 'Riya Patel',
    email: 'riya.patel@example.com',
    course: 'B.Sc. Computer Science',
  };

  return (
    <>
      <div className="header">
        <button onClick={onBack} style={{ background: 'none', border: 'none', fontSize: '16px' }}>◀</button>
        <span>Profile</span>
        <button style={{ visibility: 'hidden' }}>⋮</button>
      </div>
      <div className="card" style={{ marginTop: '12px' }}>
        <div className="title">Name</div>
        <div>{profile.name}</div>
        <div className="title" style={{ marginTop: '8px' }}>Email</div>
        <div>{profile.email}</div>
        <div className="title" style={{ marginTop: '8px' }}>Course</div>
        <div>{profile.course}</div>
      </div>
      <button className="button secondary" style={{ marginTop: '12px' }} onClick={() => alert('Edit profile placeholder')}>Edit Profile</button>
      <button className="button secondary" style={{ marginTop: '8px' }} onClick={onLogout}>Logout</button>
      <BottomNav current="profile" onNavigate={onBack} />
    </>
  );
}

export default ProfileScreen;
