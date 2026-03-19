import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

function ActiveRooms() {
  const { goToWelcome } = useContext(AuthContext);

  const activeRooms = [
    { id: 1, white: 'PlayerOne', whitRating: 1850, black: 'GrandMaster Alex', blackRating: 2850, timeControl: '10+5', spectators: 24 },
    { id: 2, white: 'ChessKing Magnus', whiteRating: 2780, black: 'ProPlayer Sofia', blackRating: 2650, timeControl: '15+10', spectators: 18 },
    { id: 3, white: 'TacticalGenius Emma', whiteRating: 2520, black: 'StrategicMind John', blackRating: 2580, timeControl: '30+0', spectators: 12 },
    { id: 4, white: 'PawnPusher Mike', whiteRating: 2380, black: 'BoardMaster David', blackRating: 2450, timeControl: '5+3', spectators: 8 },
    { id: 5, white: 'CheckmateQueen Lisa', whiteRating: 2310, black: 'NewPlayer Bob', blackRating: 1600, timeControl: '20+10', spectators: 15 },
    { id: 6, white: 'Expert Karen', whiteRating: 2200, black: 'Rising Star Tom', blackRating: 1950, timeControl: '10+5', spectators: 6 },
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
            <span className="fw-bold fs-5 text-white">Active Rooms</span>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-grow-1 d-flex flex-column align-items-center px-5 py-5" style={{ overflowY: 'auto' }}>
        <h1 className="text-white fw-bold mb-2">Live Chess Games</h1>
        <p className="text-white-50 mb-5">Join a game or watch other players compete</p>

        {/* Active Rooms Cards */}
        <div className="w-100" style={{ maxWidth: '1000px' }}>
          {activeRooms.map((room) => (
            <div
              key={room.id}
              className="bg-dark bg-opacity-50 mb-3 p-4"
              style={{
                borderRadius: '12px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
            >
              <div className="d-flex align-items-center justify-content-between">
                {/* White Player */}
                <div className="flex-grow-1">
                  <h6 className="text-white fw-bold mb-1">⚪ {room.white}</h6>
                  <p className="text-white-50 mb-0" style={{ fontSize: '0.9rem' }}>Rating: {room.whitRating}</p>
                </div>

                {/* VS */}
                <div className="text-center mx-4">
                  <p className="text-white-50 fw-bold mb-0">VS</p>
                </div>

                {/* Black Player */}
                <div className="flex-grow-1 text-end">
                  <h6 className="text-white fw-bold mb-1">⚫ {room.black}</h6>
                  <p className="text-white-50 mb-0" style={{ fontSize: '0.9rem' }}>Rating: {room.blackRating}</p>
                </div>

                {/* Game Info */}
                <div className="text-end ms-4">
                  <p className="text-info fw-bold mb-1" style={{ fontSize: '0.9rem' }}>{room.timeControl}</p>
                  <p className="text-white-50 mb-0" style={{ fontSize: '0.85rem' }}>👁️ {room.spectators} watching</p>
                  <button className="btn btn-sm btn-outline-light mt-2">Watch</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join Stats */}
        <div className="row w-100 mt-5" style={{ maxWidth: '1000px' }}>
          <div className="col-md-4 mb-3">
            <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h5 className="text-white-50 mb-2">Active Games</h5>
              <h2 className="text-success fw-bold">{activeRooms.length}</h2>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h5 className="text-white-50 mb-2">Total Spectators</h5>
              <h2 className="text-info fw-bold">{activeRooms.reduce((sum, room) => sum + room.spectators, 0)}</h2>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h5 className="text-white-50 mb-2">Avg Rating</h5>
              <h2 className="text-warning fw-bold">2,380</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ActiveRooms;
