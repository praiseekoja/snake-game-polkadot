# Smart Contract Build Instructions

## In WSL2

```bash
# Navigate to contract directory
cd contracts/snake_game

# Build the contract
cargo contract build

# Run tests
cargo test

# Build for release (optimized)
cargo contract build --release
```

## After Successful Build

You'll find the compiled contract files in:
```
target/ink/snake_game.contract  # Complete bundle for deployment
target/ink/snake_game.wasm      # WebAssembly binary
target/ink/metadata.json        # Contract ABI
```

## Deploy Using Contracts UI

1. Visit https://contracts-ui.substrate.io/
2. Connect to your Substrate node
3. Click "Add New Contract"
4. Upload `target/ink/snake_game.contract`
5. Click "Deploy"
6. Choose constructor: `new()`
7. Sign and submit transaction
8. Copy the deployed contract address

## Update Frontend Configuration

After deployment, update the frontend:

```typescript
// In contexts/PolkadotContext.tsx
// Add your contract address
const CONTRACT_ADDRESS = 'YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE'
```

## Common Issues

### Build fails with clippy errors
- The fixes are now applied ✅
- Try: `cargo clean && cargo contract build`

### Missing dependencies
```bash
rustup component add rust-src
```

### Wrong toolchain
```bash
rustup default stable
rustup update
```



