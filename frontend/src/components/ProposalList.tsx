'use client'

import { useEffect, useState } from 'react'
import ProposalCard from './ProposalCard'

interface ProposalListProps {
  daoAddress: string
}

export default function ProposalList({ daoAddress }: ProposalListProps) {
  const [proposals, setProposals] = useState<any[]>([])

  useEffect(() => {
    // Placeholder: Fetch proposals from on-chain or indexer
    // For demo, show empty
    setProposals([])
  }, [daoAddress])

  return (
    <div className="space-y-4">
      {proposals.length === 0 ? (
        <p className="text-gray-500 italic">No proposals yet.</p>
      ) : (
        proposals.map((prop) => (
          <ProposalCard key={prop.id} proposal={prop} daoAddress={daoAddress} />
        ))
      )}
    </div>
  )
}