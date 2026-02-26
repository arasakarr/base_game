import { useState, useEffect } from 'react';
import './App.css';
import { Player, GameState } from './types';
import CheckInService from './services/checkInService';
import LeaderboardService from './services/leaderboardService';

function App() {
  const [gameState, setGameState] = useState<GameState>({
    screen: 'menu',
    score: 0,
    multiplier: 1,
    checkins: 0,
    lastCheckinDate: null,
    leaderboard: LeaderboardService.getLeaderboard(),
  });

  // Calculate time until next check-in opportunity (midnight UTC)
  const getNextMidnightUTC = (): Date => {
    const now = new Date();
    const utcHours = now.getUTCHours();
    const utcMinutes = now.getUTCMinutes();
    const utcSeconds = now.getUTCSeconds();
    
    // Calculate milliseconds until next midnight UTC
    const msSinceMidnight = (utcHours * 3600 + utcMinutes * 60 + utcSeconds) * 1000;
    const msPerDay = 24 * 60 * 60 * 1000;
    const msUntilNextMidnight = msPerDay - msSinceMidnight;
    
    const nextMidnight = new Date(now.getTime() + msUntilNextMidnight);
    return nextMidnight;
  };

  // Timer state for check-in countdown
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const nextMidnight = getNextMidnightUTC();
      const diff = nextMidnight.getTime() - now.getTime();
      
      if (diff > 0) {
        setTimeLeft(Math.max(0, Math.floor(diff / 1000)));
      }
    };

    updateTimer();
    const timerId = setInterval(updateTimer, 1000);
    return () => clearInterval(timerId);
  }, []);

  // Format time for display (HH:MM:SS)
  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle tap action
  const handleTap = () => {
    if (gameState.screen === 'tapping') {
      const newScore = gameState.score + gameState.multiplier;
      setGameState(prev => ({
        ...prev,
        score: newScore
      }));
      
      // Update leaderboard if needed
      setGameState(prev => ({
        ...prev,
        leaderboard: LeaderboardService.updateLeaderboard('Current Player', newScore)
      }));
    }
  };

  // Handle check-in action
  const handleCheckin = async () => {
    // Process the check-in using the service
    const checkInData = CheckInService.processCheckIn('current_user_id');
    
    // Update game state with new check-in data
    setGameState(prev => ({
      ...prev,
      checkins: checkInData.checkins,
      multiplier: checkInData.multiplier,
      lastCheckinDate: checkInData.lastCheckinDate
    }));

    // Simulate on-chain transaction
    const success = await CheckInService.simulateOnChainTransaction('current_user_id');
    if (success) {
      console.log("Successfully processed on-chain check-in transaction");
    } else {
      console.error("Failed to process on-chain check-in transaction");
    }
  };

  // Render different screens based on game state
  const renderScreen = () => {
    switch (gameState.screen) {
      case 'menu':
        return (
          <div className="menu-screen">
            <h1>Rabbit Tap Game</h1>
            <div className="menu-buttons">
              <button className="menu-btn" onClick={() => setGameState(prev => ({...prev, screen: 'leaderboard'}))}>
                Leaderboard
              </button>
              <button className="menu-btn" onClick={() => setGameState(prev => ({...prev, screen: 'checkin'}))}>
                Daily Check-in
              </button>
              <button className="menu-btn" onClick={() => setGameState(prev => ({...prev, screen: 'tapping'}))}>
                Start Tapping
              </button>
            </div>
          </div>
        );
      
      case 'tapping':
        return (
          <div className="tapping-screen">
            <div className="score-display">Score: {gameState.score}</div>
            <div className="multiplier-display">Multiplier: {gameState.multiplier.toFixed(1)}x</div>
            <div className="rabbit-container" onClick={handleTap}>
              <div className="angry-rabbit">🐰</div>
            </div>
            <button className="back-btn" onClick={() => setGameState(prev => ({...prev, screen: 'menu'}))}>
              Back to Menu
            </button>
          </div>
        );
      
      case 'leaderboard':
        return (
          <div className="leaderboard-screen">
            <h2>Leaderboard</h2>
            <div className="leaderboard-list">
              {gameState.leaderboard
                .sort((a, b) => b.score - a.score)
                .map((player, index) => (
                  <div key={player.id} className="leaderboard-item">
                    <span className="rank">{index + 1}.</span>
                    <span className="player-name">{player.name}</span>
                    <span className="player-score">{player.score}</span>
                  </div>
                ))}
            </div>
            <button className="back-btn" onClick={() => setGameState(prev => ({...prev, screen: 'menu'}))}>
              Back to Menu
            </button>
          </div>
        );
      
      case 'checkin':
        return (
          <div className="checkin-screen">
            <h2>Daily Check-in</h2>
            <div className="checkin-info">
              <p>Current streak: {gameState.checkins} days</p>
              <p>Current multiplier: {gameState.multiplier.toFixed(1)}x</p>
              <p>Next check-in in: {formatTime(timeLeft)}</p>
            </div>
            <button 
              className="checkin-btn" 
              onClick={handleCheckin}
              disabled={timeLeft === 0 && gameState.lastCheckinDate !== new Date().toISOString().split('T')[0]}
            >
              {gameState.lastCheckinDate === new Date().toISOString().split('T')[0] ? 'Already Checked In Today' : 'Check In Now'}
            </button>
            <button className="back-btn" onClick={() => setGameState(prev => ({...prev, screen: 'menu'}))}>
              Back to Menu
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
    </div>
  );
}

export default App;
