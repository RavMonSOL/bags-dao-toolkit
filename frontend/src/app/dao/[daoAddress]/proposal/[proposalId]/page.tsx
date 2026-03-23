'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { PublicKey } from '@solana/web3.js'
import VoteForm from '@/components/VoteForm'

export default function ProposalDetail() {
  const { daoAddress, proposalId } = useParams<{ daoAddress: string; proposalId: string }>()
  const router = useRouter()
  const [proposal, setProposal] = useState<any>(null)

  useEffect(() => {
    // Load proposal from on-chain or indexer
    // Placeholder mock
    setProposal({
      id: proposalId,
      title: 'Sample Proposal',
      description: 'This is a sample proposal description.',
      yes_votes: 0,
      no_votes: 0,
      executed: false,
    })
  }, [proposalId])

  if (!proposal) return <div className="p-8">Loading...</div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <button
        onClick={() => router.back()}
        className="text-gray-400 hover:text-white mb-4"
      >
        ← Back to Dashboard
      </button>

      <div className="bg-gray-800 rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-4">{proposal.title}</h1>
        <p className="text-gray-400 mb-6 whitespace-pre-wrap">{proposal.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-green-900/30 p-4 rounded text-center">
            <div className="text-2xl font-bold text-green-400">{proposal.yes_votes}</div>
            <div className="text-sm text-gray-400">Yes Votes</div>
          </div>
          <div className="bg-red-900/30 p-4 rounded text-center">
            <div className="text-2xl font-bold text-red-400">{proposal.no_votes}</div>
            <div className="text-sm text-gray-400">No Votes</div>
          </div>
        </div>

        <div className="flex justify-center">
          <VoteForm daoAddress={daoAddress} proposalId={proposalId} />
        </div>
      </div>
    </div>
  )
}