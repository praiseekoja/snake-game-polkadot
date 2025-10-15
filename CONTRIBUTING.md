z# 🤝 Contributing to SnakeChain

Thank you for your interest in contributing to SnakeChain! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Pull Request Process](#pull-request-process)
6. [Areas for Contribution](#areas-for-contribution)

---

## 📜 Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity, level of experience, nationality, personal appearance, race, religion, or sexual identity.

### Our Standards

**Positive behavior includes:**
- Being respectful and inclusive
- Welcoming newcomers
- Accepting constructive criticism
- Focusing on what's best for the community

**Unacceptable behavior includes:**
- Harassment or discriminatory language
- Trolling or inflammatory comments
- Public or private harassment
- Publishing others' private information

---

## 🚀 Getting Started

### 1. Fork the Repository

Click the "Fork" button in the top-right corner of the repository page.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/snakechain.git
cd snakechain
```

### 3. Add Upstream Remote

```bash
git remote add upstream https://github.com/original/snakechain.git
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

---

## 💻 Development Workflow

### Running Locally

```bash
# Start development server
npm run dev

# Run type checking
npm run type-check

# Run linting
npm run lint
```

### Making Changes

1. Make your changes in your feature branch
2. Test your changes thoroughly
3. Ensure code follows project standards
4. Commit with clear, descriptive messages

### Commit Message Format

Use conventional commits:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```bash
git commit -m "feat(game): add power-ups system"
git commit -m "fix(wallet): resolve connection timeout issue"
git commit -m "docs(readme): update deployment instructions"
```

### Syncing with Upstream

```bash
git fetch upstream
git rebase upstream/main
```

---

## 📏 Coding Standards

### TypeScript

- Use TypeScript for all new files
- Prefer explicit types over `any`
- Use interfaces for object shapes
- Export types when used across files

```typescript
// Good
interface GameState {
  score: number;
  isPlaying: boolean;
}

// Avoid
const gameState: any = { ... }
```

### React Components

- Use functional components with hooks
- Keep components small and focused
- Use meaningful component and prop names
- Add comments for complex logic

```typescript
// Good
const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  // Component logic
}

// File structure
components/
  ComponentName/
    ComponentName.tsx
    ComponentName.test.tsx (optional)
```

### Styling

- Use TailwindCSS utility classes
- Follow mobile-first approach
- Use semantic class names for custom CSS
- Maintain consistent spacing

```typescript
// Good
<div className="flex items-center justify-between p-4 md:p-6">

// Avoid inline styles unless necessary
<div style={{ padding: '16px' }}>
```

### Smart Contracts (Ink!)

- Follow Rust naming conventions
- Add comprehensive tests
- Document public functions
- Handle errors appropriately

```rust
/// Submit a score to the blockchain
/// 
/// # Arguments
/// * `score` - The player's score (must be > 0)
/// 
/// # Returns
/// * `Ok(())` if successful
/// * `Err(Error::InvalidScore)` if score is 0
#[ink(message)]
pub fn submit_score(&mut self, score: u32) -> Result<()> {
    // Implementation
}
```

---

## 🔄 Pull Request Process

### Before Submitting

1. **Test Your Changes**
   ```bash
   npm run type-check
   npm run lint
   npm run build
   ```

2. **Update Documentation**
   - Update README if adding features
   - Add JSDoc comments for functions
   - Update CHANGELOG if applicable

3. **Ensure No Conflicts**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

### Submitting the PR

1. **Push Your Branch**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How has this been tested?

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
```

### Review Process

- Maintainers will review your PR
- Address any requested changes
- Once approved, your PR will be merged
- Your contribution will be credited!

---

## 🎯 Areas for Contribution

### High Priority

- [ ] Token reward distribution system
- [ ] Game session verification (anti-cheat)
- [ ] Weekly leaderboard reset mechanism
- [ ] NFT achievement system
- [ ] Multiplayer functionality

### Medium Priority

- [ ] Additional game modes
- [ ] Social sharing features
- [ ] Player profile pages
- [ ] Tournament system
- [ ] Mobile app (React Native)

### Low Priority

- [ ] Theme customization
- [ ] Sound effects and music
- [ ] Power-ups and special items
- [ ] Game replay feature
- [ ] Analytics dashboard

### Documentation

- [ ] Video tutorials
- [ ] API documentation
- [ ] Smart contract documentation
- [ ] Deployment guides
- [ ] Troubleshooting guides

### Testing

- [ ] Unit tests for components
- [ ] Integration tests
- [ ] E2E tests
- [ ] Smart contract tests
- [ ] Performance testing

---

## 🐛 Reporting Bugs

### Before Reporting

1. Check existing issues
2. Verify it's reproducible
3. Test on latest version

### Bug Report Template

```markdown
**Describe the bug**
Clear description of the bug

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen

**Screenshots**
If applicable

**Environment:**
- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Wallet: [e.g., Polkadot.js 0.46]
- Version: [e.g., 0.1.0]

**Additional context**
Any other relevant information
```

---

## 💡 Feature Requests

We welcome feature suggestions! Please:

1. Check if it's already requested
2. Explain the use case
3. Describe the proposed solution
4. Consider implementation complexity

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
Describe the problem

**Describe the solution you'd like**
Clear description of the feature

**Describe alternatives you've considered**
Alternative solutions or features

**Additional context**
Mockups, examples, or references
```

---

## ❓ Questions

Have questions? Reach out through:

- 💬 [Discord Community](https://discord.gg/snakechain)
- 📧 Email: dev@snakechain.io
- 🐦 Twitter: [@SnakeChainGame](https://twitter.com/SnakeChainGame)

---

## 🏆 Recognition

Contributors will be:
- Listed in our README
- Mentioned in release notes
- Given contributor badge on Discord
- Eligible for community rewards

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Polkadot.js Documentation](https://polkadot.js.org/docs/)
- [Ink! Documentation](https://use.ink/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

---

Thank you for contributing to SnakeChain! 🐍✨

