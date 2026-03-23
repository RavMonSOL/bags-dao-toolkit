'use client'

import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets'
import { useMemo, useState } from 'react'
import { clusterApiUrl } from '@solana/web3.js'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import DaoList from '@/components/DaoList'
import CreateDaoModal from '@/components/CreateDaoModal'

export default function Home() {
  const [showCreateModal, setShowCreateModal] = useState(false)

  const endpoint = useMemo(() => clusterApiUrl('devnet'), [])
  const wallets = useMemo(() => [new PhantomWalletAdapter(), new SolflareWalletAdapter()], [])

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <div className="min-h-screen bg-gray-900 text-white">
            <Header onCreate={() => setShowCreateModal(true)} />
            <main className="container mx-auto px-4 py-8">
              <Hero />
              <DaoList />
            </main>
            {showCreateModal && (
              <CreateDaoModal onClose={() => setShowCreateModal(false)} />
            )}
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}