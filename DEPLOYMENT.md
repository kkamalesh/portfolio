# Deployment Guide

This guide will help you deploy your portfolio to either **Vercel** (recommended) or **GitHub Pages**.

---

## Option 1: Vercel (Recommended) ⚡

### Why Vercel?
- ✅ Fastest deployment (30 seconds)
- ✅ Automatic deployments on every git push
- ✅ Preview deployments for branches
- ✅ Free custom domain & SSL
- ✅ Excellent performance

### Steps:

1. **Push your code to GitHub:**
```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Sign Up" and sign in with GitHub
   - Click "Add New..." → "Project"
   - Import your portfolio repository
   - Vercel auto-detects Vite settings
   - Click "Deploy"

3. **Done!** Your site is live at: `https://your-portfolio.vercel.app`

### Future Updates:
Just push to GitHub and Vercel auto-deploys:
```powershell
git add .
git commit -m "Updated content"
git push
```

---

## Option 2: GitHub Pages 🐙

### Steps:

1. **Update vite.config.js** - Set your repository name:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',  // ⚠️ CHANGE THIS to your repo name
})
```

2. **Install gh-pages:**
```powershell
npm install --save-dev gh-pages
```

3. **Push your code to GitHub:**
```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

4. **Deploy:**
```powershell
npm run deploy
```

5. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Source", select:
     - Branch: `gh-pages`
     - Folder: `/ (root)`
   - Click **Save**

6. **Your site will be live at:**
   `https://yourusername.github.io/your-repo-name/`

### Future Updates:
```powershell
git add .
git commit -m "Updated content"
git push origin main
npm run deploy
```

---

## Option 3: Netlify 🌐

### Steps:

1. **Push code to GitHub** (same as above)

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Build settings (auto-detected):
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Done!** Your site is live at: `https://random-name.netlify.app`

---

## Custom Domain (Any Platform)

### Purchase a Domain:
- Namecheap, GoDaddy, Google Domains, etc. (~$10-15/year)

### For Vercel:
1. Go to your project → Settings → Domains
2. Add your domain
3. Update DNS records (Vercel provides instructions)

### For GitHub Pages:
1. Create `public/CNAME` file with your domain:
   ```
   www.yourname.com
   ```
2. Update DNS records at your domain registrar:
   - Add CNAME record: `www` → `yourusername.github.io`
   - Add A records for apex domain

### For Netlify:
1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records (Netlify provides instructions)

---

## Troubleshooting

### GitHub Pages shows 404:
- Make sure `base` in `vite.config.js` matches your repository name
- Check that GitHub Pages is enabled and set to `gh-pages` branch

### Vercel deployment fails:
- Check build logs
- Ensure `package.json` has correct build script
- Try running `npm run build` locally first

### Netlify build fails:
- Same as Vercel - check build logs
- Verify Node version compatibility

---

## Performance Tips

✅ Images are already optimized
✅ Code splitting is automatic with Vite
✅ All platforms provide CDN and HTTPS
✅ Lazy loading components (if needed):
```jsx
const Component = React.lazy(() => import('./Component'))
```

---

## My Recommendation

**For Portfolio:** Use **Vercel** - it's the easiest and fastest!

**Comparison:**

| Feature | Vercel | Netlify | GitHub Pages |
|---------|--------|---------|--------------|
| Setup Time | 2 min | 2 min | 5 min |
| Deploy Speed | 30s | 45s | 1-2 min |
| Auto Deploy | ✅ | ✅ | ❌ (manual) |
| Free SSL | ✅ | ✅ | ✅ |
| Analytics | ✅ | ✅ | ❌ |
| Forms | ❌ | ✅ | ❌ |

---

Need help? Check the issues or contact me!
