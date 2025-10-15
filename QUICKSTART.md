# ⚡ SnakeChain Quick Start Guide

Get up and running with SnakeChain in under 5 minutes!

## 🎯 Prerequisites

1. **Node.js 18+** - [Download](https://nodejs.org/)
2. **Polkadot.js Extension** - [Chrome](https://chrome.google.com/webstore/detail/polkadot%7Bjs%7D-extension/mopnmbcafieddcagagdcbnhejhlodfdd) | [Firefox](https://addons.mozilla.org/en-US/firefox/addon/polkadot-js-extension/)

## 🚀 5-Minute Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

### Step 3: Open Browser

Navigate to [http://localhost:3000](http://localhost:3000)

### Step 4: Setup Wallet

1. Click the **Polkadot.js extension icon** in your browser
2. Create a new account or import existing one
3. In the SnakeChain app, click **"CONNECT WALLET"**
4. Authorize the connection

### Step 5: Play!

- Press **arrow keys** or **tap screen** to start
- Eat food to grow and score points
- Your scores will be submitted to the blockchain! 🎉

## 🎮 Controls

### Desktop
- **Arrow Keys**: Move snake
- **Spacebar**: Pause/Resume
- **Click Canvas**: Pause/Resume

### Mobile
- **Swipe**: Change direction
- **Tap Canvas**: Pause/Resume

## 🔧 Optional: Run Local Blockchain

For full blockchain functionality, run a local Substrate node:

```bash
# Install substrate-contracts-node
cargo install contracts-node --git https://github.com/paritytech/substrate-contracts-node.git

# Start node
substrate-contracts-node --dev
```

Then deploy the smart contract:

```bash
cd contracts/snake_game
cargo contract build
cargo contract instantiate --constructor new --suri //Alice --skip-confirm
```

## 📚 Next Steps

- Read the full [README.md](README.md)
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Review [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
- Join our [Discord community](https://discord.gg/snakechain)

## ❓ Troubleshooting

### "Cannot connect to blockchain"

This is expected in development mode! The app will work with local storage until you connect a Substrate node.

### "No Polkadot.js extension found"

Install the extension from the links above and refresh the page.

### Port 3000 already in use

```bash
# Use a different port
PORT=3001 npm run dev
```

## 🎉 That's It!

You're now ready to play SnakeChain! Have fun and climb the leaderboard! 🐍

---

**Need help?** Open an issue or reach out on Discord.



