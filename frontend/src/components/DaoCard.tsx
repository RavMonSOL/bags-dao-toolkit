'use client'

import { PublicKey } from '@solana/web3.js'

interface DaoCardProps {
  dao: {
    pubkey: string
    name: string
    description: string
    proposalCount: number
  }
}

export default function DaoCard({ dao }: DaoCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-750 transition">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-xl font-bold">{dao.name}</h4>
        <span className="text-sm text-gray-500 bg-gray-900 px-2 py-1 rounded">
          {dao.proposalCount} proposals
        </span>
      </div>
      <p className="text-gray-400 mb-6">{dao.description}</p>
      <div className="flex space-x-2">
        <a
          href={`/dao/${dao.pubkey}`}
          className="flex-1 text-center bg-blue-600 hover:bg-blue-700 py-2 rounded font-medium"
        >
          View Dashboard
        </a>
      </div>
    </div>
  )
}