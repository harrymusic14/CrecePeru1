import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './components/AuthPage';
import HomePage from './components/HomePage';
import GameScreen from './components/game/components/GameScreen';
import ChatWidget from './components/ChatWidget';
import './index.css';

type User = {
  nombre: string;
  email: string;
  carrera: string;
};

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      <Routes>
        {/* Login */}
        <Route 
          path="/login" 
          element={!user ? <AuthPage onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/" replace />} 
        />

        {/* HomePage: solo si hay usuario */}
        <Route 
          path="/" 
          element={user ? <HomePage user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} 
        />

        {/* GameScreen: solo si hay usuario */}
        <Route 
          path="/game" 
          element={user ? (
            <GameScreen 
              initialLevelIndex={0} 
              onGameEnd={(score) => console.log('Juego terminado, score:', score)} 
            />
          ) : <Navigate to="/login" replace />} 
        />

        {/* Redirigir cualquier otra ruta */}
        <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
      </Routes>

      {/* ChatWidget solo si usuario logueado */}
      {user && <ChatWidget user={user} />}
    </>
  );
}

export default App;
