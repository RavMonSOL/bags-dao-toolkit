use anchor_lang::prelude::*;

#[account]
pub struct Dao {
    pub name: String,
    pub description: String,
    pub proposal_count: u64,
    pub bump: u8,
}

#[account]
pub struct Proposal {
    pub dao: Pubkey,
    pub title: String,
    pub description: String,
    pub yes_votes: u64,
    pub no_votes: u64,
    pub executed: bool,
    pub bump: u8,
}

#[account]
pub struct VoteRecord {
    pub voter: Pubkey,
    pub proposal: Pubkey,
    pub has_voted: bool,
    pub vote: bool, // true = yes, false = no
    pub bump: u8,
}