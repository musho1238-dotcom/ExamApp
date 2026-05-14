import { useState } from 'react';
import TeacherDashboard from './TeacherDashboard';
import StudentPortal from './StudentPortal';
import './App.css';

function App() {
  const [role, setRole] = useState('teacher'); // 'teacher' or 'student'

  const toggleRole = () => {
    setRole(role === 'teacher' ? 'student' : 'teacher');
  };

  return (
    <div className="App">
      <nav className="navbar navbar-light bg-light mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1">E-Test System</span>
          <button className="btn btn-outline-primary" onClick={toggleRole}>
            Switch to {role === 'teacher' ? 'Student' : 'Teacher'} Portal
          </button>
        </div>
      </nav>
      {role === 'teacher' ? <TeacherDashboard /> : <StudentPortal />}
    </div>
  );
}

export default App;
