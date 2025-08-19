# Deployment Guide - SOS Emergency App

This guide provides step-by-step instructions for deploying your SOS Emergency App prototype to various hosting platforms.

## 🚀 Quick Start

### Option 1: Netlify (Recommended for Prototypes)

1. **Sign up/Login to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub, GitLab, or email

2. **Deploy from Folder**
   - Drag and drop your `sos-women-app` folder to Netlify
   - Wait for deployment to complete
   - Your app will be available at a random URL (e.g., `https://random-name.netlify.app`)

3. **Custom Domain (Optional)**
   - Go to Site Settings > Domain Management
   - Add your custom domain
   - Configure DNS settings as instructed

### Option 2: Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd sos-women-app
   vercel
   ```

3. **Follow Prompts**
   - Link to existing project or create new
   - Set project name
   - Deploy to production

### Option 3: GitHub Pages

1. **Create GitHub Repository**
   - Create new repository on GitHub
   - Upload your files

2. **Enable Pages**
   - Go to Settings > Pages
   - Source: Deploy from branch
   - Branch: main/master
   - Folder: / (root)

3. **Access Your App**
   - Available at `https://username.github.io/repository-name`

## 🌐 Traditional Web Hosting

### Shared Hosting (cPanel, etc.)

1. **Upload Files**
   - Use File Manager or FTP client
   - Upload all files to `public_html` folder
   - Ensure file permissions are correct (644 for files, 755 for folders)

2. **Configure Domain**
   - Point your domain to hosting provider
   - Enable HTTPS (SSL certificate)

3. **Test Your App**
   - Visit your domain in browser
   - Check console for errors

### VPS/Dedicated Server

1. **Server Setup**
   ```bash
   # Install Nginx
   sudo apt update
   sudo apt install nginx

   # Configure Nginx
   sudo nano /etc/nginx/sites-available/sos-app
   ```

2. **Nginx Configuration**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/sos-app;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Enable gzip compression
       gzip on;
       gzip_types text/plain text/css application/javascript;
   }
   ```

3. **Enable Site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/sos-app /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

## 📱 Mobile App Wrapper

### Apache Cordova

1. **Install Cordova**
   ```bash
   npm install -g cordova
   ```

2. **Create Project**
   ```bash
   cordova create sos-app com.example.sosapp SOSApp
   cd sos-app
   ```

3. **Add Platforms**
   ```bash
   cordova platform add android
   cordova platform add ios
   ```

4. **Copy Web Files**
   - Replace `www` folder contents with your app files
   - Update `config.xml` with app details

5. **Build & Test**
   ```bash
   cordova build android
   cordova build ios
   ```

### Capacitor (Modern Alternative)

1. **Install Capacitor**
   ```bash
   npm install @capacitor/core @capacitor/cli
   npx cap init
   ```

2. **Add Platforms**
   ```bash
   npm install @capacitor/android @capacitor/ios
   npx cap add android
   npx cap add ios
   ```

3. **Sync and Build**
   ```bash
   npx cap sync
   npx cap open android  # Opens Android Studio
   npx cap open ios      # Opens Xcode
   ```

## 🔧 Configuration

### Environment Variables

For production deployment, consider these configurations:

```javascript
// config.js
const config = {
    production: {
        emergencyApi: 'https://your-emergency-api.com',
        pushNotifications: 'https://your-push-service.com',
        analytics: 'https://your-analytics.com'
    },
    development: {
        emergencyApi: 'http://localhost:3000',
        pushNotifications: 'http://localhost:3001',
        analytics: 'http://localhost:3002'
    }
};
```

### HTTPS Requirements

**IMPORTANT**: PWA features require HTTPS in production:

- **Netlify/Vercel**: HTTPS enabled by default
- **GitHub Pages**: HTTPS enabled by default
- **Custom Hosting**: Install SSL certificate (Let's Encrypt is free)

### Service Worker

Ensure your service worker is properly registered:

```javascript
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(registration => {
            console.log('SW registered:', registration);
        })
        .catch(error => {
            console.log('SW registration failed:', error);
        });
}
```

## 🧪 Testing Deployment

### Pre-Deployment Checklist

- [ ] All files uploaded
- [ ] HTTPS enabled
- [ ] Service worker working
- [ ] PWA installable
- [ ] Offline functionality working
- [ ] All features tested

### Post-Deployment Testing

1. **Basic Functionality**
   - App loads correctly
   - SOS button works
   - Voice recognition functions
   - All modals open/close

2. **PWA Features**
   - App installable on mobile
   - Offline functionality
   - Push notifications (if configured)

3. **Cross-Device Testing**
   - iOS Safari
   - Android Chrome
   - Desktop browsers

## 🚨 Troubleshooting

### Common Issues

1. **Service Worker Not Working**
   - Check HTTPS requirement
   - Clear browser cache
   - Check console for errors

2. **PWA Not Installable**
   - Verify manifest.json
   - Check HTTPS
   - Test on mobile device

3. **Voice Recognition Failing**
   - Check microphone permissions
   - Test in Chrome (best support)
   - Verify HTTPS requirement

4. **Geolocation Not Working**
   - Check location permissions
   - Test on HTTPS
   - Verify browser support

### Debug Commands

```bash
# Check service worker status
navigator.serviceWorker.getRegistrations()

# Clear all caches
caches.keys().then(names => names.forEach(name => caches.delete(name)))

# Check PWA installation
navigator.getInstalledRelatedApps()
```

## 📊 Performance Optimization

### Before Deployment

1. **Minify CSS/JS** (optional for prototype)
2. **Optimize Images**
3. **Enable Gzip Compression**
4. **Set Cache Headers**

### Monitoring

- **Google PageSpeed Insights**
- **Lighthouse Audits**
- **WebPageTest**
- **Browser DevTools**

## 🔒 Security Considerations

### Production Checklist

- [ ] HTTPS enabled
- [ ] Content Security Policy (CSP) headers
- [ ] X-Frame-Options set
- [ ] HSTS enabled
- [ ] Regular security updates

### Privacy Compliance

- **GDPR**: Data collection notices
- **CCPA**: California privacy compliance
- **Local Laws**: Emergency services regulations

## 📈 Analytics & Monitoring

### Recommended Tools

- **Google Analytics**: User behavior
- **Sentry**: Error tracking
- **LogRocket**: User sessions
- **Hotjar**: Heatmaps and recordings

### Emergency Metrics

Track important safety metrics:
- SOS activations
- Response times
- User locations
- Feature usage

---

## 🎯 Next Steps

After successful deployment:

1. **User Testing**: Gather feedback from target users
2. **Performance Monitoring**: Track app performance
3. **Feature Iteration**: Plan next development phase
4. **Emergency Services Integration**: Connect with local authorities
5. **Community Building**: Engage with safety organizations

---

**Need Help?** Check the main README.md for detailed setup instructions or open an issue in your repository.
