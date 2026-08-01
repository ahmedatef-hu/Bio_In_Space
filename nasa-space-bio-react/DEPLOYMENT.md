# 🚀 Deployment Guide

This guide covers deploying the NASA Space Biology Explorer React app to various hosting platforms.

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- ✅ All features are working locally
- ✅ Production build succeeds: `npm run build`
- ✅ Production preview works: `npm run preview`
- ✅ All assets are in the correct location
- ✅ Environment variables are configured (if any)
- ✅ Routes are working properly

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Why Vercel?**
- Zero configuration for Vite projects
- Automatic HTTPS
- Global CDN
- Free tier available
- Instant deployments

**Steps:**

1. **Install Vercel CLI** (optional):
```bash
npm install -g vercel
```

2. **Deploy via CLI**:
```bash
cd nasa-space-bio-react
vercel
```

3. **Or Deploy via GitHub**:
- Push code to GitHub
- Go to [vercel.com](https://vercel.com)
- Click "Import Project"
- Select your repository
- Vercel auto-detects Vite settings
- Click "Deploy"

**Configuration** (usually auto-detected):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install"
}
```

---

### Option 2: Netlify

**Steps:**

1. **Deploy via Drag & Drop**:
```bash
npm run build
# Drag /dist folder to netlify.com/drop
```

2. **Or Deploy via CLI**:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

3. **Or Deploy via GitHub**:
- Push code to GitHub
- Go to [netlify.com](https://netlify.com)
- Click "New site from Git"
- Select your repository

**Configuration** (netlify.toml):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### Option 3: GitHub Pages

**Steps:**

1. **Install gh-pages**:
```bash
npm install -D gh-pages
```

2. **Update package.json**:
```json
{
  "homepage": "https://yourusername.github.io/nasa-space-bio-react",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. **Update vite.config.js**:
```javascript
export default defineConfig({
  base: '/nasa-space-bio-react/',
  plugins: [react()],
})
```

4. **Deploy**:
```bash
npm run deploy
```

---

### Option 4: Firebase Hosting

**Steps:**

1. **Install Firebase CLI**:
```bash
npm install -g firebase-tools
```

2. **Login and Initialize**:
```bash
firebase login
firebase init hosting
```

3. **Configuration** (firebase.json):
```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

4. **Build and Deploy**:
```bash
npm run build
firebase deploy
```

---

### Option 5: AWS Amplify

**Steps:**

1. **Install Amplify CLI**:
```bash
npm install -g @aws-amplify/cli
```

2. **Initialize**:
```bash
amplify init
amplify add hosting
```

3. **Deploy**:
```bash
npm run build
amplify publish
```

---

### Option 6: Docker Container

**Dockerfile**:
```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf**:
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Build and Run**:
```bash
docker build -t nasa-space-bio .
docker run -p 8080:80 nasa-space-bio
```

---

## ⚙️ Environment Variables

If you need environment variables:

1. **Create `.env` file** (local):
```bash
VITE_API_URL=https://api.example.com
VITE_API_KEY=your_api_key_here
```

2. **Access in code**:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

3. **Configure on hosting platform**:
- **Vercel**: Settings → Environment Variables
- **Netlify**: Site settings → Build & deploy → Environment
- **GitHub Pages**: Use GitHub Secrets

---

## 🔧 Post-Deployment Configuration

### Configure Custom Domain

**Vercel:**
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

**Netlify:**
1. Go to Domain settings
2. Add custom domain
3. Configure DNS

### Enable HTTPS

Most platforms enable HTTPS automatically. If not:
- Use Let's Encrypt (free SSL certificates)
- Configure through hosting platform settings

### Set up Redirects

For single-page applications, redirect all routes to index.html:

**Vercel** (vercel.json):
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Netlify** (_redirects):
```
/*    /index.html   200
```

---

## 📊 Performance Optimization

### 1. Enable Compression

Most platforms enable gzip/brotli by default.

### 2. CDN Configuration

- Vercel, Netlify: Automatic global CDN
- Custom: Use Cloudflare

### 3. Caching Headers

**Vercel** (vercel.json):
```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## 🐛 Troubleshooting

### Issue: Routes return 404

**Solution**: Configure server to redirect all routes to index.html

### Issue: Assets not loading

**Solution**: Check `base` configuration in vite.config.js

### Issue: Build fails

**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: Environment variables not working

**Solution**: Ensure variables start with `VITE_`

---

## 📈 Monitoring & Analytics

### Add Google Analytics

1. **Install**:
```bash
npm install react-ga4
```

2. **Configure** (main.jsx):
```javascript
import ReactGA from 'react-ga4';
ReactGA.initialize('G-XXXXXXXXXX');
```

### Add Error Tracking

**Sentry** (optional):
```bash
npm install @sentry/react
```

---

## ✅ Deployment Checklist

Before going live:

- [ ] Test all pages and features
- [ ] Check mobile responsiveness
- [ ] Test all browser compatibility
- [ ] Verify all links work
- [ ] Check loading performance
- [ ] Test chat functionality
- [ ] Verify 3D Earth works
- [ ] Check charts display correctly
- [ ] Set up analytics (optional)
- [ ] Configure custom domain (optional)
- [ ] Enable HTTPS
- [ ] Test SEO (optional)

---

## 🎯 Recommended: Vercel Deployment

For the easiest deployment experience:

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login
vercel login

# 3. Deploy
cd nasa-space-bio-react
vercel --prod
```

Your site will be live in minutes! 🚀

---

## 📞 Support

For deployment issues:
- Check hosting platform documentation
- Review build logs
- Test locally with `npm run build && npm run preview`
- Ensure all dependencies are in package.json

---

**Happy Deploying! 🎉**
