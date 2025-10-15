# 💻 SnakeChain Development Guide

Complete guide for developers working on SnakeChain.

## 🛠️ Development Environment Setup

### Required Software

1. **Node.js 18+**
   ```bash
   node --version  # Should be 18.0.0 or higher
   ```

2. **npm 9+**
   ```bash
   npm --version  # Should be 9.0.0 or higher
   ```

3. **Git**
   ```bash
   git --version
   ```

4. **Code Editor**
   - VS Code (recommended)
   - WebStorm
   - Or any TypeScript-compatible editor

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "rust-lang.rust-analyzer"
  ]
}
```

### Optional: Smart Contract Development

If working on smart contracts:

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install cargo-contract
cargo install cargo-contract --force

# Install substrate-contracts-node
cargo install contracts-node --git https://github.com/paritytech/substrate-contracts-node.git
```

## 🚀 Getting Started

### Initial Setup

```bash
# Clone repository
git clone https://github.com/yourusername/snakechain.git
cd snakechain

# Install dependencies
npm install

# Start development server
npm run dev
```

### Project Structure

```
snakechain/
├── app/                      # Next.js 14 app directory
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
│
├── components/              # React components
│   ├── SnakeGame.tsx       # Main game engine
│   ├── WalletConnect.tsx   # Wallet connection UI
│   ├── Leaderboard.tsx     # Leaderboard display
│   └── GameOverModal.tsx   # End game modal
│
├── contexts/               # React Context providers
│   ├── PolkadotContext.tsx # Blockchain integration
│   └── GameOverContext.tsx # Game state management
│
├── contracts/              # Ink! smart contracts
│   └── snake_game/
│       ├── lib.rs          # Contract implementation
│       └── Cargo.toml      # Dependencies
│
├── docs/                   # Documentation
├── public/                 # Static assets
├── .gitignore             # Git ignore rules
├── next.config.js         # Next.js configuration
├── package.json           # Node dependencies
├── tailwind.config.js     # TailwindCSS config
└── tsconfig.json          # TypeScript config
```

## 🔨 Development Workflow

### 1. Create Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes

Edit files using your preferred editor.

### 3. Test Changes

```bash
# Type checking
npm run type-check

# Build check
npm run build

# Manual testing
npm run dev
```

### 4. Commit Changes

```bash
git add .
git commit -m "feat: add your feature description"
```

### 5. Push and Create PR

```bash
git push origin feature/your-feature-name
# Then create PR on GitHub
```

## 📝 Coding Guidelines

### TypeScript Best Practices

```typescript
// ✅ Good: Explicit types
interface GameProps {
  score: number;
  onGameOver: (finalScore: number) => void;
}

// ❌ Avoid: Using 'any'
const handleEvent = (data: any) => { ... }

// ✅ Good: Proper typing
const handleEvent = (data: GameEvent) => { ... }

// ✅ Good: Type inference where obvious
const score = 0;  // TypeScript infers number

// ✅ Good: Async/await for promises
const submitScore = async (score: number): Promise<boolean> => {
  try {
    await api.submit(score);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}
```

### React Best Practices

```typescript
// ✅ Good: Functional components with TypeScript
const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const [score, setScore] = useState(0);
  
  // Use useCallback for event handlers
  const handleGameOver = useCallback(() => {
    onScoreChange(score);
  }, [score, onScoreChange]);
  
  return <div>...</div>;
}

// ✅ Good: Custom hooks for reusable logic
const useGameState = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  const startGame = useCallback(() => {
    setIsPlaying(true);
  }, []);
  
  return { isPlaying, startGame };
}

// ✅ Good: Proper cleanup in useEffect
useEffect(() => {
  const intervalId = setInterval(() => {
    // Do something
  }, 1000);
  
  return () => clearInterval(intervalId);
}, []);
```

### Styling Guidelines

```typescript
// ✅ Good: Mobile-first with Tailwind
<div className="
  p-4 md:p-6 lg:p-8
  text-sm md:text-base lg:text-lg
  flex flex-col md:flex-row
">

// ✅ Good: Semantic component classes
<button className="retro-button">
  Start Game
</button>

// ❌ Avoid: Inline styles unless absolutely necessary
<div style={{ padding: '16px' }}>
```

### Rust/Ink! Best Practices

```rust
// ✅ Good: Clear function documentation
/// Submit a score to the blockchain
/// 
/// # Arguments
/// * `score` - The player's score (must be > 0)
/// 
/// # Returns
/// * `Ok(())` if successful
/// * `Err(Error)` if validation fails
#[ink(message)]
pub fn submit_score(&mut self, score: u32) -> Result<()> {
    if score == 0 {
        return Err(Error::InvalidScore);
    }
    // Implementation
    Ok(())
}

// ✅ Good: Proper error handling
pub enum Error {
    InvalidScore,
    Unauthorized,
}

// ✅ Good: Events for transparency
#[ink(event)]
pub struct ScoreSubmitted {
    #[ink(topic)]
    player: AccountId,
    score: u32,
}
```

## 🧪 Testing

### Running Tests

```bash
# Frontend type checking
npm run type-check

# Build test
npm run build

# Smart contract tests
cd contracts/snake_game
cargo test

# Run specific test
cargo test submit_score_works -- --nocapture
```

### Writing Tests

```typescript
// Example component test (if using Jest/React Testing Library)
describe('SnakeGame', () => {
  it('should render correctly', () => {
    render(<SnakeGame />);
    expect(screen.getByText('START GAME')).toBeInTheDocument();
  });
  
  it('should start game on button click', () => {
    render(<SnakeGame />);
    fireEvent.click(screen.getByText('START GAME'));
    // Assert game started
  });
});
```

```rust
// Smart contract test
#[ink::test]
fn submit_score_updates_leaderboard() {
    let mut contract = SnakeGame::new();
    assert!(contract.submit_score(100).is_ok());
    
    let leaderboard = contract.get_leaderboard();
    assert_eq!(leaderboard.len(), 1);
    assert_eq!(leaderboard[0].score, 100);
}
```

## 🐛 Debugging

### Frontend Debugging

```typescript
// Use console.log strategically
console.log('Game state:', { score, isPlaying, snake });

// React DevTools
// Install React DevTools extension
// Inspect component hierarchy and props

// Network debugging
// Check browser DevTools → Network tab
// Monitor WebSocket connections to blockchain
```

### Smart Contract Debugging

```rust
// Use ink_env::debug_println! in tests
#[ink::test]
fn debug_test() {
    ink_env::debug_println!("Score: {}", score);
}

// Dry-run transactions
cargo contract call \
  --contract <ADDRESS> \
  --message submit_score \
  --args 100 \
  --dry-run
```

## 🔧 Common Development Tasks

### Adding a New Component

```bash
# 1. Create component file
touch components/NewComponent.tsx

# 2. Write component
# components/NewComponent.tsx
import React from 'react';

interface NewComponentProps {
  // Props here
}

const NewComponent: React.FC<NewComponentProps> = (props) => {
  return <div>...</div>;
}

export default NewComponent;

# 3. Import and use in parent
# app/page.tsx
import NewComponent from '@/components/NewComponent';
```

### Modifying Smart Contract

```bash
# 1. Edit contract
# contracts/snake_game/lib.rs

# 2. Add tests
#[ink::test]
fn new_feature_works() { ... }

# 3. Run tests
cargo test

# 4. Build contract
cargo contract build

# 5. Deploy to test node
cargo contract instantiate --constructor new --suri //Alice
```

### Updating Dependencies

```bash
# Update npm packages
npm update

# Check for outdated packages
npm outdated

# Update specific package
npm install package@latest

# Update Rust dependencies
cd contracts/snake_game
cargo update
```

## 🌐 Environment Variables

### Development

```env
# .env.local
NEXT_PUBLIC_WS_PROVIDER=ws://127.0.0.1:9944
NEXT_PUBLIC_CONTRACT_ADDRESS=
NEXT_PUBLIC_DEBUG=true
```

### Production

```env
# Set in your hosting platform
NEXT_PUBLIC_WS_PROVIDER=wss://your-production-node.com
NEXT_PUBLIC_CONTRACT_ADDRESS=5Abc...xyz
NEXT_PUBLIC_DEBUG=false
```

## 📚 Useful Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Polkadot.js Docs](https://polkadot.js.org/docs/)
- [Ink! Docs](https://use.ink/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

### Tools
- [Polkadot.js Apps](https://polkadot.js.org/apps/)
- [Contracts UI](https://contracts-ui.substrate.io/)
- [Substrate Docs](https://docs.substrate.io/)

### Community
- [Polkadot Discord](https://discord.gg/polkadot)
- [Substrate Stack Exchange](https://substrate.stackexchange.com/)

## 🆘 Troubleshooting

### Build Errors

**Error:** "Module not found"
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules .next
npm install
```

**Error:** TypeScript errors
```bash
# Solution: Check tsconfig.json and fix types
npm run type-check
```

### Runtime Errors

**Error:** "Cannot read property of undefined"
```typescript
// Solution: Add optional chaining
const value = object?.property?.nestedProperty;
```

**Error:** WebSocket connection failed
```typescript
// Solution: Check node is running and endpoint is correct
// Verify NEXT_PUBLIC_WS_PROVIDER is set correctly
```

### Smart Contract Errors

**Error:** Contract build fails
```bash
# Solution: Update cargo-contract
cargo install cargo-contract --force

# Clean and rebuild
cargo clean
cargo contract build
```

## 📊 Performance Tips

1. **Optimize Canvas Rendering:**
   - Only redraw when state changes
   - Use requestAnimationFrame
   - Minimize draw calls

2. **Optimize React Rendering:**
   - Use React.memo for expensive components
   - Use useCallback for event handlers
   - Avoid inline function definitions in JSX

3. **Optimize Bundle Size:**
   - Code splitting
   - Lazy loading
   - Tree shaking

4. **Optimize Smart Contract:**
   - Minimize storage usage
   - Efficient data structures
   - Batch operations when possible

---

Happy Coding! 🐍✨



