'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'

// Dynamic imports to avoid SSR issues with Polkadot.js
const SnakeGame = dynamic(() => import('@/components/SnakeGame'), { ssr: false })
const WalletConnect = dynamic(() => import('@/components/WalletConnect'), { ssr: false })
const Leaderboard = dynamic(() => import('@/components/Leaderboard'), { ssr: false })
const GameOverModal = dynamic(() => import('@/components/GameOverModal'), { ssr: false })
const PolkadotProvider = dynamic(() => import('@/contexts/PolkadotContext').then(mod => ({ default: mod.PolkadotProvider })), { ssr: false })
const GameOverProvider = dynamic(() => import('@/contexts/GameOverContext').then(mod => ({ default: mod.GameOverProvider })), { ssr: false })

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-retro-darker via-retro-dark to-retro-darker flex items-center justify-center">
        <div className="text-retro-green text-xl font-retro animate-pulse">LOADING...</div>
      </div>
    )
  }

  return (
    <PolkadotProvider>
      <GameOverProvider>
        <main className="min-h-screen bg-gradient-to-b from-retro-darker via-retro-dark to-retro-darker">
        {/* Header */}
        <header className="w-full py-4 px-4 md:py-6 md:px-8 bg-retro-darker border-b-4 border-retro-green">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-retro-green flex items-center justify-center">
                <span className="text-2xl md:text-3xl">🐍</span>
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-retro text-retro-green neon-glow">
                  SNAKECHAIN
                </h1>
                <p className="text-xs md:text-sm text-retro-green/70">
                  On-Chain Gaming
                </p>
              </div>
            </div>
            <WalletConnect />
          </div>
        </header>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Game Section */}
            <div className="lg:col-span-2">
              <div className="bg-retro-dark/50 p-4 md:p-6 border-4 border-retro-green retro-shadow rounded-lg">
                <div className="mb-4">
                  <h2 className="text-lg md:text-xl font-retro text-retro-green mb-2">
                    PLAY & EARN
                  </h2>
                  <p className="text-xs md:text-sm text-retro-green/80">
                    Classic Snake with blockchain rewards. Use arrow keys or swipe to play!
                  </p>
                </div>
                <SnakeGame />
              </div>

              {/* Game Info */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-retro-dark/50 p-4 border-2 border-retro-green/50 rounded">
                  <div className="text-xs text-retro-green/70 mb-1">TOTAL PLAYERS</div>
                  <div className="text-2xl font-retro text-retro-green">1,234</div>
                </div>
                <div className="bg-retro-dark/50 p-4 border-2 border-neon-pink/50 rounded">
                  <div className="text-xs text-neon-pink/70 mb-1">TOKENS DISTRIBUTED</div>
                  <div className="text-2xl font-retro text-neon-pink">5,678</div>
                </div>
                <div className="bg-retro-dark/50 p-4 border-2 border-neon-blue/50 rounded">
                  <div className="text-xs text-neon-blue/70 mb-1">YOUR BEST</div>
                  <div className="text-2xl font-retro text-neon-blue">0</div>
                </div>
              </div>
            </div>

            {/* Leaderboard Section */}
            <div className="lg:col-span-1">
              <Leaderboard />
            </div>
          </div>

          {/* How to Play */}
          <div className="mt-8 bg-retro-dark/50 p-4 md:p-6 border-2 border-retro-green/50 rounded-lg">
            <h3 className="text-base md:text-lg font-retro text-retro-green mb-4">HOW TO PLAY</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm text-retro-green/80">
              <div>
                <span className="font-bold text-retro-green">1. Connect Wallet:</span> Use Polkadot.js extension to connect
              </div>
              <div>
                <span className="font-bold text-retro-green">2. Play Snake:</span> Use arrow keys or swipe on mobile
              </div>
              <div>
                <span className="font-bold text-retro-green">3. Submit Score:</span> Your score is recorded on-chain
              </div>
              <div>
                <span className="font-bold text-retro-green">4. Earn Rewards:</span> Top players receive $SNAKE tokens
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full py-6 px-4 mt-12 border-t-4 border-retro-green bg-retro-darker">
          <div className="max-w-7xl mx-auto text-center text-xs md:text-sm text-retro-green/60">
            <p>Built on Polkadot • Smart Contracts powered by Ink!</p>
            <p className="mt-2">© 2025 SnakeChain • Decentralized Gaming</p>
          </div>
        </footer>

        <GameOverModal />
      </main>
      </GameOverProvider>
    </PolkadotProvider>
  )
}

