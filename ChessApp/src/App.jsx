import React, { useContext } from 'react';
import './App.css';
import { AuthContext } from './context/AuthContext';
import WelcomePage from './components/WelcomePage';
import LoginForm from './components/LoginForm';
import Header from './components/Header';
import ChessBoard from './components/ChessBoard';
import Chat from './components/Chat';
import LeaderBoard from './components/General Pages/LeaderBoard';
import ActiveRooms from './components/General Pages/ActiveRooms';
import AboutUs from './components/General Pages/AboutUs';

function App() {
  const { page } = useContext(AuthContext);

  // Show WelcomePage
  if (page === 'welcome') {
    return <WelcomePage />;
  }

  // Show LoginForm
  if (page === 'login') {
    return <LoginForm />;
  }

  // Show LeaderBoard
  if (page === 'LeaderBoard') {
    return <LeaderBoard />;
  }

  // Show ActiveRooms
  if (page === 'ActiveRooms') {
    return <ActiveRooms />;
  }

  // Show AboutUs
  if (page === 'AboutUs') {
    return <AboutUs />;
  }

  // Show Game
  return (
    <div className="app-main d-flex flex-column vh-100">
      <Header />

      {/* body: chessboard in center, chat on right */}
      <div className="app-body d-flex flex-grow-1">
        <div className="flex-grow-1 d-flex justify-content-center align-items-center">
          <ChessBoard />
        </div>
        <Chat />
      </div>
    </div>
  );
}

export default App;
