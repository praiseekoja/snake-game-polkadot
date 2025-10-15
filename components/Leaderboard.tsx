'use client'

import React, { useEffect, useState } from 'react'
import { usePolkadot } from '@/contexts/PolkadotContext'
import type { LeaderboardEntry } from '@/contexts/PolkadotContext'

const Leaderboard: React.FC = () => {
  const { fetchLeaderboard } = usePolkadot()
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLeaderboard()
    // Refresh leaderboard every 30 seconds
    const interval = setInterval(loadLeaderboard, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadLeaderboard = async () => {
    try {
      const data = await fetchLeaderboard()
      setLeaderboard(data)
    } catch (err) {
      console.error('Failed to load leaderboard:', err)
    } finally {
      setLoading(false)
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 8)}...${address.slice(-6)}`
  }

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 0:
        return 'text-yellow-400'
      case 1:
        return 'text-gray-300'
      case 2:
        return 'text-orange-400'
      default:
        return 'text-retro-green'
    }
  }

  const getRankEmoji = (rank: number) => {
    switch (rank) {
      case 0:
        return '🥇'
      case 1:
        return '🥈'
      case 2:
        return '🥉'
      default:
        return `${rank + 1}.`
    }
  }

  return (
    <div className="bg-retro-dark/50 p-4 md:p-6 border-4 border-retro-green retro-shadow rounded-lg h-fit">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg md:text-xl font-retro text-retro-green">LEADERBOARD</h2>
        <button
          onClick={loadLeaderboard}
          className="text-xs px-3 py-1 border-2 border-retro-green/50 text-retro-green hover:bg-retro-green hover:text-retro-dark transition-colors rounded"
          disabled={loading}
        >
          {loading ? '...' : '↻'}
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8 text-retro-green/50">
          <div className="animate-pulse">Loading...</div>
        </div>
      ) : leaderboard.length === 0 ? (
        <div className="text-center py-8 text-retro-green/50 text-sm">
          <p>No scores yet!</p>
          <p className="mt-2">Be the first to play!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {leaderboard.map((entry, index) => (
            <div
              key={`${entry.address}-${index}`}
              className={`flex items-center justify-between p-3 border-2 rounded transition-all ${
                index < 3
                  ? 'border-retro-green bg-retro-green/5'
                  : 'border-retro-green/30 bg-retro-dark/30'
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className={`text-lg md:text-xl font-bold ${getRankColor(index)} w-8 flex-shrink-0`}>
                  {getRankEmoji(index)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs md:text-sm text-retro-green/70 truncate">
                    {formatAddress(entry.address)}
                  </div>
                </div>
              </div>
              <div className={`text-lg md:text-xl font-bold ${getRankColor(index)} flex-shrink-0 ml-2`}>
                {entry.score}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 pt-4 border-t-2 border-retro-green/30">
        <div className="text-xs text-retro-green/60 text-center">
          Top 10 players earn weekly $SNAKE rewards
        </div>
      </div>
    </div>
  )
}

export default Leaderboard



