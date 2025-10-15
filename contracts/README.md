# SnakeChain Smart Contracts

This directory contains the Ink! smart contracts for the SnakeChain game.

## Smart Contract: snake_game

The main contract that handles score submissions and leaderboard management.

### Features

- ✅ Submit scores on-chain
- ✅ Maintain top 10 leaderboard
- ✅ Track player best scores
- ✅ Event emissions for tracking
- ✅ Anti-cheat ready (server-side validation can be added)

### Building the Contract

1. **Install Rust and Cargo Contract:**

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install cargo-contract
cargo install cargo-contract --force
```

2. **Build the contract:**

```bash
cd contracts/snake_game
cargo contract build
```

3. **The compiled contract will be in:**
   - `target/ink/snake_game.contract` (for deployment)
   - `target/ink/snake_game.wasm` (WebAssembly binary)
   - `target/ink/metadata.json` (ABI metadata)

### Testing

Run the unit tests:

```bash
cargo test
```

### Deployment

1. **Deploy to local Substrate node:**

```bash
# Start local node (substrate-contracts-node)
substrate-contracts-node --dev

# Deploy using cargo-contract
cargo contract instantiate \
  --constructor new \
  --suri //Alice \
  --skip-confirm
```

2. **Deploy to testnet (e.g., Shibuya):**

Use the Contracts UI or programmatic deployment via polkadot.js

### Contract Methods

#### Public Functions

- `submit_score(score: u32)` - Submit a game score
- `get_score(player: AccountId)` - Get player's best score
- `get_leaderboard()` - Get top 10 players
- `get_total_games()` - Get total games played
- `get_owner()` - Get contract owner

#### Owner-Only Functions

- `reset_leaderboard()` - Reset the leaderboard (admin only)

### Integration

The frontend connects to this contract using `@polkadot/api`. See `contexts/PolkadotContext.tsx` for the integration code.

### Future Enhancements

- [ ] Token rewards distribution
- [ ] Anti-cheat validation
- [ ] Game session verification
- [ ] Weekly leaderboard resets
- [ ] NFT achievements



