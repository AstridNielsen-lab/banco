import React, { useState, useEffect } from 'react';
import GameBoard from './components/GameBoard';
import PlayerPanel from './components/PlayerPanel';
import GameHeader from './components/GameHeader';
import CardModal from './components/CardModal';
import GameSetup from './components/GameSetup';
import SplashScreen from './components/SplashScreen';
import { GameProvider, useGame } from './contexts/GameContext';
import './App.css';

function GameContent() {
  const { gameState, currentPlayer } = useGame();

  if (!gameState.gameStarted) {
    return <GameSetup />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-6">
        <GameHeader />
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6">
          <div className="lg:col-span-3">
            <GameBoard />
          </div>
          
          <div className="lg:col-span-1">
            <PlayerPanel />
          </div>
        </div>
      </div>
      
      <CardModal />
    </div>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
}

export default App;