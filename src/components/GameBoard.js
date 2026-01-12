import React, { useState, useEffect, useRef } from 'react';

const GameBoard = ({ onGameOver }) => {
  const [playerPos, setPlayerPos] = useState(50); 
  const [enemies, setEnemies] = useState([]);
  const [score, setScore] = useState(0);
  const gameLoopRef = useRef();

  // Move Logic
  const moveLeft = () => setPlayerPos(p => Math.max(5, p - 8));
  const moveRight = () => setPlayerPos(p => Math.min(95, p + 8));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') moveLeft();
      if (e.key === 'ArrowRight') moveRight();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const update = () => {
      setEnemies(prev => {
        const newEnemies = prev
          .map(en => ({ ...en, top: en.top + 1.5 })) // Falling speed
          .filter(en => en.top < 105);

        // Collision Check
        newEnemies.forEach(en => {
          // If enemy is at player's height and horizontally close
          if (en.top > 85 && en.top < 92 && Math.abs(en.left - playerPos) < 7) {
            onGameOver(Math.floor(score / 10));
          }
        });
        return newEnemies;
      });

      setScore(s => s + 1);

      // Spawn new enemy
      if (Math.random() > 0.96) {
        setEnemies(prev => [...prev, { 
          left: Math.random() * 90, 
          top: -10, 
          id: Math.random() 
        }]);
      }

      gameLoopRef.current = requestAnimationFrame(update);
    };

    gameLoopRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(gameLoopRef.current);
  }, [playerPos, score, onGameOver]);

  return (
    <div className="game-screen">
      <div className="score-badge">Score: {Math.floor(score / 10)}</div>
      
      <div className="game-world">
        {/* Player */}
        <div className="player" style={{ left: `${playerPos}%` }}>
            <div className="player-eye"></div>
        </div>

        {/* Enemies */}
        {enemies.map(en => (
          <div key={en.id} className="enemy" style={{ left: `${en.left}%`, top: `${en.top}%` }} />
        ))}
      </div>

      {/* Mobile Controls */}
      <div className="controls">
        <button className="ctrl-btn" onMouseDown={moveLeft} ontouchstart={moveLeft}>LEFT</button>
        <button className="ctrl-btn" onMouseDown={moveRight} ontouchstart={moveRight}>RIGHT</button>
      </div>
    </div>
  );
};

export default GameBoard;