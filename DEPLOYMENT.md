# 🚀 SnakeChain Deployment Guide

This guide walks you through deploying both the frontend and smart contract for SnakeChain.

## 📋 Table of Contents

1. [Smart Contract Deployment](#smart-contract-deployment)
2. [Frontend Deployment](#frontend-deployment)
3. [Configuration](#configuration)
4. [Testing](#testing)

---

## 🔗 Smart Contract Deployment

### Prerequisites

- Rust and Cargo installed
- cargo-contract CLI tool
- A Substrate node with contracts pallet (local or remote)
- Account with tokens for deployment

### Step 1: Install cargo-contract

```bash
cargo install cargo-contract --force
```

### Step 2: Build the Contract

```bash
cd contracts/snake_game
cargo contract build --release
```


This will create:
- `target/ink/snake_game.contract` - Complete contract bundle
- `target/ink/snake_game.wasm` - WebAssembly binary
- `target/ink/metadata.json` - Contract ABI

### Step 3: Deploy to Local Node

#### Start Local Node

```bash
# Option 1: substrate-contracts-node (recommended for testing)
substrate-contracts-node --dev

# Option 2: Use swanky-node
swanky node start
```

#### Deploy Contract

```bash
# Using cargo-contract CLI
cargo contract instantiate \
  --constructor new \
  --suri //Alice \
  --skip-confirm \
  --execute

# Save the contract address from the output!
```

### Step 4: Deploy to Testnet

#### Recommended Testnets

- **Shibuya (Astar Testnet)** - [https://docs.astar.network](https://docs.astar.network)
- **Rococo Contracts** - [https://use.ink/](https://use.ink/)

#### Using Contracts UI

1. Visit [https://contracts-ui.substrate.io/](https://contracts-ui.substrate.io/)
2. Connect to your testnet
3. Upload `snake_game.contract`
4. Instantiate with constructor: `new()`
5. Copy the deployed contract address

#### Using cargo-contract

```bash
# Connect to testnet
cargo contract instantiate \
  --constructor new \
  --url wss://shibuya-rpc.dwellir.com \
  --suri "your mnemonic phrase here" \
  --skip-confirm \
  --execute
```

### Step 5: Verify Deployment

```bash
# Check contract is deployed
cargo contract call \
  --contract <CONTRACT_ADDRESS> \
  --message get_total_games \
  --suri //Alice \
  --dry-run
```

---

## 🌐 Frontend Deployment

### Prerequisites

- Node.js 18+
- npm or yarn
- Deployment platform account (Vercel, Netlify, etc.)

### Option 1: Deploy to Vercel (Recommended)

#### Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

#### Via Vercel Dashboard

1. Visit [https://vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Configure build settings:
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Add environment variables (see Configuration section)
5. Deploy!

### Option 2: Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build and deploy
npm run build
netlify deploy --prod --dir=.next
```

### Option 3: Deploy to Your Own Server

```bash
# Build the application
npm run build

# Start production server
npm run start

# Or use PM2 for process management
npm install -g pm2
pm2 start npm --name "snakechain" -- start
```

### Option 4: Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t snakechain .
docker run -p 3000:3000 snakechain
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file (or set in your hosting platform):

```env
# Required: Substrate Node WebSocket Endpoint
NEXT_PUBLIC_WS_PROVIDER=ws://127.0.0.1:9944

# Required: Deployed Contract Address
NEXT_PUBLIC_CONTRACT_ADDRESS=5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY

# Optional: Debug mode
NEXT_PUBLIC_DEBUG=false
```

### For Different Networks

#### Local Development
```env
NEXT_PUBLIC_WS_PROVIDER=ws://127.0.0.1:9944
```

#### Rococo Testnet
```env
NEXT_PUBLIC_WS_PROVIDER=wss://rococo-contracts-rpc.polkadot.io
```

#### Shibuya Testnet (Astar)
```env
NEXT_PUBLIC_WS_PROVIDER=wss://shibuya-rpc.dwellir.com
```

#### Astar Mainnet
```env
NEXT_PUBLIC_WS_PROVIDER=wss://astar-rpc.dwellir.com
```

### Update PolkadotContext.tsx

After deploying the contract, update the WebSocket provider in `contexts/PolkadotContext.tsx`:

```typescript
// Replace this line:
const wsProvider = new WsProvider('ws://127.0.0.1:9944')

// With your testnet/mainnet endpoint:
const wsProvider = new WsProvider(process.env.NEXT_PUBLIC_WS_PROVIDER || 'wss://shibuya-rpc.dwellir.com')
```

---

## 🧪 Testing

### Test Smart Contract

```bash
cd contracts/snake_game
cargo test

# Run specific test
cargo test submit_score_works -- --nocapture
```

### Test Frontend Locally

```bash
# Development mode
npm run dev

# Production build test
npm run build
npm run start
```

### Integration Testing

1. Start local Substrate node
2. Deploy contract locally
3. Run frontend with local configuration
4. Connect wallet and play game
5. Verify transactions on-chain

---

## 📝 Post-Deployment Checklist

- [ ] Smart contract deployed and verified
- [ ] Contract address saved and configured
- [ ] Frontend environment variables set
- [ ] Frontend deployed and accessible
- [ ] Wallet connection working
- [ ] Score submission functional
- [ ] Leaderboard displaying correctly
- [ ] Mobile responsiveness tested
- [ ] SSL/HTTPS enabled (for production)
- [ ] Analytics configured (optional)
- [ ] Error monitoring setup (optional)

---

## 🐛 Troubleshooting

### Contract Issues

**Problem:** Contract deployment fails
- **Solution:** Ensure you have enough tokens for gas fees
- Check node connection is stable
- Verify Rust and cargo-contract versions

**Problem:** Contract calls fail
- **Solution:** Verify contract address is correct
- Check network connection
- Ensure account has tokens for transactions

### Frontend Issues

**Problem:** Wallet won't connect
- **Solution:** Install Polkadot.js extension
- Create/import account in extension
- Refresh page and try again

**Problem:** Scores not submitting
- **Solution:** Check contract address configuration
- Verify WebSocket provider is correct
- Check browser console for errors

**Problem:** Build fails
- **Solution:** Clear `.next` directory
- Delete `node_modules` and reinstall
- Check Node.js version (18+)

---

## 🔒 Security Considerations

- Never commit private keys or mnemonics
- Use environment variables for sensitive data
- Enable rate limiting on production deployments
- Regularly update dependencies
- Audit smart contracts before mainnet deployment
- Use HTTPS for production frontend

---

## 📊 Monitoring

### Recommended Tools

- **Subscan** - Blockchain explorer
- **Vercel Analytics** - Frontend monitoring
- **Sentry** - Error tracking
- **Google Analytics** - User analytics

---

## 🎉 Success!

Your SnakeChain dApp should now be live! Share the URL and start playing!

For support, visit our [Discord](https://discord.gg/snakechain) or open an issue on GitHub.



