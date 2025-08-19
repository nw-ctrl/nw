# NextWave Deployment Guide

This guide provides step-by-step instructions for deploying the NextWave website to Netlify as an alternative to Vercel.

## 🎯 Why Netlify Over Vercel?

- **Free Tier**: Generous free tier with 100GB bandwidth
- **No Ads**: Clean, professional hosting without forced branding
- **Full Control**: Complete ownership of your deployment
- **Australian CDN**: Better performance for Australian users
- **Domain Integration**: Easy custom domain setup
- **Form Handling**: Built-in form processing for contact forms

## 📋 Pre-Deployment Checklist

- [ ] Code is tested and working locally
- [ ] Production build completes successfully
- [ ] All environment variables are documented
- [ ] Domain DNS is ready for configuration
- [ ] Google Analytics tracking ID is available

## 🚀 Deployment Methods

### Method 1: Direct Upload (Fastest)

1. **Build the project**:
```bash
cd nextwave-website
npm run build
```

2. **Visit Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login with GitHub, GitLab, or email

3. **Deploy**:
   - Drag the `dist` folder to the deploy area
   - Wait for deployment to complete
   - Note the generated URL (e.g., `amazing-site-123456.netlify.app`)

### Method 2: Git Integration (Recommended)

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/nextwave-website.git
git push -u origin main
```

2. **Connect to Netlify**:
   - In Netlify dashboard, click "New site from Git"
   - Choose GitHub and authorize
   - Select your repository

3. **Configure Build Settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `20`

4. **Deploy**:
   - Click "Deploy site"
   - Automatic deployments on every push

### Method 3: Netlify CLI (Advanced)

1. **Install CLI**:
```bash
npm install -g netlify-cli
```

2. **Login**:
```bash
netlify login
```

3. **Deploy**:
```bash
# Test deployment
netlify deploy --dir=dist

# Production deployment
netlify deploy --prod --dir=dist
```

## 🌐 Custom Domain Setup (NextWave.au)

### Step 1: Add Domain in Netlify
1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Enter `nextwave.au`
4. Click "Verify"

### Step 2: Configure DNS Records

**At your domain registrar (where you bought nextwave.au):**

#### Option A: Netlify DNS (Recommended)
1. In Netlify, go to Domain settings
2. Click "Set up Netlify DNS"
3. Copy the 4 nameservers provided
4. Update nameservers at your domain registrar
5. Wait 24-48 hours for propagation

#### Option B: External DNS
Add these records at your DNS provider:

```
Type    Name    Value
A       @       75.2.60.5
AAAA    @       2600:1f14:e22:d200::1
CNAME   www     nextwave.netlify.app
```

### Step 3: Enable HTTPS
1. In Netlify Domain settings
2. Click "Verify DNS configuration"
3. Enable "Force HTTPS redirect"
4. SSL certificate will be auto-generated

## ⚙️ Environment Variables

### In Netlify Dashboard:
1. Go to Site settings → Environment variables
2. Add these variables:

```
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_API_BASE_URL=https://api.nextwave.au
VITE_CONTACT_EMAIL=hello@nextwave.au
```

### For Local Development:
Create `.env` file:
```env
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_API_BASE_URL=http://localhost:3001
VITE_CONTACT_EMAIL=hello@nextwave.au
```

## 📧 Form Handling Setup

### Netlify Forms (Built-in)
1. Add `netlify` attribute to forms:
```html
<form netlify name="contact">
  <!-- form fields -->
</form>
```

2. Form submissions appear in Netlify dashboard
3. Set up email notifications in Form settings

### Alternative: Formspree
1. Sign up at [formspree.io](https://formspree.io)
2. Get form endpoint
3. Update form action in Contact component

## 🔧 Performance Optimization

### Netlify Configuration
The `netlify.toml` file includes:
- Build settings
- Redirect rules for SPA
- Security headers
- Cache optimization

### Additional Optimizations:
1. **Enable Asset Optimization**:
   - Go to Site settings → Build & deploy
   - Enable "Asset optimization"
   - Check CSS, JS, and Image optimization

2. **Configure Edge Functions** (if needed):
   - For server-side functionality
   - API endpoints
   - Authentication

## 📊 Analytics Setup

### Google Analytics 4
1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get Measurement ID (G-XXXXXXXXXX)
3. Add to environment variables
4. Verify tracking in GA4 Real-time reports

### Netlify Analytics (Optional)
1. Enable in Site settings → Analytics
2. $9/month for detailed insights
3. Server-side tracking (more accurate)

## 🛡 Security Configuration

### Security Headers (Already Configured)
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### Additional Security:
1. **Enable Branch Deploy Protection**
2. **Set up Deploy Notifications**
3. **Configure Access Control** (if needed)

## 🔄 Continuous Deployment

### Automatic Deployments:
- Every push to `main` branch triggers deployment
- Preview deployments for pull requests
- Deploy contexts for different branches

### Manual Deployments:
```bash
# Deploy specific branch
netlify deploy --prod --dir=dist

# Deploy with message
netlify deploy --prod --dir=dist --message="Updated contact form"
```

## 🐛 Troubleshooting

### Common Issues:

1. **Build Fails**:
   - Check Node version (use 18 or 20)
   - Verify all dependencies are installed
   - Check for TypeScript errors

2. **404 on Refresh**:
   - Ensure `_redirects` file is in place
   - Check SPA redirect rules in `netlify.toml`

3. **Slow Loading**:
   - Enable asset optimization
   - Check bundle size with `npm run build`
   - Optimize images

4. **Domain Not Working**:
   - Verify DNS propagation (use dig or nslookup)
   - Check nameservers are correct
   - Wait 24-48 hours for full propagation

### Debug Commands:
```bash
# Check DNS
dig nextwave.au

# Test local build
npm run build && npm run preview

# Netlify status
netlify status
```

## 📈 Monitoring & Maintenance

### Regular Tasks:
1. **Monitor Performance**: Check Lighthouse scores monthly
2. **Update Dependencies**: Run `npm audit` and update packages
3. **Review Analytics**: Check traffic and conversion metrics
4. **Backup Content**: Export form submissions and analytics data

### Monitoring Tools:
- Netlify Analytics
- Google Analytics 4
- Google Search Console
- Uptime monitoring (UptimeRobot, Pingdom)

## 💰 Cost Breakdown

### Netlify Free Tier:
- 100GB bandwidth/month
- 300 build minutes/month
- 1 concurrent build
- Form submissions: 100/month

### Paid Features (Optional):
- Netlify Analytics: $9/month
- Additional bandwidth: $20/100GB
- Priority support: $19/month

### Domain Costs:
- .au domain: ~$20-40/year
- SSL certificate: Free with Netlify

## 📞 Support Resources

### Netlify Support:
- [Documentation](https://docs.netlify.com)
- [Community Forum](https://community.netlify.com)
- [Status Page](https://netlifystatus.com)

### NextWave Support:
- Email: hello@nextwave.au
- Phone: +61 (0) 123 456 789

---

## 🎉 Go Live Checklist

- [ ] Domain configured and SSL enabled
- [ ] Google Analytics tracking verified
- [ ] Contact form tested and working
- [ ] All affiliate links functional
- [ ] Admin panel accessible
- [ ] Mobile responsiveness verified
- [ ] Performance scores > 90
- [ ] Social media previews working
- [ ] Backup and monitoring configured

**Congratulations! Your NextWave website is now live on Netlify! 🚀**

