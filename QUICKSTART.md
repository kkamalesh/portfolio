# Quick Start Guide 🚀

## Step 1: Install Dependencies

```powershell
cd c:\Users\kkrishn1\source\repos\portfolio
npm install
```

## Step 2: Test Locally

```powershell
npm run dev
```

Visit: http://localhost:5173

## Step 3: Customize Your Content

### Update Personal Information:

1. **src/components/Hero.jsx** - Your name, title, links
2. **src/components/About.jsx** - Your bio and stats
3. **src/components/Skills.jsx** - Your skills and proficiency
4. **src/components/Experience.jsx** - Your work history
5. **src/components/Footer.jsx** - Social links

### Add Your Resume:

Replace `public/resume.pdf` with your actual resume PDF file.

### Update Links:

Search for these in all files and replace:
- `https://github.com/yourusername` → Your GitHub URL
- `https://linkedin.com/in/yourusername` → Your LinkedIn URL
- `your.email@example.com` → Your email

## Step 4: Deploy (Choose One)

### Option A: Vercel (Easiest - Recommended)

1. Push to GitHub:
```powershell
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Sign in with GitHub
4. Import your portfolio repository
5. Click Deploy

**Done!** ✨

### Option B: GitHub Pages

1. Install gh-pages:
```powershell
npm install --save-dev gh-pages
```

2. Update `vite.config.js`:
```js
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',  // Use your repo name
})
```

3. Push to GitHub:
```powershell
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

4. Deploy:
```powershell
npm run deploy
```

5. Enable GitHub Pages:
   - Go to repository Settings → Pages
   - Select branch: `gh-pages`, folder: `/`
   - Save

**Live at:** `https://YOUR-USERNAME.github.io/portfolio/`

## Common Issues

### npm install fails:
```powershell
# Clear cache and try again
npm cache clean --force
npm install
```

### Port 5173 already in use:
```powershell
# Kill the process or change port in vite.config.js
```

### Build errors:
```powershell
# Check Node version (need 16+)
node --version

# Update if needed from nodejs.org
```

## Next Steps

- ✅ Customize colors in `tailwind.config.js`
- ✅ Add more sections (Projects, Testimonials, etc.)
- ✅ Set up Google Analytics
- ✅ Add custom domain
- ✅ Optimize images

Need help? Check `DEPLOYMENT.md` for detailed deployment instructions!
