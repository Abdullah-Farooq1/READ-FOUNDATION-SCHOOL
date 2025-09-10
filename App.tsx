import React, { useState, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import { User } from './types';
import { READ_FOUNDATION_LOGO_CIRCLE } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for saved user in localStorage to persist login
    const savedUser = localStorage.getItem('read-app-user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (user: User) => {
    localStorage.setItem('read-app-user', JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('read-app-user');
    setCurrentUser(null);
  };

  return (
    <div
      className="min-h-screen font-sans bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${READ_FOUNDATION_LOGO_CIRCLE})` }}
    >
      <div className="min-h-screen bg-gray-100/70 backdrop-blur-md">
        {currentUser ? (
          <Dashboard user={currentUser} onLogout={handleLogout} />
        ) : (
          <LoginPage onLogin={handleLogin} />
        )}
      </div>
    </div>
  );
};

export default App;
