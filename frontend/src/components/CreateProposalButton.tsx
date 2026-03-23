'use client'

interface CreateProposalButtonProps {
  daoAddress: string
}

export default function CreateProposalButton({ daoAddress }: CreateProposalButtonProps) {
  return (
    <a
      href={`/dao/${daoAddress}/propose`}
      className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
    >
      New Proposal
    </a>
  )
}