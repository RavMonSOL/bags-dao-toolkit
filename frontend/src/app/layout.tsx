import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bags DAO Toolkit',
  description: 'Create and manage DAOs on Solana',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}