'use client'

import { useState, useCallback } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { PublicKey, SystemProgram, Transaction } from '@solana/web3.js'
import * as anchor from '@coral-xyz/anchor'
import idl from '@/public/idl/bags_dao.json'

interface CreateDaoModalProps {
  onClose: () => void
}

export default function CreateDaoModal({ onClose }: CreateDaoModalProps) {
  const { publicKey, signTransaction, sendTransaction } = useWallet()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!publicKey || !signTransaction || !sendTransaction) {
      setError('Wallet not connected')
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

      const daoAccount = anchor.web3.Keypair.generate()

      const tx = await program.rpc.initializeDao(name, description, {
        accounts: {
          dao: daoAccount.publicKey,
          admin: publicKey,
          systemProgram: SystemProgram.programId,
        },
        signers: [daoAccount],
      })

      alert(`DAO created! Transaction: ${tx}`)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Failed to create DAO')
    } finally {
      setLoading(false)
    }
  }, [publicKey, signTransaction, sendTransaction, name, description, onClose])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg p-8 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Create New DAO</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && <div className="text-red-500 text-sm">{error}</div>}

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-700 hover:bg-gray-600 py-2 rounded font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 py-2 rounded font-medium"
            >
              {loading ? 'Creating...' : 'Create DAO'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}