'use client'

import React, { useState } from 'react'
import { usePolkadot } from '@/contexts/PolkadotContext'

const WalletConnect: React.FC = () => {
  const {
    accounts,
    selectedAccount,
    isConnecting,
    isConnected,
    error,
    connectWallet,
    disconnectWallet,
    selectAccount,
  } = usePolkadot()

  const [showAccountMenu, setShowAccountMenu] = useState(false)

  const handleConnect = async () => {
    await connectWallet()
  }

  const handleDisconnect = () => {
    disconnectWallet()
    setShowAccountMenu(false)
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (error && !isConnected) {
    return (
      <div className="text-xs text-red-500 max-w-xs">
        {error}
      </div>
    )
  }

  if (!isConnected) {
    return (
      <button
        onClick={handleConnect}
        disabled={isConnecting}
        className="retro-button text-xs md:text-sm disabled:opacity-50"
      >
        {isConnecting ? 'CONNECTING...' : 'CONNECT WALLET'}
      </button>
    )
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowAccountMenu(!showAccountMenu)}
        className="retro-button text-xs md:text-sm flex items-center gap-2"
      >
        <div className="w-2 h-2 bg-retro-green rounded-full animate-pulse" />
        <span className="hidden sm:inline">{selectedAccount?.meta.name || 'Account'}</span>
        <span>{formatAddress(selectedAccount?.address || '')}</span>
      </button>

      {showAccountMenu && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowAccountMenu(false)}
          />

          {/* Menu */}
          <div className="absolute right-0 mt-2 w-64 md:w-80 bg-retro-dark border-4 border-retro-green shadow-lg z-50 rounded">
            <div className="p-4">
              <div className="text-xs text-retro-green/70 mb-2">CONNECTED ACCOUNT</div>
              <div className="text-sm text-retro-green mb-4">
                <div className="font-bold">{selectedAccount?.meta.name}</div>
                <div className="text-xs break-all">{selectedAccount?.address}</div>
              </div>

              {accounts.length > 1 && (
                <>
                  <div className="text-xs text-retro-green/70 mb-2 mt-4">SWITCH ACCOUNT</div>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {accounts.map((account) => (
                      <button
                        key={account.address}
                        onClick={() => {
                          selectAccount(account)
                          setShowAccountMenu(false)
                        }}
                        className={`w-full text-left p-2 border-2 rounded text-xs transition-colors ${
                          account.address === selectedAccount?.address
                            ? 'border-retro-green bg-retro-green/10'
                            : 'border-retro-green/30 hover:border-retro-green/60'
                        }`}
                      >
                        <div className="font-bold text-retro-green">{account.meta.name}</div>
                        <div className="text-retro-green/70">{formatAddress(account.address)}</div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              <button
                onClick={handleDisconnect}
                className="w-full mt-4 px-4 py-2 bg-red-900/50 border-2 border-red-500 text-red-500 text-xs font-bold hover:bg-red-500 hover:text-white transition-colors rounded"
              >
                DISCONNECT
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default WalletConnect



