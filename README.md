# Frontend Developer Portfolio

A modern, minimalist portfolio website built with React, Vite, and Tailwind CSS.

## Features

- 🎨 Modern minimalist design
- 📱 Fully responsive
- ⚡ Fast performance with Vite
- 🎭 Smooth animations with Framer Motion
- 📄 Resume download functionality
- 🎯 Clean, organized code structure

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository
```bash
cd portfolio
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Customization

### Update Your Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Update name, title, and description
   - Add your social media links

2. **About Section** (`src/components/About.jsx`):
   - Update your bio
   - Modify statistics (years, projects, etc.)

3. **Skills Section** (`src/components/Skills.jsx`):
   - Add/remove skills
   - Update proficiency levels

4. **Experience Section** (`src/components/Experience.jsx`):
   - Add your work experience
   - Update job titles, companies, and descriptions

5. **Footer** (`src/components/Footer.jsx`):
   - Update social links

### Add Your Resume

Place your resume PDF file in the `public` folder and name it `resume.pdf`, or update the links in the components to point to your resume file.

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Build command: `npm run build`
6. Publish directory: `dist`

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Update `vite.config.js` base path:
```js
base: '/your-repo-name/'
```

3. Add deploy scripts to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

4. Deploy:
```bash
npm run deploy
```

## License

MIT License - feel free to use this template for your own portfolio!

## Contact

- GitHub: [yourusername](https://github.com/yourusername)
- LinkedIn: [yourname](https://linkedin.com/in/yourname)
- Email: your.email@example.com
