import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [page, setPage] = useState('welcome'); // 'welcome' | 'login' | 'game' | 'LeaderBoard' | 'ActiveRooms'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  const goToLogin = () => {
    setPage('login');
  };
  const goToLeaderBoard = () => {
    setPage('LeaderBoard');
  };
  const goToActiveRooms = () => {
    setPage('ActiveRooms');
  };
  const goToAboutUs = () => {
    setPage('AboutUs');
  };
  const login = (user) => {
    setUsername(user);
    setIsLoggedIn(true);
    setPage('game');
  };

  const logout = () => {
    setUsername('');
    setIsLoggedIn(false);
    setPage('welcome');
  };

  const goToWelcome = () => {
    setPage('welcome');
  };

  return (
    <AuthContext.Provider value={{ page, isLoggedIn, username, goToLogin, goToWelcome, login, logout, goToLeaderBoard, goToActiveRooms,goToAboutUs }}>
      {children}
    </AuthContext.Provider>
  );
}
