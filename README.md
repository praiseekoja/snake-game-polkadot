# 🐍 SnakeChain - On-Chain Snake Game on Polkadot

<div align="center">

![SnakeChain Banner](https://img.shields.io/badge/Built%20On-Polkadot-E6007A?style=for-the-badge&logo=polkadot)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Ink!](https://img.shields.io/badge/Ink!-Smart%20Contracts-orange?style=for-the-badge)

**Classic Snake arcade game meets Web3 blockchain technology**

[Play Now](#getting-started) • [Documentation](#documentation) • [Smart Contracts](#smart-contracts) • [PRD](./PRD.md)

</div>

---

## 🎮 Overview

**SnakeChain** brings the nostalgic Snake game to the blockchain, allowing players to:
- 🎯 Play the classic Snake game in their browser
- 🔗 Connect their Polkadot wallet
- 🏆 Submit scores immutably on-chain
- 💰 Earn $SNAKE tokens for top performances
- 📊 Compete on a transparent, decentralized leaderboard

## ✨ Features

### Game Features
- ✅ Classic Snake gameplay with modern controls
- ✅ Responsive design (Desktop + Mobile)
- ✅ Touch controls for mobile devices
- ✅ Retro pixel-art aesthetic with neon effects
- ✅ Real-time score tracking
- ✅ Progressive difficulty (speed increases with score)

### Blockchain Features
- ✅ Polkadot.js wallet integration
- ✅ On-chain score submission
- ✅ Immutable leaderboard (Top 10)
- ✅ Ink! smart contract for game logic
- ✅ Event emissions for transparency
- ✅ Multi-account support

### Technical Features
- ✅ Built with Next.js 14 and TypeScript
- ✅ Canvas-based game rendering
- ✅ React Context for state management
- ✅ TailwindCSS for styling
- ✅ Mobile-optimized UI
- ✅ Local storage fallback for development

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm 9+
- **Polkadot.js Browser Extension** ([Chrome](https://chrome.google.com/webstore/detail/polkadot%7Bjs%7D-extension/mopnmbcafieddcagagdcbnhejhlodfdd) / [Firefox](https://addons.mozilla.org/en-US/firefox/addon/polkadot-js-extension/))
- **(Optional)** Rust and cargo-contract for smart contract development

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/snakechain.git
   cd snakechain
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Playing the Game

1. **Install Polkadot.js Extension** (if not already installed)
2. **Create or import a Polkadot account**
3. **Click "CONNECT WALLET"** in the app
4. **Authorize the connection**
5. **Press arrow keys or tap the screen to start playing!**

## 🎯 How to Play

### Desktop Controls
- **Arrow Keys** - Move the snake (Up, Down, Left, Right)
- **Spacebar** - Pause/Resume game
- **Click Canvas** - Pause/Resume

### Mobile Controls
- **Swipe** - Change direction
- **Tap Canvas** - Pause/Resume
- **Tap "START GAME"** - Begin playing

### Game Rules
- Eat the red food to grow and increase your score (+10 points)
- Avoid hitting the walls
- Avoid hitting yourself
- Game speed increases as you score higher
- Submit your score to the blockchain when connected

## 🏗️ Architecture

```
┌─────────────────┐
│   React Frontend │
│   (Next.js 14)   │
└────────┬─────────┘
         │
         │ Polkadot.js API
         │
┌────────▼─────────┐
│  Polkadot Wallet  │
│  (Extension)      │
└────────┬─────────┘
         │
         │ Sign & Send Transactions
         │
┌────────▼─────────┐
│  Substrate Node   │
│  (Contracts Pallet)│
└────────┬─────────┘
         │
┌────────▼─────────┐
│ Ink! Smart Contract│
│  (snake_game)     │
└──────────────────┘
```

## 📦 Project Structure

```
snakechain/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── SnakeGame.tsx       # Main game component
│   ├── WalletConnect.tsx   # Wallet connection UI
│   ├── Leaderboard.tsx     # Leaderboard display
│   └── GameOverModal.tsx   # Game over dialog
├── contexts/               # React contexts
│   ├── PolkadotContext.tsx # Blockchain integration
│   └── GameOverContext.tsx # Game state management
├── contracts/              # Smart contracts
│   └── snake_game/         # Ink! contract
│       ├── lib.rs          # Contract code
│       └── Cargo.toml      # Rust dependencies
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # TailwindCSS config
└── tsconfig.json           # TypeScript config
```

## 🔗 Smart Contracts

The game uses an **Ink! smart contract** deployed on a Substrate-based chain.

### Contract Functions

#### Public Methods
- `submit_score(score: u32)` - Submit a game score to the blockchain
- `get_score(player: AccountId)` - Get a player's best score
- `get_leaderboard()` - Retrieve the top 10 players
- `get_total_games()` - Get total number of games played

#### Admin Methods
- `reset_leaderboard()` - Reset the leaderboard (owner only)

### Building the Smart Contract

```bash
cd contracts/snake_game

# Install cargo-contract
cargo install cargo-contract --force

# Build the contract
cargo contract build

# Run tests
cargo test
```

### Deploying the Smart Contract

```bash
# Deploy to local node
cargo contract instantiate \
  --constructor new \
  --suri //Alice \
  --skip-confirm

# Or use Contracts UI
# https://contracts-ui.substrate.io/
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check

### Environment Variables

Create a `.env.local` file:

```env
# Substrate Node WebSocket Endpoint
NEXT_PUBLIC_WS_PROVIDER=ws://127.0.0.1:9944

# Contract Address (after deployment)
NEXT_PUBLIC_CONTRACT_ADDRESS=your_contract_address_here
```

## 🧪 Testing

### Frontend Testing
```bash
npm run type-check
npm run lint
```

### Smart Contract Testing
```bash
cd contracts/snake_game
cargo test
```

## 🎨 Design

- **Retro Pixel Theme** - Nostalgic 80s arcade aesthetic
- **Neon Color Palette** - Green (#00ff41), Pink (#ff006e), Blue (#00d9ff)
- **Responsive Layout** - Mobile-first design
- **Accessibility** - Keyboard and touch support

## 🚢 Deployment

### Frontend Deployment (Vercel)

```bash
npm run build
# Deploy to Vercel, Netlify, or any hosting platform
```

### Smart Contract Deployment

1. Deploy to **local Substrate node** for testing
2. Deploy to **Testnet** (Rococo, Shibuya)
3. Deploy to **Mainnet** (Polkadot, Astar)

## 📊 Roadmap

### Phase 1: MVP (Current)
- [x] Snake game engine
- [x] Wallet integration
- [x] Basic smart contract
- [x] Leaderboard UI

### Phase 2: Enhancements
- [ ] $SNAKE token integration
- [ ] Automated token rewards
- [ ] Weekly leaderboard resets
- [ ] Game session verification

### Phase 3: Advanced Features
- [ ] NFT achievements
- [ ] Multiplayer mode
- [ ] Tournament system
- [ ] DAO governance

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Polkadot** - For the blockchain infrastructure
- **Parity Technologies** - For Substrate and Ink!
- **Next.js Team** - For the amazing React framework
- **Community** - For support and feedback

## 📞 Support

- 📧 Email: support@snakechain.io
- 💬 Discord: [Join our community](https://discord.gg/snakechain)
- 🐦 Twitter: [@SnakeChainGame](https://twitter.com/SnakeChainGame)

---

<div align="center">

**Built with ❤️ for the Polkadot ecosystem**

[Website](https://snakechain.io) • [Docs](https://docs.snakechain.io) • [Blog](https://blog.snakechain.io)

</div>



"# snake-game-polkadot" 
