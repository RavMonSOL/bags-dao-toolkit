'use client'

interface ProposalCardProps {
  proposal: any
  daoAddress: string
}

export default function ProposalCard({ proposal, daoAddress }: ProposalCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold">{proposal.title}</h3>
        <span className={`px-2 py-1 rounded text-sm ${proposal.executed ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'}`}>
          {proposal.executed ? 'Executed' : 'Active'}
        </span>
      </div>
      <p className="text-gray-400 mb-4">{proposal.description}</p>
      <div className="flex items-center space-x-4 text-sm">
        <span>✅ Yes: {proposal.yes_votes}</span>
        <span>❌ No: {proposal.no_votes}</span>
      </div>
      <div className="mt-4">
        <a
          href={`/dao/${daoAddress}/proposal/${proposal.id}`}
          className="text-blue-400 hover:underline"
        >
          View Details →
        </a>
      </div>
    </div>
  )
}