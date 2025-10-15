# 🚀 Deployment Guide - SkillBridge

This guide provides instructions for deploying SkillBridge to various hosting platforms.

## 📋 Prerequisites

Before deploying, ensure:
- All dependencies are installed (`npm install`)
- The app runs locally without errors (`npm run dev`)
- You have accounts on your chosen hosting platform

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

**Vercel** offers the easiest deployment for Vite + React apps with automatic CI/CD.

#### Steps:

1. **Install Vercel CLI** (optional)
   ```bash
   npm install -g vercel
   ```

2. **Deploy via CLI**
   ```bash
   vercel
   ```
   Follow the prompts to link your project.

3. **Deploy via GitHub**
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

#### Configuration:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

### Option 2: Netlify

**Netlify** provides excellent performance and easy integration.

#### Steps:

1. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

2. **Deploy via GitHub**
   - Push code to GitHub
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import from Git"
   - Select your repository
   - Configure build settings:
     - **Build Command:** `npm run build`
     - **Publish Directory:** `dist`
   - Click "Deploy site"

#### Configuration File (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: GitHub Pages

**GitHub Pages** is free and integrates directly with your repository.

#### Steps:

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/skillbridge",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/skillbridge/',
     // ... rest of config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

### Option 4: Render

**Render** offers free hosting with auto-deploy from Git.

#### Steps:

1. Go to [render.com](https://render.com)
2. Click "New" → "Static Site"
3. Connect your GitHub repository
4. Configure:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
5. Click "Create Static Site"

### Option 5: Cloudflare Pages

**Cloudflare Pages** provides fast global CDN with zero configuration.

#### Steps:

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Click "Create a project"
3. Connect your GitHub repository
4. Configure:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click "Save and Deploy"

## 🔧 Environment Variables

If you add environment variables in the future:

1. Create `.env.production` file (don't commit this)
2. Add variables to your hosting platform's dashboard
3. Prefix with `VITE_` for client-side access

Example:
```env
VITE_API_BASE_URL=https://api.example.com
VITE_AI_API_KEY=your_key_here
```

## 🚦 Pre-deployment Checklist

- [ ] Test production build locally (`npm run build && npm run preview`)
- [ ] Verify all routes work correctly
- [ ] Check responsive design on different devices
- [ ] Test all features and interactions
- [ ] Verify no console errors
- [ ] Check bundle size is optimized
- [ ] Update README with live demo link
- [ ] Add proper meta tags for SEO
- [ ] Test loading performance

## 📊 Performance Optimization

### Before Deploying:

1. **Optimize Images**
   - Compress images using tools like TinyPNG
   - Use WebP format when possible
   - Add lazy loading for images

2. **Code Splitting**
   - Already implemented via React.lazy()
   - Verify chunks are created properly

3. **Bundle Analysis**
   ```bash
   npm run build
   npx vite-bundle-visualizer
   ```

4. **Lighthouse Audit**
   - Run Chrome DevTools Lighthouse
   - Aim for scores above 90

## 🔒 Security Best Practices

- Don't commit `.env` files
- Use environment variables for sensitive data
- Enable HTTPS (automatic on most platforms)
- Add security headers (CSP, X-Frame-Options)
- Keep dependencies updated

## 🐛 Troubleshooting

### Build Fails

**Issue:** Build process fails
**Solution:** 
- Check Node.js version (requires v14+)
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check for syntax errors in your code

### Routes Don't Work

**Issue:** Routes return 404 on refresh
**Solution:**
- Add redirect rules for SPA routing
- For Netlify: Add `_redirects` file
- For Vercel: Add `vercel.json` configuration

### Assets Not Loading

**Issue:** CSS/JS files not loading
**Solution:**
- Check `base` path in `vite.config.js`
- Ensure `dist` folder is being deployed
- Clear browser cache

## 📈 Monitoring

After deployment, consider adding:
- Google Analytics for user tracking
- Sentry for error monitoring
- Hotjar for user behavior analysis
- Vercel Analytics for performance metrics

## 🔄 Continuous Deployment

Most platforms offer automatic deployment:

1. **Connect Git Repository**
2. **Enable Auto-deploy**
3. **Every push to main branch triggers new deployment**
4. **Preview deployments for PRs**

## 📝 Post-deployment

1. Test the live site thoroughly
2. Share the URL with team/users
3. Monitor for issues
4. Set up custom domain (optional)
5. Enable SSL certificate
6. Configure CDN settings

## 🌟 Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS with your provider

## 📧 Support

For deployment issues:
- Check platform-specific documentation
- Review build logs for errors
- Consult community forums
- Open an issue on GitHub

---

**Happy Deploying! 🎉**

Your SkillBridge app is now ready to help users worldwide improve their career readiness!
