use anchor_lang::prelude::*;
use crate::state::*;

#[derive(Accounts)]
pub struct InitializeDao<'info> {
    #[account(init, payer = user, space = 8 + 32 + 32 + 8 + 1)]
    pub dao: Account<'info, Dao>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct CreateProposal<'info> {
    #[account(init, payer = user, space = 8 + 32 + 32 + 32 + 8 + 8 + 1)]
    pub proposal: Account<'info, Proposal>,
    #[account(mut)]
    pub dao: Account<'info, Dao>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Vote<'info> {
    #[account(mut)]
    pub proposal: Account<'info, Proposal>,
    pub user: Signer<'info>,
}

#[derive(Accounts)]
pub struct ExecuteProposal<'info> {
    #[account(mut)]
    pub proposal: Account<'info, Proposal>,
    #[account(mut)]
    pub user: Signer<'info>,
}

pub fn initialize_dao(ctx: Context<InitializeDao>, name: String, description: String) -> Result<()> {
    let dao = &mut ctx.accounts.dao;
    dao.name = name;
    dao.description = description;
    dao.proposal_count = 0;
    dao.bump = *ctx.bumps.get("dao").unwrap();
    Ok(())
}

pub fn create_proposal(ctx: Context<CreateProposal>, title: String, description: String) -> Result<()> {
    let proposal = &mut ctx.accounts.proposal;
    let dao = &mut ctx.accounts.dao;

    proposal.dao = ctx.accounts.dao.key();
    proposal.title = title;
    proposal.description = description;
    proposal.yes_votes = 0;
    proposal.no_votes = 0;
    proposal.executed = false;
    proposal.bump = *ctx.bumps.get("proposal").unwrap();

    dao.proposal_count = dao.proposal_count.checked_add(1).unwrap();
    Ok(())
}

pub fn vote(ctx: Context<Vote>, proposal_id: u64, approve: bool) -> Result<()> {
    let proposal = &mut ctx.accounts.proposal;
    // Simple voting without tracking individual votes (MVP)
    if approve {
        proposal.yes_votes = proposal.yes_votes.checked_add(1).unwrap();
    } else {
        proposal.no_votes = proposal.no_votes.checked_add(1).unwrap();
    }
    Ok(())
}

pub fn execute_proposal(ctx: Context<ExecuteProposal>, proposal_id: u64) -> Result<()> {
    let proposal = &mut ctx.accounts.proposal;
    require!(proposal.yes_votes > proposal.no_votes, ErrorCode::NotEnoughVotes);
    require!(!proposal.executed, ErrorCode::AlreadyExecuted);
    proposal.executed = true;
    Ok(())
}