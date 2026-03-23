'use client'

import { useEffect, useState } from 'react'
import { PublicKey } from '@solana/web3.js'
import DaoCard from './DaoCard'

interface DaoData {
  pubkey: string
  name: string
  description: string
  proposalCount: number
}

export default function DaoList() {
  const [daos, setDaos] = useState<DaoData[]>([])

  useEffect(() => {
    // Placeholder: Load DAOs from a registry or on-chain indexer
    // For now, show empty state or sample
  }, [])

  return (
    <section>
      <h3 className="text-2xl font-bold mb-6">Your DAOs</h3>
      {daos.length === 0 ? (
        <div className="text-gray-500 italic">
          No DAOs found. Create one to get started.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {daos.map((dao) => (
            <DaoCard key={dao.pubkey} dao={dao} />
          ))}
        </div>
      )}
    </section>
  )
}