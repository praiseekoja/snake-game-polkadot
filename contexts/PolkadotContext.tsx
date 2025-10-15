'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { web3Accounts, web3Enable, web3FromAddress } from '@polkadot/extension-dapp'
import { ApiPromise, WsProvider } from '@polkadot/api'
import { InjectedAccountWithMeta } from '@polkadot/extension-inject/types'

interface PolkadotContextType {
  api: ApiPromise | null
  accounts: InjectedAccountWithMeta[]
  selectedAccount: InjectedAccountWithMeta | null
  isConnecting: boolean
  isConnected: boolean
  error: string | null
  connectWallet: () => Promise<void>
  disconnectWallet: () => void
  selectAccount: (account: InjectedAccountWithMeta) => void
  submitScore: (score: number) => Promise<boolean>
  fetchLeaderboard: () => Promise<LeaderboardEntry[]>
}

export interface LeaderboardEntry {
  address: string
  score: number
  timestamp: number
}

const PolkadotContext = createContext<PolkadotContextType | undefined>(undefined)

export const usePolkadot = () => {
  const context = useContext(PolkadotContext)
  if (!context) {
    throw new Error('usePolkadot must be used within PolkadotProvider')
  }
  return context
}

interface PolkadotProviderProps {
  children: ReactNode
}

export const PolkadotProvider: React.FC<PolkadotProviderProps> = ({ children }) => {
  const [api, setApi] = useState<ApiPromise | null>(null)
  const [accounts, setAccounts] = useState<InjectedAccountWithMeta[]>([])
  const [selectedAccount, setSelectedAccount] = useState<InjectedAccountWithMeta | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Initialize API connection (using local development node or testnet)
  useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined') return

    const initApi = async () => {
      try {
        // For development, we'll use a local node or testnet
        // You can change this to your Substrate node endpoint
        const wsProvider = new WsProvider('ws://127.0.0.1:9944')
        const api = await ApiPromise.create({ provider: wsProvider })
        setApi(api)
      } catch (err) {
        console.log('API connection failed (expected in development):', err)
        // In development, we'll allow the app to run without blockchain connection
        setError('Blockchain connection not available (development mode)')
      }
    }

    initApi()

    return () => {
      if (api) {
        api.disconnect()
      }
    }
  }, [])

  const connectWallet = async () => {
    setIsConnecting(true)
    setError(null)

    try {
      // Request access to Polkadot extension
      const extensions = await web3Enable('SnakeChain')

      if (extensions.length === 0) {
        throw new Error('Please install Polkadot.js extension')
      }

      // Get all accounts from extension
      const allAccounts = await web3Accounts()

      if (allAccounts.length === 0) {
        throw new Error('No accounts found. Please create an account in Polkadot.js extension')
      }

      setAccounts(allAccounts)
      setSelectedAccount(allAccounts[0])
      setIsConnected(true)

      // Store connection in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('walletConnected', 'true')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to connect wallet')
      console.error('Wallet connection error:', err)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setAccounts([])
    setSelectedAccount(null)
    setIsConnected(false)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('walletConnected')
    }
  }

  const selectAccount = (account: InjectedAccountWithMeta) => {
    setSelectedAccount(account)
  }

  const submitScore = async (score: number): Promise<boolean> => {
    if (!api || !selectedAccount) {
      console.log('Cannot submit score: API or account not available')
      // In development mode, simulate successful submission
      return simulateScoreSubmission(score)
    }

    try {
      // Get the injector for signing
      const injector = await web3FromAddress(selectedAccount.address)

      // Here you would call your smart contract's submit_score function
      // This is a placeholder for the actual implementation
      console.log('Submitting score to blockchain:', {
        address: selectedAccount.address,
        score: score,
      })

      // For now, simulate the transaction
      return simulateScoreSubmission(score)

      // Actual implementation would look like:
      // const tx = api.tx.snakeGame.submitScore(score)
      // await tx.signAndSend(selectedAccount.address, { signer: injector.signer })
      // return true
    } catch (err) {
      console.error('Score submission error:', err)
      return false
    }
  }

  const fetchLeaderboard = async (): Promise<LeaderboardEntry[]> => {
    if (!api) {
      // Return mock data for development
      return getMockLeaderboard()
    }

    try {
      // Here you would query your smart contract's leaderboard
      // This is a placeholder for the actual implementation
      return getMockLeaderboard()

      // Actual implementation would look like:
      // const leaderboard = await api.query.snakeGame.leaderboard()
      // return leaderboard.toJSON() as LeaderboardEntry[]
    } catch (err) {
      console.error('Leaderboard fetch error:', err)
      return []
    }
  }

  // Helper function to simulate score submission in development
  const simulateScoreSubmission = (score: number): boolean => {
    // Only run in browser
    if (typeof window === 'undefined') return false
    
    try {
      const scores = JSON.parse(localStorage.getItem('snakeScores') || '[]')
      scores.push({
        address: selectedAccount?.address || 'unknown',
        score: score,
        timestamp: Date.now(),
      })
      // Keep only last 100 scores
      if (scores.length > 100) {
        scores.splice(0, scores.length - 100)
      }
      localStorage.setItem('snakeScores', JSON.stringify(scores))
      return true
    } catch (err) {
      console.error('Failed to save score locally:', err)
      return false
    }
  }

  // Helper function to get mock leaderboard data
  const getMockLeaderboard = (): LeaderboardEntry[] => {
    // Only run in browser
    if (typeof window === 'undefined') {
      return [
        { address: '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY', score: 250, timestamp: Date.now() },
        { address: '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty', score: 180, timestamp: Date.now() },
        { address: '5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y', score: 150, timestamp: Date.now() },
      ]
    }
    
    try {
      const scores = JSON.parse(localStorage.getItem('snakeScores') || '[]')
      
      // Group by address and keep highest score
      const scoreMap = new Map<string, LeaderboardEntry>()
      scores.forEach((entry: LeaderboardEntry) => {
        const existing = scoreMap.get(entry.address)
        if (!existing || entry.score > existing.score) {
          scoreMap.set(entry.address, entry)
        }
      })

      // Convert to array and sort by score
      const leaderboard = Array.from(scoreMap.values())
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)

      // Add some mock data if empty
      if (leaderboard.length === 0) {
        return [
          { address: '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY', score: 250, timestamp: Date.now() },
          { address: '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty', score: 180, timestamp: Date.now() },
          { address: '5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y', score: 150, timestamp: Date.now() },
          { address: '5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy', score: 120, timestamp: Date.now() },
          { address: '5HGjWAeFDfFCWPsjFQdVV2Msvz2XtMktvgocEZcCj68kUMaw', score: 100, timestamp: Date.now() },
        ]
      }

      return leaderboard
    } catch (err) {
      console.error('Failed to get leaderboard:', err)
      return []
    }
  }

  // Auto-connect on mount if previously connected
  useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined') return
    
    const wasConnected = localStorage.getItem('walletConnected')
    if (wasConnected === 'true') {
      connectWallet()
    }
  }, [])

  const value: PolkadotContextType = {
    api,
    accounts,
    selectedAccount,
    isConnecting,
    isConnected,
    error,
    connectWallet,
    disconnectWallet,
    selectAccount,
    submitScore,
    fetchLeaderboard,
  }

  return (
    <PolkadotContext.Provider value={value}>
      {children}
    </PolkadotContext.Provider>
  )
}



