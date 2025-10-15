# 🏗️ SnakeChain Architecture

This document provides a detailed overview of the SnakeChain architecture, design decisions, and technical implementation.

## 📐 System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend Layer                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            Next.js 14 Application                     │  │
│  │  ┌────────────┐  ┌──────────────┐  ┌──────────────┐ │  │
│  │  │   Game     │  │   Wallet     │  │ Leaderboard  │ │  │
│  │  │  Engine    │  │  Connection  │  │    View      │ │  │
│  │  └────────────┘  └──────────────┘  └──────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          │ Polkadot.js API
                          │ WebSocket Connection
                          │
┌─────────────────────────▼───────────────────────────────────┐
│                    Middleware Layer                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            Polkadot.js Extension                      │  │
│  │  • Account Management                                 │  │
│  │  • Transaction Signing                                │  │
│  │  • Key Management                                     │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          │ Sign & Submit Transactions
                          │
┌─────────────────────────▼───────────────────────────────────┐
│                    Blockchain Layer                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Substrate Node (Contracts Pallet)             │  │
│  │  ┌────────────────────────────────────────────────┐  │  │
│  │  │       Ink! Smart Contract (snake_game)         │  │  │
│  │  │  • Score Submission                            │  │  │
│  │  │  • Leaderboard Management                      │  │  │
│  │  │  • Event Emissions                             │  │  │
│  │  └────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 🔧 Component Architecture

### Frontend Components

#### 1. Game Engine (`components/SnakeGame.tsx`)

**Responsibilities:**
- Render game using HTML5 Canvas
- Handle player input (keyboard/touch)
- Implement game logic (collision detection, scoring)
- Manage game state (idle, playing, paused, over)

**Key Features:**
- 60 FPS game loop using `requestAnimationFrame`
- Dynamic difficulty (speed increases with score)
- Responsive canvas sizing
- Touch gesture support for mobile

**Data Flow:**
```
User Input → Direction Change → Game Loop → Update Snake Position 
→ Check Collisions → Update Score → Re-render Canvas
```

#### 2. Wallet Connection (`components/WalletConnect.tsx`)

**Responsibilities:**
- Connect to Polkadot.js extension
- Display account information
- Allow account switching
- Handle disconnection

**Integration:**
```typescript
usePolkadot() → web3Enable() → web3Accounts() 
→ Store in Context → Render UI
```

#### 3. Leaderboard (`components/Leaderboard.tsx`)

**Responsibilities:**
- Fetch top 10 scores from blockchain
- Display formatted leaderboard
- Auto-refresh every 30 seconds
- Handle loading and error states

#### 4. Game Over Modal (`components/GameOverModal.tsx`)

**Responsibilities:**
- Display final score
- Show submission status
- Allow replay
- Celebrate high scores

### Context Providers

#### 1. PolkadotContext (`contexts/PolkadotContext.tsx`)

**State Management:**
```typescript
interface PolkadotContextType {
  api: ApiPromise | null              // Substrate API instance
  accounts: InjectedAccountWithMeta[] // Connected accounts
  selectedAccount: Account | null     // Active account
  isConnected: boolean                // Connection status
  connectWallet: () => Promise<void>  // Connection handler
  submitScore: (score) => Promise     // Score submission
  fetchLeaderboard: () => Promise     // Leaderboard retrieval
}
```

**Key Functions:**

1. **API Initialization:**
   - Connects to Substrate node via WebSocket
   - Creates ApiPromise instance
   - Handles connection failures gracefully

2. **Wallet Connection:**
   - Requests Polkadot.js extension access
   - Retrieves all accounts
   - Persists connection state

3. **Score Submission:**
   - Signs transaction with user's account
   - Calls smart contract `submit_score` method
   - Handles transaction confirmation

#### 2. GameOverContext (`contexts/GameOverContext.tsx`)

**Responsibilities:**
- Manage game over modal state
- Store final score data
- Handle modal open/close

## 🎮 Game Engine Architecture

### Game Loop

```typescript
// Simplified game loop logic
const gameLoop = (timestamp: number) => {
  if (timestamp - lastUpdate > speed) {
    // Update game state
    moveSnake()
    checkCollisions()
    updateScore()
    
    // Re-render
    renderCanvas()
    
    lastUpdate = timestamp
  }
  
  requestAnimationFrame(gameLoop)
}
```

### State Management

**Game States:**
1. **Idle**: Waiting for player to start
2. **Playing**: Active gameplay
3. **Paused**: Temporarily stopped
4. **Over**: Game ended

**State Transitions:**
```
Idle → [Start] → Playing
Playing → [Space/Tap] → Paused
Paused → [Space/Tap] → Playing
Playing → [Collision] → Over
Over → [Restart] → Idle
```

### Collision Detection

```typescript
// Wall collision
if (head.x < 0 || head.x >= GRID_SIZE || 
    head.y < 0 || head.y >= GRID_SIZE) {
  gameOver()
}

// Self collision
if (snake.some(segment => 
  segment.x === head.x && segment.y === head.y)) {
  gameOver()
}

// Food collision
if (head.x === food.x && head.y === food.y) {
  increaseScore()
  growSnake()
  spawnNewFood()
}
```

## 🔗 Blockchain Integration

### Smart Contract Architecture

**Contract Structure:**

```rust
#[ink(storage)]
pub struct SnakeGame {
    scores: Mapping<AccountId, u32>,     // Player → Best Score
    leaderboard: Vec<ScoreEntry>,        // Top 10 entries
    total_games: u64,                    // Total games played
    owner: AccountId,                    // Contract owner
}
```

**Key Functions:**

1. **submit_score(score: u32)**
   - Validates score is non-zero
   - Updates player's best score
   - Updates leaderboard if qualifies
   - Emits `ScoreSubmitted` event

2. **get_leaderboard()**
   - Returns top 10 players
   - Sorted by score (descending)

3. **get_score(player: AccountId)**
   - Returns specific player's best score

### Transaction Flow

```
Frontend                 Extension              Blockchain
   │                         │                      │
   │──submitScore()──────────>│                      │
   │                         │                      │
   │                         │──sign()──────────>   │
   │                         │                      │
   │                         │──submit()─────────>  │
   │                         │                      │
   │                         │<────confirmation─────│
   │<────result──────────────│                      │
   │                         │                      │
   │──fetchLeaderboard()─────>                      │
   │<────leaderboard_data────────────────────────────│
```

### Event System

**Emitted Events:**

1. **ScoreSubmitted**
   ```rust
   pub struct ScoreSubmitted {
       player: AccountId,
       score: u32,
       timestamp: u64,
       is_new_high_score: bool,
   }
   ```

2. **LeaderboardUpdated**
   ```rust
   pub struct LeaderboardUpdated {
       player: AccountId,
       rank: u8,
   }
   ```

## 🎨 UI/UX Architecture

### Design System

**Color Palette:**
- Primary: `#00ff41` (Retro Green)
- Secondary: `#ff006e` (Neon Pink)
- Accent: `#00d9ff` (Neon Blue)
- Background: `#0a0e27` (Dark)
- Darker: `#050714` (Deeper Dark)

**Typography:**
- Display: "Press Start 2P" (Retro font)
- Body: Monospace

**Spacing System:**
- Mobile: 4px, 8px, 16px, 24px
- Desktop: 6px, 12px, 24px, 32px

### Responsive Design

**Breakpoints:**
```css
sm: 640px   // Small tablets
md: 768px   // Tablets
lg: 1024px  // Desktops
xl: 1280px  // Large desktops
```

**Mobile-First Approach:**
- Base styles for mobile
- Enhanced features for larger screens
- Touch-optimized controls
- Optimized canvas size

### Accessibility

- Keyboard navigation support
- High contrast colors
- Clear focus indicators
- Screen reader friendly

## 🔐 Security Architecture

### Frontend Security

1. **Input Validation:**
   - Validate all user inputs
   - Sanitize data before display
   - Prevent XSS attacks

2. **State Management:**
   - Immutable state updates
   - Secure localStorage usage
   - No sensitive data in local storage

### Smart Contract Security

1. **Access Control:**
   - Owner-only functions protected
   - Caller verification

2. **Validation:**
   - Score validation (non-zero)
   - Overflow protection (u32 type)
   - Reentrancy safe

3. **Error Handling:**
   - Explicit error types
   - Result return types
   - No panics in production code

### Anti-Cheat Mechanisms

**Current:**
- Client-side validation
- Score reasonableness checks

**Future Enhancements:**
- Server-side game state verification
- Session token validation
- Hash-based score verification
- Rate limiting

## 📊 Data Flow

### Score Submission Flow

```
1. Game Over
   ↓
2. Calculate Final Score
   ↓
3. Check Wallet Connection
   ↓
4. [If Connected]
   - Sign transaction
   - Submit to blockchain
   - Wait for confirmation
   ↓
5. [If Not Connected]
   - Save locally
   - Prompt connection
   ↓
6. Update UI
   ↓
7. Show Game Over Modal
```

### Leaderboard Update Flow

```
1. Component Mount / Timer Trigger
   ↓
2. Call fetchLeaderboard()
   ↓
3. Query Smart Contract
   ↓
4. Parse Results
   ↓
5. Sort by Score
   ↓
6. Update State
   ↓
7. Re-render UI
```

## 🚀 Performance Optimizations

### Frontend

1. **Canvas Rendering:**
   - Only redraw on state change
   - Use requestAnimationFrame
   - Optimize draw calls

2. **State Management:**
   - React.memo for expensive components
   - useCallback for event handlers
   - Lazy loading for heavy components

3. **Network:**
   - WebSocket connection pooling
   - Debounced API calls
   - Optimistic UI updates

### Smart Contract

1. **Storage Optimization:**
   - Minimal storage usage
   - Efficient data structures
   - Pruning old data

2. **Computation:**
   - O(n) complexity for leaderboard updates
   - Limit to top 10 entries
   - Efficient sorting

## 🧪 Testing Strategy

### Frontend Testing

```typescript
// Unit Tests
- Component rendering
- State management
- Event handlers

// Integration Tests
- Wallet connection flow
- Score submission
- Leaderboard fetching

// E2E Tests
- Complete gameplay
- Score submission
- Leaderboard display
```

### Smart Contract Testing

```rust
// Unit Tests
#[ink::test]
fn submit_score_works() { ... }

// Integration Tests
- Multiple score submissions
- Leaderboard updates
- Event emissions
```

## 📈 Scalability Considerations

### Current Limitations

- Single contract instance
- Top 10 leaderboard only
- No sharding

### Future Scalability

1. **Horizontal Scaling:**
   - Multiple contract instances per region
   - Regional leaderboards

2. **Vertical Scaling:**
   - Increase storage capacity
   - Optimize data structures

3. **Caching Layer:**
   - IPFS for game assets
   - Redis for hot data
   - CDN for frontend

## 🔮 Future Architecture

### Planned Enhancements

1. **Token System:**
   - $SNAKE ERC-20 token
   - Automated rewards distribution
   - Staking mechanisms

2. **Advanced Features:**
   - Multiplayer support
   - Real-time competition
   - Tournament system

3. **Infrastructure:**
   - Decentralized storage (IPFS)
   - Subgraph for indexing
   - GraphQL API

---

**Last Updated:** October 2025  
**Version:** 1.0.0



