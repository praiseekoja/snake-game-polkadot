'use client'

import React, { useRef, useEffect, useState, useCallback } from 'react'
import { usePolkadot } from '@/contexts/PolkadotContext'
import { useGameOver } from '@/contexts/GameOverContext'

// Game constants
const GRID_SIZE = 20
const CELL_SIZE = 20
const INITIAL_SNAKE_LENGTH = 3
const INITIAL_SPEED = 150
const SPEED_INCREMENT = 5

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'
type Position = { x: number; y: number }

interface SnakeGameProps {}

const SnakeGame: React.FC<SnakeGameProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const gameLoopRef = useRef<number | null>(null)
  const lastUpdateRef = useRef<number>(0)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)

  const { isConnected, submitScore } = usePolkadot()
  const { showGameOver } = useGameOver()

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'paused' | 'over'>('idle')
  const [snake, setSnake] = useState<Position[]>([])
  const [direction, setDirection] = useState<Direction>('RIGHT')
  const [nextDirection, setNextDirection] = useState<Direction>('RIGHT')
  const [food, setFood] = useState<Position>({ x: 10, y: 10 })
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [speed, setSpeed] = useState(INITIAL_SPEED)

  // Load high score from localStorage
  useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined') return
    
    const savedHighScore = localStorage.getItem('snakeHighScore')
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10))
    }
  }, [])

  // Initialize snake
  const initializeGame = useCallback(() => {
    const initialSnake: Position[] = []
    for (let i = 0; i < INITIAL_SNAKE_LENGTH; i++) {
      initialSnake.push({ x: INITIAL_SNAKE_LENGTH - i, y: Math.floor(GRID_SIZE / 2) })
    }
    setSnake(initialSnake)
    setDirection('RIGHT')
    setNextDirection('RIGHT')
    setFood(generateFood(initialSnake))
    setScore(0)
    setSpeed(INITIAL_SPEED)
  }, [])

  // Generate random food position
  const generateFood = (currentSnake: Position[]): Position => {
    let newFood: Position
    let isOnSnake: boolean

    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      }
      isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)
    } while (isOnSnake)

    return newFood
  }

  // Start game
  const startGame = useCallback(() => {
    initializeGame()
    setGameState('playing')
  }, [initializeGame])

  // Pause/Resume game
  const togglePause = useCallback(() => {
    if (gameState === 'playing') {
      setGameState('paused')
    } else if (gameState === 'paused') {
      setGameState('playing')
    }
  }, [gameState])

  // Handle game over
  const handleGameOver = useCallback(async () => {
    setGameState('over')

    // Update high score
    if (score > highScore) {
      setHighScore(score)
      if (typeof window !== 'undefined') {
        localStorage.setItem('snakeHighScore', score.toString())
      }
    }

    // Submit score to blockchain if connected
    if (isConnected) {
      const submitted = await submitScore(score)
      showGameOver(score, highScore, submitted)
    } else {
      showGameOver(score, highScore, false)
    }
  }, [score, highScore, isConnected, submitScore, showGameOver])

  // Move snake
  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const newSnake = [...prevSnake]
      const head = { ...newSnake[0] }

      // Update direction
      setDirection(nextDirection)

      // Move head in current direction
      switch (nextDirection) {
        case 'UP':
          head.y -= 1
          break
        case 'DOWN':
          head.y += 1
          break
        case 'LEFT':
          head.x -= 1
          break
        case 'RIGHT':
          head.x += 1
          break
      }

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        handleGameOver()
        return prevSnake
      }

      // Check self collision
      if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        handleGameOver()
        return prevSnake
      }

      // Add new head
      newSnake.unshift(head)

      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        setScore(prev => prev + 10)
        setFood(generateFood(newSnake))
        // Increase speed slightly
        setSpeed(prev => Math.max(50, prev - SPEED_INCREMENT))
      } else {
        // Remove tail if no food eaten
        newSnake.pop()
      }

      return newSnake
    })
  }, [nextDirection, food, handleGameOver])

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameState === 'idle' && (e.key.startsWith('Arrow') || e.key === ' ')) {
        startGame()
        return
      }

      if (gameState === 'over' && e.key === ' ') {
        startGame()
        return
      }

      if (e.key === ' ' || e.key === 'Escape') {
        togglePause()
        return
      }

      if (gameState !== 'playing') return

      let newDirection: Direction | null = null

      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') newDirection = 'UP'
          break
        case 'ArrowDown':
          if (direction !== 'UP') newDirection = 'DOWN'
          break
        case 'ArrowLeft':
          if (direction !== 'RIGHT') newDirection = 'LEFT'
          break
        case 'ArrowRight':
          if (direction !== 'LEFT') newDirection = 'RIGHT'
          break
      }

      if (newDirection) {
        e.preventDefault()
        setNextDirection(newDirection)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [gameState, direction, startGame, togglePause])

  // Handle touch input for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return

    const touch = e.changedTouches[0]
    const deltaX = touch.clientX - touchStartRef.current.x
    const deltaY = touch.clientY - touchStartRef.current.y

    // Determine swipe direction
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      // Horizontal swipe
      if (deltaX > 30 && direction !== 'LEFT') {
        setNextDirection('RIGHT')
      } else if (deltaX < -30 && direction !== 'RIGHT') {
        setNextDirection('LEFT')
      }
    } else {
      // Vertical swipe
      if (deltaY > 30 && direction !== 'UP') {
        setNextDirection('DOWN')
      } else if (deltaY < -30 && direction !== 'DOWN') {
        setNextDirection('UP')
      }
    }

    touchStartRef.current = null
  }

  // Handle tap to start/pause
  const handleCanvasClick = () => {
    if (gameState === 'idle') {
      startGame()
    } else if (gameState === 'playing' || gameState === 'paused') {
      togglePause()
    } else if (gameState === 'over') {
      startGame()
    }
  }

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current)
        gameLoopRef.current = null
      }
      return
    }

    const gameLoop = (timestamp: number) => {
      if (timestamp - lastUpdateRef.current > speed) {
        moveSnake()
        lastUpdateRef.current = timestamp
      }
      gameLoopRef.current = requestAnimationFrame(gameLoop)
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop)

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current)
      }
    }
  }, [gameState, speed, moveSnake])

  // Render game
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = '#0a0e27'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw grid
    ctx.strokeStyle = '#1a1e37'
    ctx.lineWidth = 1
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath()
      ctx.moveTo(i * CELL_SIZE, 0)
      ctx.lineTo(i * CELL_SIZE, GRID_SIZE * CELL_SIZE)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(0, i * CELL_SIZE)
      ctx.lineTo(GRID_SIZE * CELL_SIZE, i * CELL_SIZE)
      ctx.stroke()
    }

    // Draw food
    ctx.fillStyle = '#ff006e'
    ctx.shadowBlur = 10
    ctx.shadowColor = '#ff006e'
    ctx.fillRect(food.x * CELL_SIZE + 2, food.y * CELL_SIZE + 2, CELL_SIZE - 4, CELL_SIZE - 4)
    ctx.shadowBlur = 0

    // Draw snake
    snake.forEach((segment, index) => {
      if (index === 0) {
        // Head
        ctx.fillStyle = '#00ff41'
        ctx.shadowBlur = 15
        ctx.shadowColor = '#00ff41'
      } else {
        // Body
        ctx.fillStyle = '#00d935'
        ctx.shadowBlur = 5
        ctx.shadowColor = '#00d935'
      }
      ctx.fillRect(segment.x * CELL_SIZE + 1, segment.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2)
      ctx.shadowBlur = 0
    })

    // Draw game state overlay
    if (gameState !== 'playing') {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = '#00ff41'
      ctx.font = 'bold 16px monospace'
      ctx.textAlign = 'center'

      if (gameState === 'idle') {
        ctx.fillText('PRESS ARROW KEY', canvas.width / 2, canvas.height / 2 - 20)
        ctx.fillText('OR TAP TO START', canvas.width / 2, canvas.height / 2 + 10)
      } else if (gameState === 'paused') {
        ctx.fillText('PAUSED', canvas.width / 2, canvas.height / 2 - 10)
        ctx.font = '12px monospace'
        ctx.fillText('Press SPACE or TAP to resume', canvas.width / 2, canvas.height / 2 + 20)
      }
    }
  }, [snake, food, gameState])

  return (
    <div className="game-container">
      {/* Score Display */}
      <div className="flex justify-between items-center mb-4 px-2">
        <div className="text-sm md:text-base">
          <span className="text-retro-green/70">SCORE:</span>{' '}
          <span className="text-retro-green font-bold text-lg md:text-xl">{score}</span>
        </div>
        <div className="text-sm md:text-base">
          <span className="text-neon-pink/70">BEST:</span>{' '}
          <span className="text-neon-pink font-bold text-lg md:text-xl">{highScore}</span>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative mx-auto" style={{ maxWidth: 'min(100%, 400px)' }}>
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className="w-full h-auto border-4 border-retro-green retro-shadow rounded cursor-pointer"
          onClick={handleCanvasClick}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        />
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        {gameState === 'idle' && (
          <button onClick={startGame} className="retro-button text-xs md:text-sm">
            START GAME
          </button>
        )}
        {gameState === 'playing' && (
          <button onClick={togglePause} className="retro-button text-xs md:text-sm">
            PAUSE
          </button>
        )}
        {gameState === 'paused' && (
          <>
            <button onClick={togglePause} className="retro-button text-xs md:text-sm">
              RESUME
            </button>
            <button onClick={startGame} className="retro-button text-xs md:text-sm">
              RESTART
            </button>
          </>
        )}
      </div>

      {/* Mobile Controls Hint */}
      <div className="mt-4 text-center text-xs text-retro-green/60 md:hidden">
        Swipe to control • Tap canvas to pause
      </div>

      {/* Desktop Controls Hint */}
      <div className="mt-4 text-center text-xs text-retro-green/60 hidden md:block">
        Arrow keys to move • Space to pause
      </div>
    </div>
  )
}

export default SnakeGame



