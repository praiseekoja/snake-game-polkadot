'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

interface GameOverContextType {
  isGameOverModalOpen: boolean
  gameOverData: {
    score: number
    highScore: number
    isNewHighScore: boolean
    submittedToChain: boolean
  } | null
  showGameOver: (score: number, highScore: number, submittedToChain: boolean) => void
  closeGameOver: () => void
}

const GameOverContext = createContext<GameOverContextType | undefined>(undefined)

export const useGameOver = () => {
  const context = useContext(GameOverContext)
  if (!context) {
    throw new Error('useGameOver must be used within GameOverProvider')
  }
  return context
}

interface GameOverProviderProps {
  children: ReactNode
}

export const GameOverProvider: React.FC<GameOverProviderProps> = ({ children }) => {
  const [isGameOverModalOpen, setIsGameOverModalOpen] = useState(false)
  const [gameOverData, setGameOverData] = useState<GameOverContextType['gameOverData']>(null)

  const showGameOver = (score: number, highScore: number, submittedToChain: boolean) => {
    const isNewHighScore = score > highScore
    setGameOverData({
      score,
      highScore: isNewHighScore ? score : highScore,
      isNewHighScore,
      submittedToChain,
    })
    setIsGameOverModalOpen(true)
  }

  const closeGameOver = () => {
    setIsGameOverModalOpen(false)
    setTimeout(() => setGameOverData(null), 300) // Wait for animation
  }

  return (
    <GameOverContext.Provider
      value={{
        isGameOverModalOpen,
        gameOverData,
        showGameOver,
        closeGameOver,
      }}
    >
      {children}
    </GameOverContext.Provider>
  )
}



