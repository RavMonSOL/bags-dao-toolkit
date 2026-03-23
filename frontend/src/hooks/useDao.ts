'use client'

import { useState, useEffect, useCallback } from 'react'
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { PublicKey, SystemProgram, Transaction } from '@solana/web3.js'
import * as anchor from '@coral-xyz/anchor'
import idl from '@/public/idl/bags_dao.json'

export default function useDao() {
  const { connection } = useConnection()
  const { publicKey, signTransaction, sendTransaction } = useWallet()
  const [program, setProgram] = useState<anchor.Program | null>(null)
  const [daos, setDaos] = useState<any[]>([])

  useEffect(() => {
    if (!publicKey || !connection) return

    const programID = new PublicKey(process.env.NEXT_PUBLIC_PROGRAM_ID!)
    const prog = new anchor.Program(idl as anchor.Idl, programID, {
      connection,
      wallet: { publicKey, signTransaction, sendTransaction },
    })
    setProgram(prog)
  }, [connection, publicKey, signTransaction, sendTransaction])

  const loadDaos = useCallback(async () => {
    if (!program) return
    // For hackathon, we'd need an indexer or registry PDA to list all DAOs
    // Placeholder: this would iterate over a known DAO registry account
  }, [program])

  return {
    program,
    daos,
    loadDaos,
  }
}