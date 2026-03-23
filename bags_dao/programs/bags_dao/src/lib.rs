use anchor_lang::prelude::*;

pub mod state;
pub mod instructions;
pub mod errors;

use crate::state::*;
use crate::instructions::*;

declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");

#[program]
pub mod bags_dao {
    use super::*;

    pub fn initialize_dao(ctx: Context<InitializeDao>, name: String, description: String) -> Result<()> {
        instructions::initialize_dao(ctx, name, description)
    }

    pub fn create_proposal(ctx: Context<CreateProposal>, title: String, description: String) -> Result<()> {
        instructions::create_proposal(ctx, title, description)
    }

    pub fn vote(ctx: Context<Vote>, proposal_id: u64, approve: bool) -> Result<()> {
        instructions::vote(ctx, proposal_id, approve)
    }

    pub fn execute_proposal(ctx: Context<ExecuteProposal>, proposal_id: u64) -> Result<()> {
        instructions::execute_proposal(ctx, proposal_id)
    }
}