import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Terminal, RotateCcw, Skull } from 'lucide-react';

type Point = { x: number; y: number };

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };
const GAME_SPEED = 60;

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  let isOccupied = true;
  while (isOccupied) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    // eslint-disable-next-line no-loop-func
    isOccupied = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
  }
  return newFood!;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);

  const directionRef = useRef(direction);
  const nextDirectionRef = useRef(direction);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirectionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
    setIsPaused(false);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
      e.preventDefault();
    }

    if (e.key === ' ' && hasStarted && !gameOver) {
      setIsPaused(p => !p);
      return;
    }

    if (!hasStarted || isPaused || gameOver) return;

    const currentDir = nextDirectionRef.current;
    
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (currentDir.y !== 1) nextDirectionRef.current = { x: 0, y: -1 };
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (currentDir.y !== -1) nextDirectionRef.current = { x: 0, y: 1 };
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (currentDir.x !== 1) nextDirectionRef.current = { x: -1, y: 0 };
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (currentDir.x !== -1) nextDirectionRef.current = { x: 1, y: 0 };
        break;
    }
  }, [hasStarted, isPaused, gameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (!hasStarted || isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDir = nextDirectionRef.current;
        setDirection(currentDir);

        const newHead = {
          x: head.x + currentDir.x,
          y: head.y + currentDir.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          handleGameOver();
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          handleGameOver();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 16); // Hex-like score increment
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [hasStarted, isPaused, gameOver, food]);

  const handleGameOver = () => {
    setGameOver(true);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl font-sys">
      <div className="w-full flex justify-between items-end mb-4 px-2 border-b-2 border-cyan pb-2">
        <div className="flex flex-col">
          <span className="text-sm text-cyan uppercase tracking-widest mb-1">DATA_COLLECTED</span>
          <span 
            className="text-5xl md:text-6xl font-pixel text-magenta glitch-text leading-none"
            data-text={`0x${score.toString(16).padStart(4, '0').toUpperCase()}`}
          >
            0x{score.toString(16).padStart(4, '0').toUpperCase()}
          </span>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-sm text-gray-400 uppercase tracking-widest flex items-center gap-2 mb-1">
            <Terminal className="w-4 h-4 text-cyan" /> MAX_OVERFLOW
          </span>
          <span className="text-3xl md:text-4xl font-pixel text-cyan opacity-80 leading-none">
            0x{highScore.toString(16).padStart(4, '0').toUpperCase()}
          </span>
        </div>
      </div>

      <div className="relative w-full aspect-square max-w-[500px] bg-dark border-glitch overflow-hidden p-1">
        <div 
          className="w-full h-full grid"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const snakeIndex = snake.findIndex(segment => segment.x === x && segment.y === y);
            const isSnakeHead = snakeIndex === 0;
            const isSnakeBody = snakeIndex > 0;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-full h-full ${
                  isSnakeHead ? 'bg-magenta z-10' :
                  isSnakeBody ? 'bg-cyan opacity-80' :
                  isFood ? 'bg-white animate-ping' :
                  'bg-transparent'
                }`}
                style={isSnakeBody ? {
                  transform: Math.random() > 0.8 ? 'translate(1px, -1px)' : 'none' // Jitter effect
                } : {}}
              />
            );
          })}
        </div>

        {!hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-dark/90 flex flex-col items-center justify-center z-20 border-4 border-magenta m-4">
            <Terminal className="w-16 h-16 text-cyan mb-4 animate-pulse" />
            <h2 className="text-3xl font-pixel text-magenta mb-6 text-center glitch-text" data-text="EXECUTE_SNAKE.EXE">EXECUTE_SNAKE.EXE</h2>
            <button 
              onClick={resetGame}
              className="px-8 py-3 bg-cyan text-dark font-pixel text-xl hover:bg-white hover:text-dark transition-none uppercase tracking-widest border-2 border-transparent hover:border-magenta"
            >
              INITIALIZE SEQUENCE
            </button>
            <p className="mt-6 text-cyan text-sm flex items-center gap-2 font-sys">
              INPUT: <kbd className="bg-magenta text-dark px-2 py-1">ARROWS</kbd> OR <kbd className="bg-magenta text-dark px-2 py-1">WASD</kbd>
            </p>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-dark/95 flex flex-col items-center justify-center z-20 border-4 border-cyan m-4 tear">
            <Skull className="w-20 h-20 text-magenta mb-4" />
            <h2 className="text-4xl font-pixel text-magenta mb-2 glitch-text" data-text="FATAL EXCEPTION">FATAL EXCEPTION</h2>
            <p className="text-xl text-cyan mb-8 font-sys">MEMORY DUMP: 0x{score.toString(16).padStart(4, '0').toUpperCase()}</p>
            <button 
              onClick={resetGame}
              className="px-8 py-3 bg-magenta text-dark font-pixel text-xl hover:bg-cyan transition-none uppercase tracking-widest flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" /> REBOOT_SYS
            </button>
          </div>
        )}

        {isPaused && hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-dark/80 flex flex-col items-center justify-center z-20">
            <h2 className="text-4xl font-pixel text-cyan tracking-widest bg-magenta text-dark px-4 py-2">PROCESS_HALTED</h2>
            <p className="mt-4 text-white font-sys animate-pulse">AWAITING [SPACE] TO RESUME</p>
          </div>
        )}
      </div>
    </div>
  );
}
