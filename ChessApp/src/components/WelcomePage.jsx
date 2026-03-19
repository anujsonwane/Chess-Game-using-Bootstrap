import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../App.css';

function WelcomePage() {
  const { goToLogin, goToAboutUs,goToLeaderBoard,goToActiveRooms } = useContext(AuthContext);

  return (
    <div className="welcome-container d-flex flex-column vh-100">
      {/* Top Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark bg-opacity-50" style={{ backdropFilter: 'blur(10px)' }}>
        <div className="container-fluid px-5">
          {/* Logo and App Name */}
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img src="/images/chess_title_icon.png" alt="Chess Icon" style={{ width: '40px', height: '40px', marginRight: '12px' }} />
            <span className="fw-bold fs-5">Chess App</span>
          </a>

          {/* Navigation Items and Login Button */}
          <div className="d-flex align-items-center gap-4">
            <button onClick={goToActiveRooms} className="btn btn-secondary btn-sm fw-bold" style={{ fontSize: '0.95rem' }}>
              Active Rooms
            </button>
            <button onClick={goToLeaderBoard} className="btn btn-secondary btn-sm fw-bold" style={{ fontSize: '0.95rem' }}>
              LeaderBoard
            </button>
            <button onClick={goToAboutUs} className="btn btn-secondary btn-sm fw-bold" style={{ fontSize: '0.95rem' }}>
              About Us
            </button>
            <button 
              onClick={goToLogin}
              className="btn btn-light btn-sm fw-bold"
              style={{ fontSize: '0.9rem', padding: '6px 16px' }}
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-white px-5">
        <div className="text-center mb-5">
          <img src="/images/chess_title_icon.png" alt="Chess Icon" className="mb-4" style={{ width: '100px', height: '100px', filter: 'drop-shadow(0 4px 10px rgba(255,255,255,0.3))' }} />
          <h1 className="display-3 fw-bold mb-3">Welcome to Chess Game</h1>
          <p className="lead mb-5" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Experience the classic game of chess with an elegant, modern interface. Challenge yourself with intelligent gameplay and improve your strategic thinking.
          </p>
        </div>

        {/* Features */}
        <div className="row w-100" style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div className="col-md-6 mb-4">
            <div className="d-flex align-items-start">
              <span className="fs-3 me-3">♟️</span>
              <div>
                <h5 className="fw-bold mb-2">Play Classic Chess</h5>
                <p className="text-white-50">Full rule implementation with check and checkmate detection</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="d-flex align-items-start">
              <span className="fs-3 me-3">💬</span>
              <div>
                <h5 className="fw-bold mb-2">Real-Time Chat</h5>
                <p className="text-white-50">Chat with other players while playing</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="d-flex align-items-start">
              <span className="fs-3 me-3">📊</span>
              <div>
                <h5 className="fw-bold mb-2">Track Statistics</h5>
                <p className="text-white-50">Keep track of your game history and progress</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="d-flex align-items-start">
              <span className="fs-3 me-3">🎮</span>
              <div>
                <h5 className="fw-bold mb-2">Smooth Experience</h5>
                <p className="text-white-50">Enjoy a responsive and modern gaming interface</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-5">
          <button 
            onClick={goToLogin}
            className="btn btn-light btn-lg fw-bold px-5 py-3"
            style={{ fontSize: '1.1rem' }}
          >
            Get Started - Login Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;
