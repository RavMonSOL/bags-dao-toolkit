'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useCallback } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { PublicKey, SystemProgram, Transaction } from '@solana/web3.js'
import * as anchor from '@coral-xyz/anchor'
import idl from '@/public/idl/bags_dao.json'
import { v4 as uuidv4 } from 'uuid'

export default function CreateProposalPage() {
  const { daoAddress } = useParams()
  const router = useRouter()
  const { publicKey, signTransaction, sendTransaction } = useWallet()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!publicKey || !signTransaction || !sendTransaction) {
      setError('Connect your wallet first')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const programID = new PublicKey(process.env.NEXT_PUBLIC_PROGRAM_ID!)
      const network = process.env.NEXT_PUBLIC_NETWORK || 'devnet'
      const connection = new anchor.Web3.Connection(
        anchor.Web3.clusterApiUrl(network as anchor.Cluster),
        'confirmed'
      )

      const program = new anchor.Program(idl as anchor.Idl, programID, {
        connection,
        wallet: { publicKey, signTransaction, sendTransaction },
      })

      const daoPK = new PublicKey(daoAddress as string)

      // Get PDA for proposal account
      const [proposalPda] = anchor.web3.PublicKey.findProgramAddressSync(
        [Buffer.from('proposal'), uuidv4().replace(/-/g, '').slice(0, 8)],
        programID
      )

      // For simplicity, use a numeric ID (timestamp based)
      const proposalId = Date.now()

      const tx = await program.rpc.createProposal(title, description, proposalId, {
        accounts: {
          dao: daoPK,
          proposal: proposalPda,
          proposer: publicKey,
          systemProgram: SystemProgram.programId,
        },
      })

      alert(`Proposal created! Tx: ${tx}`)
      router.push(`/dao/${daoAddress}`)
    } catch (err: any) {
      setError(err.message || 'Failed to create proposal')
    } finally {
      setLoading(false)
    }
  }, [publicKey, signTransaction, sendTransaction, title, description, daoAddress, router])

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Create Proposal</h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-gray-800 p-6 rounded-lg">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            className="w-full bg-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {error && <div className="text-red-500 text-sm">{error}</div>}

        <div className="flex space-x-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 py-3 rounded font-medium"
          >
            {loading ? 'Creating...' : 'Create Proposal'}
          </button>
        </div>
      </form>
    </div>
  )
}