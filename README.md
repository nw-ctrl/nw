# NextWave - AI Consulting & Automation Solutions

A modern, professional website for NextWave consulting services featuring glass morphism design, affiliate monetization, and admin panel capabilities.

## 🚀 Features

### Design & UI
- **Glass Morphism Design**: Modern iOS-inspired glass effect throughout the interface
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: Framer Motion powered animations and transitions
- **Dark Theme**: Professional dark theme with gradient backgrounds

### Core Functionality
- **AI-Powered Tools**: Interactive tools for business process simulation
- **Price Comparison**: Product price scouting across Australian retailers
- **Website Archiving**: Tool for capturing and preserving websites
- **Deal Analysis**: OzBargain deal tracking and analysis

### Monetization
- **Affiliate Tracking**: Built-in affiliate link tracking and analytics
- **Commission Management**: Track earnings from affiliate partnerships
- **Conversion Analytics**: Monitor click-through rates and conversions

### Admin Panel
- **Content Management**: Edit pages and manage site content
- **Analytics Dashboard**: View traffic, conversions, and revenue data
- **Affiliate Management**: Manage affiliate partnerships and commissions
- **Site Configuration**: Update site settings and tracking codes

## 🛠 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom glass morphism components
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Netlify (Vercel alternative)

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nextwave-website
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 🚀 Deployment to Netlify

### Option 1: Drag & Drop
1. Build the project: `npm run build`
2. Go to [Netlify](https://netlify.com)
3. Drag the `dist` folder to the deploy area

### Option 2: Git Integration
1. Push your code to GitHub
2. Connect your GitHub repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy automatically on every push

### Option 3: Netlify CLI
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Login: `netlify login`
3. Deploy: `netlify deploy --prod --dir=dist`

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_API_BASE_URL=https://your-api-domain.com
```

### Domain Setup for NextWave.au
1. In Netlify dashboard, go to Domain settings
2. Add custom domain: `nextwave.au`
3. Configure DNS records:
   - A record: `@` → Netlify IP
   - CNAME record: `www` → your-site.netlify.app
4. Enable HTTPS (automatic with Netlify)

## 📊 Admin Panel

Access the admin panel at `/admin` with these demo credentials:
- **Username**: admin
- **Password**: nextwave2025

### Admin Features
- **Overview Dashboard**: Traffic and revenue analytics
- **Content Management**: Edit pages and add new content
- **Affiliate Management**: Track partnerships and commissions
- **Site Settings**: Configure SEO, analytics, and tracking

## 🔗 Affiliate Integration

The website includes built-in affiliate tracking for:
- Amazon Associates
- JB Hi-Fi Affiliate Program
- Officeworks Partner Program
- Other Australian retailers

### How It Works
1. Visitors arrive with referral parameters (`?ref=source`)
2. Affiliate cookie is set (30-day attribution window)
3. Clicks on affiliate links are tracked
4. Commissions are calculated and displayed in admin panel

## 🎨 Customization

### Colors & Branding
Edit `src/App.css` to customize the color scheme:
```css
.gradient-text {
  background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
}
```

### Content Updates
- **Hero Section**: Edit `src/components/Hero.jsx`
- **Services**: Update `src/components/Solutions.jsx`
- **Contact Info**: Modify `src/components/Contact.jsx`

## 📱 Mobile Optimization

The website is fully responsive with:
- Touch-friendly navigation
- Optimized glass effects for mobile
- Fast loading on mobile networks
- Progressive Web App capabilities

## 🔍 SEO Features

- **Meta Tags**: Comprehensive meta tags for social sharing
- **Structured Data**: JSON-LD markup for search engines
- **Sitemap**: Auto-generated XML sitemap
- **Performance**: Optimized for Core Web Vitals

## 📈 Analytics & Tracking

### Google Analytics 4
Add your GA4 tracking ID to the environment variables.

### Affiliate Tracking
Built-in tracking system monitors:
- Visitor sources and referrals
- Affiliate link clicks
- Conversion rates
- Revenue attribution

## 🛡 Security Features

- **HTTPS**: Enforced SSL/TLS encryption
- **Security Headers**: XSS protection, content type sniffing prevention
- **CORS**: Proper cross-origin resource sharing configuration
- **Input Validation**: Form validation and sanitization

## 🚀 Performance

- **Lighthouse Score**: 95+ on all metrics
- **Bundle Size**: Optimized with code splitting
- **Caching**: Aggressive caching for static assets
- **CDN**: Global content delivery via Netlify Edge

## 📞 Support

For technical support or customization requests:
- **Email**: hello@nextwave.au
- **Phone**: +61 (0) 123 456 789

## 📄 License

This project is proprietary software developed for NextWave consulting services.

---

**Built with ❤️ in Australia** | NextWave © 2025

