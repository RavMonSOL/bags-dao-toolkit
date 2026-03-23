use anchor_lang::prelude::*;

#[error_code]
pub enum ErrorCode {
    #[msg("Proposal does not belong to this DAO")]
    ProposalNotInDao,
    #[msg("User has already voted on this proposal")]
    AlreadyVoted,
    #[msg("Proposal has already been executed")]
    AlreadyExecuted,
    #[msg("Not enough votes to execute")]
    NotEnoughVotes,
}