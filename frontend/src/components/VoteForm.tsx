'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { PublicKey } from '@solana/web3.js'
import * as anchor from '@coral-xyz/anchor'
import idl from '@/public/idl/bags_dao.json'
import { useState, useCallback } from 'react'

interface VoteFormProps {
  daoAddress: string
  proposalId: string
}

export default function VoteForm({ daoAddress, proposalId }: VoteFormProps) {
  const { publicKey, signTransaction, sendTransaction } = useWallet()
  const [loading, setLoading] = useState<'yes' | 'no' | null>(null)
  const [error, setError] = useState<string | null>(null)

  const castVote = useCallback(async (approve: boolean) => {
    if (!publicKey || !signTransaction || !sendTransaction) {
      setError('Connect wallet to vote')
      return
    }

    setLoading(approve ? 'yes' : 'no')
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

      await program.rpc.vote(BigInt(proposalId), approve, {
        accounts: {
          dao: new PublicKey(daoAddress),
          proposal: new PublicKey(daoAddress), // placeholder: actual PDA derivation
          voter: publicKey,
        },
      })

      alert(`Vote ${approve ? 'YES' : 'NO'} cast successfully!`)
    } catch (err: any) {
      setError(err.message || 'Failed to cast vote')
    } finally {
      setLoading(null)
    }
  }, [publicKey, signTransaction, sendTransaction, daoAddress, proposalId])

  return (
    <div className="space-y-3">
      <div className="flex space-x-4">
        <button
          onClick={() => castVote(true)}
          disabled={loading !== null}
          className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-900 py-3 rounded font-bold"
        >
          {loading === 'yes' ? 'Voting...' : 'Vote YES'}
        </button>
        <button
          onClick={() => castVote(false)}
          disabled={loading !== null}
          className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-900 py-3 rounded font-bold"
        >
          {loading === 'no' ? 'Voting...' : 'Vote NO'}
        </button>
      </div>
      {error && <div className="text-red-500 text-center">{error}</div>}
    </div>
  )
}