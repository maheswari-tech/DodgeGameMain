import React, { useState } from 'react';

import GameBoard from './components/GameBoard';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('START'); 
  const [score, setScore] = useState(0);

  return (
    <div className="game-container">
      {gameState === 'START' && (
        <div className="overlay">
          <h1 className="title">CRAZY DODGER</h1>
          <button className="menu-btn" onClick={() => setGameState('PLAYING')}>
            PLAY NOW
          </button>
          <p className="hint">Use Arrow Keys or Buttons to move</p>
        </div>
      )}
      
      {gameState === 'PLAYING' && (
        <GameBoard onGameOver={(finalScore) => {
          setScore(finalScore);
          setGameState('GAMEOVER');
        }} />
      )}

      {gameState === 'GAMEOVER' && (
        <div className="overlay">
          <h1 className="title">GAME OVER</h1>
          <div className="final-score">Score: {score}</div>
          <button className="menu-btn" onClick={() => setGameState('PLAYING')}>
            TRY AGAIN
          </button>
        </div>
      )}
    </div>
  );
}

export default App;