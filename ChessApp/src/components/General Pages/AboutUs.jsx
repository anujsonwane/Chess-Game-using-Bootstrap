import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

function AboutUs() {
  const { goToWelcome } = useContext(AuthContext);

  const team = [
    { name: 'Alex Johnson', role: 'Founder & CEO', expertise: 'Chess Strategy Expert' },
    { name: 'Sarah Chen', role: 'Lead Developer', expertise: 'Full Stack Developer' },
    { name: 'Mike Rodriguez', role: 'UI/UX Designer', expertise: 'Responsive Design' },
    { name: 'Emma Wilson', role: 'Community Manager', expertise: 'Player Relations' },
  ];

  return (
    <div className="landing-container d-flex flex-column vh-100">
      {/* Top Navigation Bar */}
      <nav className="navbar navbar-dark bg-dark bg-opacity-50" style={{ backdropFilter: 'blur(10px)' }}>
        <div className="container-fluid px-5 d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <button
              className="btn btn-link p-0 me-3 text-white"
              onClick={goToWelcome}
              style={{ fontSize: '24px', textDecoration: 'none' }}
            >
              ←
            </button>
            <span className="fw-bold fs-5 text-white">About Us</span>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-grow-1 d-flex flex-column align-items-center px-5 py-5" style={{ overflowY: 'auto' }}>
        {/* About Section */}
        <div className="w-100" style={{ maxWidth: '900px' }}>
          <div className="text-center mb-5">
            <img src="/images/chess_title_icon.png" alt="Chess Icon" style={{ width: '80px', height: '80px', marginBottom: '20px', filter: 'drop-shadow(0 4px 10px rgba(255,255,255,0.2))' }} />
            <h1 className="text-white fw-bold mb-3">Chess App</h1>
            <p className="text-white-50 lead">The Ultimate Platform for Chess Enthusiasts</p>
          </div>

          {/* Description */}
          <div className="bg-dark bg-opacity-50 p-5 mb-5" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
            <h3 className="text-white fw-bold mb-3">Our Mission</h3>
            <p className="text-white-50 lh-lg">
              Chess App is dedicated to bringing chess players of all levels together in a modern, interactive platform. 
              We believe in making chess accessible, engaging, and fun for everyone - from beginners to grandmasters. 
              Our platform combines classic gameplay with innovative features like real-time chat, live spectating, 
              and detailed player statistics.
            </p>
          </div>

          {/* Features */}
          <h3 className="text-white fw-bold mb-4">Why Choose Chess App?</h3>
          <div className="row mb-5">
            <div className="col-md-6 mb-3">
              <div className="bg-dark bg-opacity-50 p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                <h5 className="text-info fw-bold mb-2">♟️ Full Chess Rules</h5>
                <p className="text-white-50 mb-0">Complete implementation of chess rules including castling, en passant, and promotion.</p>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="bg-dark bg-opacity-50 p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                <h5 className="text-info fw-bold mb-2">💬 Real-Time Chat</h5>
                <p className="text-white-50 mb-0">Communicate with other players during matches and build your community.</p>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="bg-dark bg-opacity-50 p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                <h5 className="text-info fw-bold mb-2">📊 Detailed Statistics</h5>
                <p className="text-white-50 mb-0">Track your progress with comprehensive game analytics and ratings.</p>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="bg-dark bg-opacity-50 p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                <h5 className="text-info fw-bold mb-2">🌍 Global Community</h5>
                <p className="text-white-50 mb-0">Play with thousands of players from around the world anytime.</p>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <h3 className="text-white fw-bold mb-4">Meet Our Team</h3>
          <div className="row mb-5">
            {team.map((member, idx) => (
              <div key={idx} className="col-md-6 mb-3">
                <div className="bg-dark bg-opacity-50 p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)', textAlign: 'center' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', margin: '0 auto 15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '28px' }}>👤</span>
                  </div>
                  <h5 className="text-white fw-bold mb-1">{member.name}</h5>
                  <p className="text-info mb-1" style={{ fontSize: '0.9rem' }}>{member.role}</p>
                  <p className="text-white-50 mb-0" style={{ fontSize: '0.85rem' }}>{member.expertise}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <h3 className="text-white fw-bold mb-4">By The Numbers</h3>
          <div className="row mb-5">
            <div className="col-md-3 mb-3">
              <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                <h2 className="text-success fw-bold mb-2">2.4K+</h2>
                <p className="text-white-50 mb-0">Active Players</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                <h2 className="text-info fw-bold mb-2">50K+</h2>
                <p className="text-white-50 mb-0">Games Played</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                <h2 className="text-warning fw-bold mb-2">150+</h2>
                <p className="text-white-50 mb-0">Countries</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                <h2 className="text-primary fw-bold mb-2">24/7</h2>
                <p className="text-white-50 mb-0">Online Support</p>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="bg-dark bg-opacity-50 p-5 text-center" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
            <h3 className="text-white fw-bold mb-3">Get In Touch</h3>
            <p className="text-white-50 mb-4">Have questions or feedback? We'd love to hear from you!</p>
            <button className="btn btn-light fw-bold px-5 py-2">Contact Us</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
