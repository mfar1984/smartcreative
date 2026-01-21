# cPanel Deployment Guide - Smart Digital Creative Website

## 📦 Package Information

**File**: `smartcreative-production.zip` (20MB)  
**Build Date**: January 21, 2026  
**Next.js Version**: 16.1.4  
**Node.js Required**: ≥ 20.9.0

## 📋 Package Contents

```
deployment-package/
├── .next/                    # Next.js build output
│   ├── chunks/              # JavaScript chunks
│   ├── media/               # Optimized media files
│   └── static/              # Static assets
├── node_modules/            # Production dependencies (minimal)
├── public/                  # Static files (images, CSS, JS, vendor)
├── package.json             # Production dependencies list
└── server.js                # Next.js standalone server
```

## 🚀 Deployment Steps

### Step 1: Upload to cPanel

1. Login to your cPanel account
2. Navigate to **File Manager**
3. Go to your domain's root directory (e.g., `public_html` or `domains/yourdomain.com`)
4. Upload `smartcreative-production.zip`
5. Extract the zip file
6. Move all contents from `deployment-package` folder to your domain root

### Step 2: Configure Node.js Application

1. In cPanel, go to **Setup Node.js App**
2. Click **Create Application**
3. Configure the following:
   - **Node.js version**: 20.x (or latest LTS)
   - **Application mode**: Production
   - **Application root**: `/home/username/domains/yourdomain.com` (your domain path)
   - **Application URL**: `yourdomain.com` (or subdomain)
   - **Application startup file**: `server.js`
   - **Environment variables**: (if needed)
     ```
     NODE_ENV=production
     PORT=3000
     ```

4. Click **Create**

### Step 3: Start the Application

1. After creating the app, cPanel will show the application details
2. Click **Start App** or **Restart App**
3. Wait for the application to start (usually 10-30 seconds)
4. Check the status - it should show "Running"

### Step 4: Configure Domain (if needed)

If using a subdomain or custom domain:

1. Go to **Domains** in cPanel
2. Add or modify your domain
3. Point it to the Node.js application port
4. Update DNS if necessary

### Step 5: Verify Deployment

1. Visit your domain: `https://yourdomain.com`
2. Check all pages load correctly:
   - Homepage (/)
   - About sections
   - Services pages
   - Contact page
   - Portfolio page
   - Shop page

## 🔧 Troubleshooting

### Application Won't Start

**Check Node.js version**:
```bash
node --version  # Should be ≥ 20.9.0
```

**Check logs**:
- In cPanel Node.js App interface, click "View Logs"
- Look for error messages

**Common issues**:
- Wrong Node.js version → Update to 20.x
- Missing dependencies → Re-upload package
- Port conflict → Change port in environment variables

### Pages Not Loading

**Check file permissions**:
```bash
chmod -R 755 .next
chmod -R 755 public
chmod 644 server.js
```

**Check .htaccess** (if using Apache):
```apache
# Add to .htaccess if needed
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]
```

### Static Files Not Loading

Ensure `public` folder is in the correct location:
```
/home/username/domains/yourdomain.com/public/
```

All static assets should be accessible at:
- `https://yourdomain.com/assets/img/logo.png`
- `https://yourdomain.com/assets/css/main.css`
- etc.

## 📝 Important Notes

### What's Included

✅ **Included in package**:
- Next.js standalone server
- Production-optimized code
- All static assets (images, CSS, JS)
- Minimal production dependencies
- Vendor libraries (Bootstrap, AOS, etc.)

❌ **NOT included** (not needed for production):
- Development dependencies
- Source TypeScript files
- Build tools
- Test files

### Performance

This deployment uses:
- **Turbopack**: 2-5x faster builds
- **Standalone mode**: Minimal server footprint
- **Static optimization**: Pre-rendered pages
- **Image optimization**: Next.js Image component

### Security

- All dependencies are production-only
- No development tools exposed
- Environment variables for sensitive data
- HTTPS recommended (use cPanel SSL)

## 🔄 Updating the Application

To update your application:

1. Build new version locally:
   ```bash
   npm run build
   ```

2. Create new deployment package (follow same steps)

3. In cPanel:
   - Stop the application
   - Backup current files (optional)
   - Upload and extract new package
   - Restart the application

## 📊 Monitoring

### Check Application Status

In cPanel Node.js App interface:
- **Status**: Should show "Running"
- **Memory usage**: Monitor for issues
- **CPU usage**: Should be low when idle

### View Logs

Click "View Logs" in cPanel to see:
- Application startup messages
- Error logs
- Request logs

### Performance Monitoring

Recommended tools:
- cPanel built-in metrics
- Google Analytics (already configured)
- Uptime monitoring service

## 🆘 Support

If you encounter issues:

1. **Check logs** in cPanel Node.js App interface
2. **Verify Node.js version** is ≥ 20.9.0
3. **Check file permissions** are correct
4. **Review error messages** for specific issues

## 📞 Technical Details

### Server Configuration

- **Server**: Next.js Standalone Server
- **Port**: 3000 (default, configurable)
- **Process Manager**: cPanel Node.js App
- **Environment**: Production

### Dependencies

All production dependencies are included in `node_modules`:
- next@16.1.4
- react@19.2.0
- react-dom@19.2.0
- sharp (image optimization)
- Other minimal runtime dependencies

### File Structure After Deployment

```
yourdomain.com/
├── .next/
│   ├── chunks/
│   ├── media/
│   └── static/
├── node_modules/
├── public/
│   └── assets/
│       ├── css/
│       ├── js/
│       ├── img/
│       └── vendor/
├── package.json
└── server.js
```

## ✅ Deployment Checklist

Before going live:

- [ ] Upload and extract package
- [ ] Configure Node.js app in cPanel
- [ ] Set Node.js version to 20.x
- [ ] Set application startup file to `server.js`
- [ ] Start the application
- [ ] Verify all pages load correctly
- [ ] Check static assets load (images, CSS, JS)
- [ ] Test navigation and links
- [ ] Configure SSL certificate
- [ ] Set up domain/subdomain
- [ ] Monitor logs for errors
- [ ] Test on mobile devices
- [ ] Set up backup schedule

---

**Deployment Package Created**: January 21, 2026  
**Next.js Version**: 16.1.4  
**Status**: ✅ Ready for Production
