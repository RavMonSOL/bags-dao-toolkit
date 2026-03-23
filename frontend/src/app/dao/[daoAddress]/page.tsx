'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { PublicKey } from '@solana/web3.js'
import ProposalList from '@/components/ProposalList'
import CreateProposalButton from '@/components/CreateProposalButton'
import { useWallet } from '@solana/wallet-adapter-react'

export default function DaoDashboard() {
  const { daoAddress } = useParams<{ daoAddress: string }>()
  const { publicKey } = useWallet()
  const [daoInfo, setDaoInfo] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDao() {
      try {
        const pk = new PublicKey(daoAddress as string)
        // Fetch DAO account data from the program
        setDaoInfo({ pubkey: pk, name: 'DAO Name', description: 'DAO Description' })
      } catch (err) {
        console.error('Invalid DAO address')
      } finally {
        setLoading(false)
      }
    }
    loadDao()
  }, [daoAddress])

  if (loading) return <div className="p-8 text-center">Loading DAO...</div>
  if (!daoInfo) return <div className="p-8 text-center text-red-500">DAO not found</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{daoInfo.name}</h1>
        <p className="text-gray-400">{daoInfo.description}</p>
        <p className="text-sm text-gray-500 mt-2 font-mono">
          Address: {daoInfo.pubkey.toBase58()}
        </p>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Proposals</h2>
        <CreateProposalButton daoAddress={daoInfo.pubkey.toBase58()} />
      </div>

      <ProposalList daoAddress={daoInfo.pubkey.toBase58()} />
    </div>
  )
}