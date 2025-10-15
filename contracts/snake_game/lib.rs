#![cfg_attr(not(feature = "std"), no_std, no_main)]
#![allow(clippy::cast_possible_truncation)]
#![allow(clippy::arithmetic_side_effects)]

#[ink::contract]
mod snake_game {
    use ink::storage::Mapping;
    use ink::prelude::vec::Vec;

    /// Represents a player's score entry
    #[derive(Debug, Clone, scale::Encode, scale::Decode)]
    #[cfg_attr(feature = "std", derive(scale_info::TypeInfo))]
    pub struct ScoreEntry {
        pub player: AccountId,
        pub score: u32,
        pub timestamp: u64,
    }

    /// The SnakeGame smart contract
    #[ink(storage)]
    pub struct SnakeGame {
        /// Mapping from player address to their best score
        scores: Mapping<AccountId, u32>,
        /// Top 10 leaderboard entries
        leaderboard: Vec<ScoreEntry>,
        /// Total number of games played
        total_games: u64,
        /// Contract owner
        owner: AccountId,
    }

    /// Events emitted by the contract
    #[ink(event)]
    pub struct ScoreSubmitted {
        #[ink(topic)]
        player: AccountId,
        score: u32,
        timestamp: u64,
        is_new_high_score: bool,
    }

    #[ink(event)]
    pub struct LeaderboardUpdated {
        #[ink(topic)]
        player: AccountId,
        rank: u8,
    }

    /// Errors that can occur during contract execution
    #[derive(Debug, PartialEq, Eq, scale::Encode, scale::Decode)]
    #[cfg_attr(feature = "std", derive(scale_info::TypeInfo))]
    pub enum Error {
        /// Score is zero or invalid
        InvalidScore,
        /// Caller is not authorized
        Unauthorized,
        /// Score submission failed
        SubmissionFailed,
    }

    pub type Result<T> = core::result::Result<T, Error>;

    impl Default for SnakeGame {
        fn default() -> Self {
            Self::new()
        }
    }

    impl SnakeGame {
        /// Constructor that initializes the contract
        #[ink(constructor)]
        pub fn new() -> Self {
            Self {
                scores: Mapping::default(),
                leaderboard: Vec::new(),
                total_games: 0,
                owner: Self::env().caller(),
            }
        }

        /// Submit a score to the blockchain
        #[ink(message)]
        pub fn submit_score(&mut self, score: u32) -> Result<()> {
            if score == 0 {
                return Err(Error::InvalidScore);
            }

            let caller = self.env().caller();
            let timestamp = self.env().block_timestamp();

            // Get the player's current best score
            let current_best = self.scores.get(caller).unwrap_or(0);
            let is_new_high_score = score > current_best;

            // Update the player's best score if this is better
            if is_new_high_score {
                self.scores.insert(caller, &score);
            }

            // Increment total games counter
            self.total_games = self.total_games.saturating_add(1);

            // Update leaderboard if score qualifies
            self.update_leaderboard(caller, score, timestamp);

            // Emit event
            self.env().emit_event(ScoreSubmitted {
                player: caller,
                score,
                timestamp,
                is_new_high_score,
            });

            Ok(())
        }

        /// Get a player's best score
        #[ink(message)]
        pub fn get_score(&self, player: AccountId) -> u32 {
            self.scores.get(player).unwrap_or(0)
        }

        /// Get the current leaderboard (top 10)
        #[ink(message)]
        pub fn get_leaderboard(&self) -> Vec<ScoreEntry> {
            self.leaderboard.clone()
        }

        /// Get total number of games played
        #[ink(message)]
        pub fn get_total_games(&self) -> u64 {
            self.total_games
        }

        /// Get contract owner
        #[ink(message)]
        pub fn get_owner(&self) -> AccountId {
            self.owner
        }

        /// Update the leaderboard with a new score
        fn update_leaderboard(&mut self, player: AccountId, score: u32, timestamp: u64) {
            let entry = ScoreEntry {
                player,
                score,
                timestamp,
            };

            // Find if player already exists in leaderboard
            let existing_index = self.leaderboard.iter().position(|e| e.player == player);

            if let Some(index) = existing_index {
                // Update existing entry if new score is better
                if score > self.leaderboard[index].score {
                    self.leaderboard.remove(index);
                    self.insert_into_leaderboard(entry);
                }
            } else {
                // Insert new entry
                self.insert_into_leaderboard(entry);
            }

            // Keep only top 10
            if self.leaderboard.len() > 10 {
                self.leaderboard.truncate(10);
            }
        }

        /// Insert an entry into the leaderboard in the correct position
        fn insert_into_leaderboard(&mut self, entry: ScoreEntry) {
            let insert_pos = self
                .leaderboard
                .iter()
                .position(|e| entry.score > e.score)
                .unwrap_or(self.leaderboard.len());

            self.leaderboard.insert(insert_pos, entry.clone());

            // Emit leaderboard update event
            if insert_pos < 10 {
                // Safe cast: insert_pos is always < 10 here due to the check above
                let rank = (insert_pos as u8).saturating_add(1);
                self.env().emit_event(LeaderboardUpdated {
                    player: entry.player,
                    rank,
                });
            }
        }

        /// Reset leaderboard (only owner)
        #[ink(message)]
        pub fn reset_leaderboard(&mut self) -> Result<()> {
            if self.env().caller() != self.owner {
                return Err(Error::Unauthorized);
            }
            self.leaderboard.clear();
            Ok(())
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[ink::test]
        fn new_works() {
            let snake_game = SnakeGame::new();
            assert_eq!(snake_game.get_total_games(), 0);
            assert_eq!(snake_game.get_leaderboard().len(), 0);
        }

        #[ink::test]
        fn submit_score_works() {
            let mut snake_game = SnakeGame::new();
            assert!(snake_game.submit_score(100).is_ok());
            assert_eq!(snake_game.get_total_games(), 1);
        }

        #[ink::test]
        fn invalid_score_fails() {
            let mut snake_game = SnakeGame::new();
            assert_eq!(snake_game.submit_score(0), Err(Error::InvalidScore));
        }

        #[ink::test]
        fn leaderboard_updates() {
            let mut snake_game = SnakeGame::new();
            
            // Submit scores
            let _ = snake_game.submit_score(100);
            let _ = snake_game.submit_score(200);
            let _ = snake_game.submit_score(150);

            let leaderboard = snake_game.get_leaderboard();
            assert!(leaderboard.len() > 0);
            assert!(leaderboard[0].score >= leaderboard[leaderboard.len() - 1].score);
        }
    }
}

