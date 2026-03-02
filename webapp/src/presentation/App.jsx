import React, { useState, useEffect } from 'react';
import * as authRepo from '../infrastructure/repositories/authRepository';
import LoginForm from './components/LoginForm';
import TodoApp from './TodoApp';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let cancelled = false;
    authRepo.getCurrentUser().then((data) => {
      if (!cancelled) setUser(data || false);
    }).catch(() => {
      if (!cancelled) setUser(false);
    });
    return () => { cancelled = true; };
  }, []);

  const handleLoginSuccess = async (credentials) => {
    const data = await authRepo.login(credentials);
    setUser(data.user);
  };

  const handleLogout = async () => {
    await authRepo.logout();
    setUser(false);
  };

  if (user === null) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-500">
        Carregando...
      </div>
    );
  }

  if (user === false) {
    return <LoginForm onSuccess={handleLoginSuccess} />;
  }

  return <TodoApp user={user} onLogout={handleLogout} />;
}
