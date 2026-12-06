import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import LoginScreen from './components/LoginScreen';
import DashboardScreen from './components/DashboardScreen';
import AssignmentListScreen from './components/AssignmentListScreen';
import AssignmentDetailsScreen from './components/AssignmentDetailsScreen';
import AddAssignmentScreen from './components/AddAssignmentScreen';
import CalendarScreen from './components/CalendarScreen';
import ProfileScreen from './components/ProfileScreen';

function App() {
  const [screen, setScreen] = useState('login'); // login | dashboard | list | details | add | calendar | profile
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  // shared in‑memory assignments
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Quiz 3', subject: 'CS', description: '', due: '2026-05-10', status: 'Pending' },
    { id: 2, title: 'Essay', subject: 'Psychology', description: '', due: '2026-05-12', status: 'Pending' },
    { id: 3, title: 'Lab Report', subject: 'Math', description: '', due: '2026-05-14', status: 'Completed' },
  ]);

  // navigation helpers
  const goTo = (dest) => setScreen(dest);
  const logout = () => setScreen('login');

  const handleLogin = () => goTo('dashboard');
  const openAssignmentDetails = (assignment) => {
    setSelectedAssignment(assignment);
    goTo('details');
  };
  const addAssignment = (newAssign) => {
    const id = Date.now();
    setAssignments((prev) => [...prev, { id, ...newAssign }]);
  };
  const updateAssignment = (id, updates) => {
    setAssignments((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
  };

  const renderScreen = () => {
    switch (screen) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />;
      case 'dashboard':
        return (
          <DashboardScreen
            assignments={assignments}
            onOpenList={() => goTo('list')}
            onOpenDetails={openAssignmentDetails}
            onNavigate={goTo}
          />
        );
      case 'list':
        return (
          <AssignmentListScreen
            assignments={assignments}
            onOpenDetails={openAssignmentDetails}
            onNavigate={goTo}
          />
        );
      case 'details':
        return (
          <AssignmentDetailsScreen
            assignment={selectedAssignment}
            onBack={() => goTo('list')}
            onUpdateStatus={(id, status) => updateAssignment(id, { status })}
          />
        );
      case 'add':
        return (
          <AddAssignmentScreen
            onSave={(newAssign) => {
              addAssignment(newAssign);
              goTo('list');
            }}
            onCancel={() => goTo('list')}
          />
        );
      case 'calendar':
        return (
          <CalendarScreen
            assignments={assignments}
            onOpenDetails={openAssignmentDetails}
            onBack={() => goTo('dashboard')}
          />
        );
      case 'profile':
        return <ProfileScreen onLogout={logout} onBack={() => goTo('dashboard')} />;
      default:
        return <LoginScreen onLogin={handleLogin} />;
    }
  };

  return <div className="app">{renderScreen()}</div>;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
