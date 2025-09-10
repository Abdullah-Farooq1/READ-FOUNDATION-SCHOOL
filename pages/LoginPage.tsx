import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { MOCK_USERS, READ_FOUNDATION_LOGO_CIRCLE } from '../constants';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.Student);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please enter username and password.');
      return;
    }
    // This is a mock login. In a real app, you'd call an API.
    // We'll just find the first user of the selected role.
    const userToLogin = MOCK_USERS[selectedRole][0];
    if (userToLogin) {
      onLogin(userToLogin);
    } else {
      setError('No user found for this role.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white/95 rounded-2xl shadow-2xl text-gray-800">
        <div className="text-center">
            <img src={READ_FOUNDATION_LOGO_CIRCLE} alt="READ Foundation Logo" className="w-28 h-28 mx-auto mb-4 rounded-full shadow-lg border-4 border-white" />
          <h2 className="text-3xl font-bold text-gray-900">
            READ Foundation
          </h2>
          <p className="mt-1 font-medium text-gray-700">Strengthening Humanity for Change</p>
          <p className="mt-2 text-xl text-read-green-800" style={{fontFamily: "'Noto Nastaliq Urdu', serif"}}>قلم کی طاقت سے۔ کتاب کی رفاقت سے</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="role-select" className="sr-only">
                Role
              </label>
              <select
                id="role-select"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-read-green-500 focus:border-read-green-500 focus:z-10 sm:text-sm"
              >
                {Object.values(UserRole).map((role) => (
                  <option key={role} value={role}>
                    I am a {role}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="username" className="sr-only">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-read-green-500 focus:border-read-green-500 focus:z-10 sm:text-sm"
                placeholder="Username (e.g., ahmed.ali)"
              />
            </div>
            <div>
              <label htmlFor="password-address" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-read-green-500 focus:border-read-green-500 focus:z-10 sm:text-sm"
                placeholder="Password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-read-green-600 focus:ring-read-green-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-read-green-600 hover:text-read-green-500">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-read-green-600 hover:bg-read-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-read-green-500"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;