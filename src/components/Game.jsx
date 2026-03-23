import { useState, useEffect, useCallback, useRef } from 'react';
import './Game.css';

const GRID_SIZE = 20;
const GAME_SPEED = 80;

function Game() {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState({ x: 0, y: -1 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('snakeHighScore');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [isPaused, setIsPaused] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const gameLoopRef = useRef(null);
  const lastDirectionRef = useRef({ x: 0, y: -1 });

  const generateFood = useCallback(() => {
    let newFood;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (
      snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)
    );
    return newFood;
  }, [snake]);

  const resetGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: -1 });
    lastDirectionRef.current = { x: 0, y: -1 };
    setFood(generateFood());
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setGameStarted(true);
  }, [generateFood]);

  const startGame = useCallback(() => {
    setGameStarted(true);
  }, []);

  const checkCollision = useCallback((head, currentSnake) => {
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      return true;
    }
    for (let i = 0; i < currentSnake.length - 1; i++) {
      if (currentSnake[i].x === head.x && currentSnake[i].y === head.y) {
        return true;
      }
    }
    return false;
  }, []);

  const gameLoop = useCallback(() => {
    if (gameOver || isPaused || !gameStarted) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      if (checkCollision(newHead, prevSnake)) {
        setGameOver(true);
        if (score > highScore) {
          setHighScore(score);
          localStorage.setItem('snakeHighScore', score.toString());
        }
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(prev => prev + 1);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, gameStarted, score, highScore, checkCollision, generateFood]);

  useEffect(() => {
    if (gameStarted && !gameOver && !isPaused) {
      gameLoopRef.current = setInterval(gameLoop, GAME_SPEED);
      return () => clearInterval(gameLoopRef.current);
    }
  }, [gameLoop, gameStarted, gameOver, isPaused]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!gameStarted || gameOver) return;
      
      if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
        setIsPaused(prev => !prev);
        return;
      }

      const keyMap = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 },
        W: { x: 0, y: -1 },
        s: { x: 0, y: 1 },
        S: { x: 0, y: 1 },
        a: { x: -1, y: 0 },
        A: { x: -1, y: 0 },
        d: { x: 1, y: 0 },
        D: { x: 1, y: 0 },
      };

      const newDir = keyMap[e.key];
      if (newDir) {
        const lastDir = lastDirectionRef.current;
        if (
          (newDir.x !== 0 && lastDir.x !== -newDir.x) ||
          (newDir.y !== 0 && lastDir.y !== -newDir.y)
        ) {
          setDirection(newDir);
          lastDirectionRef.current = newDir;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStarted, gameOver]);

  const handleTouchEnd = (e, direction2) => {
    e.preventDefault();
    if (gameOver || isPaused || !gameStarted) return;
    
    const newDir = direction2;
    const lastDir = lastDirectionRef.current;
    if (
      (newDir.x !== 0 && lastDir.x !== -newDir.x) ||
      (newDir.y !== 0 && lastDir.y !== -newDir.y)
    ) {
      setDirection(newDir);
      lastDirectionRef.current = newDir;
    }
  };

  const getCellClass = (x, y) => {
    const isSnakeHead = snake[0].x === x && snake[0].y === y;
    const isSnake = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
    const isFood = food.x === x && food.y === y;
    
    let classes = 'cell';
    if (isSnakeHead) classes += ' snake-head';
    else if (isSnake) classes += ' snake';
    if (isFood) classes += ' food';
    
    return classes;
  };

  return (
    <div className="game-container">
      <div className="header">
        <div className="score-display">
          <span className="score-label">SCORE</span>
          <span className="score-value">{score}</span>
        </div>
        <div className="score-display">
          <span className="score-label">BEST</span>
          <span className="score-value best">{highScore}</span>
        </div>
      </div>

      <div className="game-board">
        {Array.from({ length: GRID_SIZE }).map((_, y) =>
          Array.from({ length: GRID_SIZE }).map((_, x) => (
            <div key={`${x}-${y}`} className={getCellClass(x, y)} />
          ))
        )}
        
        {!gameStarted && (
          <div className="start-overlay">
            <div className="overlay-content">
              <h2>SNAKE GAME</h2>
              <button onClick={startGame} className="start-btn">
                START
              </button>
              <p className="hint">Use arrow keys or WASD</p>
            </div>
          </div>
        )}

        {gameOver && (
          <div className="game-over-overlay">
            <div className="overlay-content">
              <h2>GAME OVER</h2>
              <p className="final-score">Score: {score}</p>
              <button onClick={resetGame} className="start-btn">
                PLAY AGAIN
              </button>
            </div>
          </div>
        )}

        {isPaused && !gameOver && gameStarted && (
          <div className="pause-overlay">
            <div className="overlay-content">
              <h2>PAUSED</h2>
              <button onClick={() => setIsPaused(false)} className="start-btn">
                RESUME
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mobile-controls">
        <div className="mobile-row">
          <button 
            className="mobile-btn"
            onTouchStart={(e) => e.preventDefault()}
            onTouchEnd={(e) => handleTouchEnd(e, { x: 0, y: -1 })}
          >
            ▲
          </button>
        </div>
        <div className="mobile-row">
          <button 
            className="mobile-btn"
            onTouchStart={(e) => e.preventDefault()}
            onTouchEnd={(e) => handleTouchEnd(e, { x: -1, y: 0 })}
          >
            ◀
          </button>
          <button 
            className="mobile-btn"
            onTouchStart={(e) => e.preventDefault()}
            onTouchEnd={(e) => handleTouchEnd(e, { x: 0, y: 1 })}
          >
            ▼
          </button>
          <button 
            className="mobile-btn"
            onTouchStart={(e) => e.preventDefault()}
            onTouchEnd={(e) => handleTouchEnd(e, { x: 1, y: 0 })}
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
}

export default Game;
