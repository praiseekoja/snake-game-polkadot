# 🚀 Vercel Deployment Guide for SnakeChain

This guide covers deploying SnakeChain to Vercel.

## ✅ Pre-Deployment Checklist

All of these issues have been **FIXED** in the current version:

- [x] Viewport metadata moved to separate export
- [x] Polkadot.js libraries use dynamic imports (no SSR)
- [x] All `window` and `localStorage` access guarded with `typeof window !== 'undefined'`
- [x] Components use `ssr: false` for client-only rendering
- [x] Loading states implemented
- [x] Build passes successfully

## 🔧 Fixes Applied

### 1. Viewport Metadata Issue

**Problem:** Next.js 14 requires viewport to be exported separately

**Solution:**
```typescript
// app/layout.tsx
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}
```

### 2. SSR Window Undefined Error

**Problem:** Polkadot.js tries to access `window` during server-side rendering

**Solution:** Use dynamic imports with `ssr: false`
```typescript
// app/page.tsx
const PolkadotProvider = dynamic(
  () => import('@/contexts/PolkadotContext').then(mod => ({ default: mod.PolkadotProvider })), 
  { ssr: false }
)
```

### 3. LocalStorage Guards

**Problem:** `localStorage` not available during SSR

**Solution:** Guard all localStorage access
```typescript
if (typeof window !== 'undefined') {
  localStorage.setItem('key', 'value')
}
```

## 📦 Deployment Steps

### Option 1: GitHub Integration (Recommended)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "fix: resolve SSR and viewport issues for Vercel deployment"
   git push origin main
   ```

2. **Import in Vercel:**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"

3. **Configure Environment Variables (Optional):**
   - Add in Vercel Dashboard → Project Settings → Environment Variables
   ```
   NEXT_PUBLIC_WS_PROVIDER=wss://your-node.com
   NEXT_PUBLIC_CONTRACT_ADDRESS=your_contract_address
   ```

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

## ⚙️ Build Configuration

Vercel uses these settings automatically:

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm install",
  "devCommand": "npm run dev"
}
```

## 🔍 Post-Deployment Verification

After deployment, verify:

1. **Homepage loads** without errors
2. **Game renders** correctly
3. **Wallet connect button** appears
4. **Leaderboard displays** (with mock data)
5. **Mobile view** is responsive
6. **No console errors** in browser DevTools

## 🐛 Troubleshooting

### Build Still Fails with "window is not defined"

Check if any new components or imports are missing SSR guards:

```typescript
// Add to all components that use browser APIs
const YourComponent = dynamic(() => import('./YourComponent'), { ssr: false })
```

### Environment Variables Not Working

- Ensure they start with `NEXT_PUBLIC_` for client-side access
- Rebuild after adding env vars in Vercel dashboard

### Slow Initial Load

This is expected due to dynamic imports. Consider:
- Adding a loading skeleton
- Enabling ISR (Incremental Static Regeneration)
- Using `loading.tsx` files

## 📊 Performance Tips

1. **Enable Edge Runtime** (optional):
   ```typescript
   // app/page.tsx
   export const runtime = 'edge'  // Only if no Node.js APIs needed
   ```

2. **Add Loading States:**
   Already implemented in `app/page.tsx`

3. **Optimize Images:**
   Use Next.js `<Image>` component for any images

4. **Enable Analytics:**
   Vercel Analytics is free for hobby projects

## 🔒 Security Headers (Optional)

Add in `next.config.js`:

```javascript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
      ],
    },
  ]
}
```

## 🌐 Custom Domain (Optional)

1. Go to Vercel Dashboard → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

## 📈 Monitoring

Vercel provides:
- **Build logs** - Check deployment status
- **Function logs** - Debug runtime issues
- **Analytics** - Track performance
- **Web Vitals** - Monitor user experience

Access at: https://vercel.com/[your-username]/[project-name]/analytics

## ✅ Success Indicators

Your deployment is successful when:
- ✅ Build completes without errors
- ✅ Preview URL works correctly
- ✅ Game is playable
- ✅ Wallet connection works (with Polkadot.js extension)
- ✅ Leaderboard displays
- ✅ Mobile view is responsive

## 🎉 Done!

Your SnakeChain game should now be live on Vercel!

Share your deployment: `https://your-project.vercel.app`

---

**Need Help?**
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [GitHub Issues](https://github.com/yourusername/snakechain/issues)

