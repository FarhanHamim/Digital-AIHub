# Netlify Deployment Guide

## Option 1: Git-based Deployment (Recommended)

1. **Push to GitHub/GitLab/Bitbucket**
   - Create a repository
   - Push your code: `git push origin main`

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository
   - Netlify will auto-detect Next.js settings
   - Click "Deploy site"

3. **Build Settings** (Auto-detected, but verify):
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18

## Option 2: Manual Drag & Drop Deployment

### Files to Upload (Drag & Drop to Netlify):

**Upload these folders/files:**
- ✅ `app/` - All your pages
- ✅ `components/` - React components
- ✅ `data/` - Data files
- ✅ `public/` - Static assets (if any)
- ✅ `package.json` - Dependencies
- ✅ `package-lock.json` - Lock file
- ✅ `next.config.js` - Next.js config
- ✅ `tailwind.config.js` - Tailwind config
- ✅ `tsconfig.json` - TypeScript config
- ✅ `postcss.config.js` - PostCSS config
- ✅ `netlify.toml` - Netlify configuration

**DO NOT upload:**
- ❌ `node_modules/` - Will be installed by Netlify
- ❌ `.next/` - Will be built by Netlify
- ❌ `.git/` - Not needed
- ❌ `*.log` - Log files

### Steps:
1. Go to Netlify dashboard
2. Click "Add new site" → "Deploy manually"
3. Drag and drop your project folder (excluding node_modules and .next)
4. Netlify will build and deploy automatically

## After Deployment

- ✅ Users can signup
- ✅ Users can login
- ✅ Users can access dashboard
- ✅ All pages will work
- ✅ Authentication uses localStorage (client-side only)

## Important Notes

- Authentication is client-side only (localStorage)
- No backend/database - data stored in browser
- Each user's data is isolated to their browser
- For production, consider adding a backend API

