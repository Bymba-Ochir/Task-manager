// frontend/src/App.jsx
import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import TaskList from './components/TaskList';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState('login'); // 'login' | 'register'

  function handleAuth(newToken, user) {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  }

  function handleLogout() {
    localStorage.removeItem('token');
    setToken(null);
  }

  return (
    <div className="app">
      <h1>📋 Task Manager</h1>
      {token ? (
        <TaskList onLogout={handleLogout} />
      ) : view === 'login' ? (
        <Login onAuth={handleAuth} switchToRegister={() => setView('register')} />
      ) : (
        <Register onAuth={handleAuth} switchToLogin={() => setView('login')} />
      )}
    </div>
  );
}
