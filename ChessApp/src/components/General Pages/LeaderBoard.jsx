import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

function LeaderBoard() {
  const { goToWelcome } = useContext(AuthContext);

  const topPlayers = [
    { rank: 1, name: 'GrandMaster Alex', rating: 2850, wins: 342, losses: 28 },
    { rank: 2, name: 'ChessKing Magnus', rating: 2780, wins: 298, losses: 35 },
    { rank: 3, name: 'ProPlayer Sofia', rating: 2650, wins: 267, losses: 42 },
    { rank: 4, name: 'StrategicMind John', rating: 2580, wins: 245, losses: 48 },
    { rank: 5, name: 'TacticalGenius Emma', rating: 2520, wins: 223, losses: 54 },
    { rank: 6, name: 'BoardMaster David', rating: 2450, wins: 198, losses: 61 },
    { rank: 7, name: 'PawnPusher Mike', rating: 2380, wins: 176, losses: 68 },
    { rank: 8, name: 'CheckmateQueen Lisa', rating: 2310, wins: 154, losses: 75 },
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
            <span className="fw-bold fs-5 text-white">LeaderBoard</span>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-grow-1 d-flex flex-column align-items-center px-5 py-5" style={{ overflowY: 'auto' }}>
        <h1 className="text-white fw-bold mb-2">Top Players</h1>
        <p className="text-white-50 mb-5">Best Chess Players on the Platform</p>

        {/* LeaderBoard Table */}
        <div className="w-100" style={{ maxWidth: '900px' }}>
          <div className="table-responsive bg-dark bg-opacity-50" style={{ borderRadius: '12px', padding: '20px', backdropFilter: 'blur(10px)' }}>
            <table className="table table-dark table-hover mb-0">
              <thead>
                <tr className="border-bottom border-secondary">
                  <th className="text-white fw-bold" style={{ width: '10%' }}>Rank</th>
                  <th className="text-white fw-bold" style={{ width: '40%' }}>Player Name</th>
                  <th className="text-white fw-bold" style={{ width: '15%' }}>Rating</th>
                  <th className="text-white fw-bold" style={{ width: '15%' }}>Wins</th>
                  <th className="text-white fw-bold" style={{ width: '20%' }}>Losses</th>
                </tr>
              </thead>
              <tbody>
                {topPlayers.map((player) => (
                  <tr key={player.rank} style={{ cursor: 'pointer' }} className="table-hover-custom">
                    <td className="text-white fw-bold">
                      {player.rank === 1 ? '🥇' : player.rank === 2 ? '🥈' : player.rank === 3 ? '🥉' : player.rank}
                    </td>
                    <td className="text-white">{player.name}</td>
                    <td className="text-info fw-bold">{player.rating}</td>
                    <td className="text-success fw-bold">{player.wins}</td>
                    <td className="text-danger fw-bold">{player.losses}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats Card */}
        <div className="row w-100 mt-5" style={{ maxWidth: '900px' }}>
          <div className="col-md-3 mb-3">
            <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h5 className="text-white-50 mb-2">Total Players</h5>
              <h2 className="text-success fw-bold">2,450</h2>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h5 className="text-white-50 mb-2">Games Today</h5>
              <h2 className="text-info fw-bold">1,245</h2>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h5 className="text-white-50 mb-2">Avg Rating</h5>
              <h2 className="text-warning fw-bold">1,850</h2>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="bg-dark bg-opacity-50 text-center p-4" style={{ borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h5 className="text-white-50 mb-2">New This Week</h5>
              <h2 className="text-primary fw-bold">342</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeaderBoard;
