import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../App.css';

function LoginForm() {
  const { login, goToWelcome } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!username.trim() || !password.trim()) {
      setError('Username and password are required');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    // Login successful
    setError('');
    login(username);
  };

  return (
    <div className="landing-container d-flex justify-content-center align-items-center vh-100">
      <div className="landing-card card shadow-lg" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body p-5" style={{ position: 'relative' }}>
          {/* Back Button */}
          <button
            className="btn btn-link p-0 mb-4"
            onClick={goToWelcome}
            aria-label="Back to Welcome"
            style={{ position: 'absolute', top: '15px', left: '15px', fontSize: '28px', color: '#667eea', textDecoration: 'none' }}
          >
            <img src="/images/other/back_arrow.png" alt="Back Icon" style={{ width: '24px', height: '24px' }} />
          </button>

          {/* Header */}
          <div className="text-center mb-4">
            <img src="/images/chess_title_icon.png" alt="Chess Icon" className="mb-3" style={{ width: '60px', height: '60px' }} />
            <h1 className="card-title h2 mb-2">Chess App</h1>
            <p className="text-muted">Welcome back! Please login to continue.</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label fw-bold">Username</label>
              <input
                type="text"
                className="form-control form-control-lg"
                id="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-bold">Password</label>
              <input
                type="password"
                className="form-control form-control-lg"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="alert alert-danger alert-dismissible fade show" role="alert">
                {error}
                <button type="button" className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            {/* Login Button */}
            <button type="submit" className="btn btn-primary btn-lg w-100 fw-bold mb-3">
              Login
            </button>
          </form>

          {/* Footer Note */}
          <div className="text-center text-muted small">
            <p>Demo: Use any username & password (min 4 chars)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
