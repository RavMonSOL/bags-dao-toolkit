# Bags DAO Toolkit

A complete toolkit for creating and managing DAOs on Solana using the Bags protocol.

## Overview

This project provides:
- An Anchor-powered Solana smart contract for DAO functionality
- A Next.js frontend for interacting with DAOs (create, propose, vote, execute)
- Deployment scripts and documentation for Solana devnet and Vercel

## Features

### Smart Contract (`bags_dao` program)
- DAO creation with configurable voting parameters
- Proposal submission with multiple instruction support
- Token-weighted voting (using SPL tokens)
- Proposal execution after successful voting
- Secure access control and error handling

### Frontend (Next.js)
- Wallet connection (Phantom, Solflare, etc.)
- DAO creation interface
- Proposal creation and management
- Voting interface with real-time tally
- Execution of approved proposals
- Responsive design with Tailwind CSS

## Smart Contract Details

### Program ID (Devnet)
`Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS`

### Accounts
- DAO State: Stores DAO configuration and metadata
- Proposal: Tracks individual proposals and their state
- Vote: Records individual votes from members
- Treasury: Manages DAO funds (optional extension)

### Instructions
1. `initialize_dao` - Create a new DAO with voting settings
2. `create_proposal` - Submit a new proposal with instructions
3. `cast_vote` - Vote on an existing proposal
4. `execute_proposal` - Execute a proposal after successful vote
5. `close_proposal` - Close a proposal (cancel or executed)

## Frontend Details

### Environment Variables
- `NEXT_PUBLIC_PROGRAM_ID` - Solana program ID
- `NEXT_PUBLIC_HELIUS_RPC` - RPC endpoint for Solana devnet
- `NEXT_PUBLIC_WS_ENDPOINT` - WebSocket endpoint (optional)

### Pages
- `/` - Home page with DAO list and create button
- `/dao/[daoAddress]` - DAO dashboard
- `/dao/[daoAddress]/propose` - Create new proposal
- `/dao/[daoAddress]/proposal/[proposalId]` - Proposal details and voting
- `/dao/[daoAddress]/proposal/[proposalId]/vote` - Vote interface

### Components
- WalletConnector - Handles wallet connection
- DaoCard - Displays DAO information
- ProposalList - Lists proposals for a DAO
- VoteForm - Form for casting votes
- TransactionStatus - Shows transaction status

## Development

### Prerequisites
- Rust & Anchor framework
- Node.js >= 18
- Yarn package manager
- Solana CLI (for devnet interactions)
- GitHub account (for deployment)

### Setup
1. Clone the repository
2. Install smart contract dependencies:
   ```bash
   cd bags_dao
   yarn install
   ```
3. Install frontend dependencies:
   ```bash
   cd frontend
   yarn install
   ```
4. Set up Solana devnet wallet and ensure it's funded
5. Copy `.env.example` to `.env.local` and fill in variables

### Testing
Run Anchor tests:
```bash
cd bags_dao
anchor test
```

Run frontend tests:
```bash
cd frontend
yarn test
```

### Deployment

#### Smart Contract to Devnet
```bash
cd bags_dao
anchor deploy --provider.cluster devnet
```
Update `Anchor.toml` with the new program ID if needed.

#### Frontend to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Login with your Vercel token: `vercel login`
3. Deploy: `vercel` (follow prompts)
4. For production: `vercel --prod`

## Project Structure

```
bags_dao_toolkit/
├── bags_dao/                 # Anchor program
│   ├── programs/
│   │   └── bags_dao/         # Program source
│   │       ├── src/
│   │       │   ├── lib.rs
│   │       │   ├── state.rs
│   │       │   └── instructions.rs
│   │       ├── Cargo.toml
│   │       └── Anchor.toml
│   └── tests/
├── frontend/                 # Next.js app
│   ├── public/
│   │   └── idl/              # IDL JSON files
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── utils/
│   ├── package.json
│   └── yarn.lock
├── README.md
└── .gitignore
```

## API Reference

### Smart Contract (Anchor IDL)
See `frontend/public/idl/bags_dao.json` for the complete IDL.

### Frontend API
The frontend uses React hooks for blockchain interactions:
- `useDao()` - DAO state and operations
- `useProposal()` - Proposal state and operations
- `useWallet()` - Wallet connection and transactions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

MIT

## Acknowledgments

- Solana Foundation for the blockchain infrastructure
- Anchor team for the development framework
- Bags protocol team for the DAO primitives
- Vercel for hosting and deployment platform
