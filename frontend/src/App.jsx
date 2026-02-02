import React, { useState } from 'react';
import Login from './pages/Login';
import Admin from './pages/Admin';
import UserView from './pages/UserView';


function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // Very simple routing for this demo. 
  // In a real app we would use react-router-dom and protect routes.
  if (user.role === 'admin' || user.username === 'root') {
    return <Admin user={user} onLogout={handleLogout} />;
  }

  return <UserView user={user} onLogout={handleLogout} />;
}


export default App;
