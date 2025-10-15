'use client'

import React from 'react'
import { useGameOver } from '@/contexts/GameOverContext'

const GameOverModal: React.FC = () => {
  const { isGameOverModalOpen, gameOverData, closeGameOver } = useGameOver()

  if (!isGameOverModalOpen || !gameOverData) {
    return null
  }

  const { score, highScore, isNewHighScore, submittedToChain } = gameOverData

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
        onClick={closeGameOver}
      >
        {/* Modal */}
        <div
          className="bg-retro-dark border-4 border-retro-green retro-shadow rounded-lg p-6 md:p-8 max-w-md w-full animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Title */}
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-retro text-retro-green neon-glow mb-2">
              GAME OVER
            </h2>
            {isNewHighScore && (
              <div className="text-lg md:text-xl text-neon-pink neon-glow animate-pulse">
                🎉 NEW HIGH SCORE! 🎉
              </div>
            )}
          </div>

          {/* Score Display */}
          <div className="space-y-4 mb-6">
            <div className="bg-retro-darker p-4 border-2 border-retro-green/50 rounded">
              <div className="text-sm text-retro-green/70 mb-1">YOUR SCORE</div>
              <div className="text-4xl md:text-5xl font-retro text-retro-green">{score}</div>
            </div>

            <div className="bg-retro-darker p-4 border-2 border-neon-pink/50 rounded">
              <div className="text-sm text-neon-pink/70 mb-1">HIGH SCORE</div>
              <div className="text-3xl md:text-4xl font-retro text-neon-pink">{highScore}</div>
            </div>
          </div>

          {/* Blockchain Status */}
          <div className="mb-6 p-4 bg-retro-darker border-2 border-retro-green/30 rounded">
            <div className="flex items-center gap-2 text-sm">
              {submittedToChain ? (
                <>
                  <span className="text-green-400 text-lg">✓</span>
                  <span className="text-retro-green">Score submitted to blockchain</span>
                </>
              ) : (
                <>
                  <span className="text-yellow-400 text-lg">⚠</span>
                  <span className="text-retro-green/70">Connect wallet to submit scores</span>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <button
              onClick={closeGameOver}
              className="retro-button w-full"
            >
              PLAY AGAIN
            </button>
            <button
              onClick={closeGameOver}
              className="w-full px-6 py-3 border-2 border-retro-green/50 text-retro-green hover:bg-retro-green/10 transition-colors rounded"
            >
              CLOSE
            </button>
          </div>

          {/* Share prompt */}
          <div className="mt-4 text-center text-xs text-retro-green/50">
            Press ESC or click outside to close
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scale-in {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </>
  )
}

export default GameOverModal



