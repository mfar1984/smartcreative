# HTTPS Setup Guide

## Method 1: Using .htaccess (Recommended)

### Step 1: Upload .htaccess
1. Upload `.htaccess` file to `/home/smartcre/webnode/public/`
2. Make sure it's in the same directory as `server.js`

### Step 2: Verify Apache Modules
Make sure these modules are enabled in cPanel:
- `mod_rewrite` - For URL rewriting
- `mod_headers` - For security headers
- `mod_proxy` - For proxying to Node.js

### What .htaccess Does:
✅ Redirects all HTTP to HTTPS (301 permanent redirect)
✅ Redirects www to non-www (optional)
✅ Adds security headers (HSTS, XSS Protection, etc.)
✅ Proxies requests to Node.js app on port 3000

---

## Method 2: Using Environment Variables

### Add to cPanel Node.js App Environment Variables:

```
FORCE_HTTPS=true
```

### Then update server.js to handle HTTPS redirect:

```javascript
const express = require('express');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOST || '0.0.0.0';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();

  // Force HTTPS redirect middleware
  if (process.env.FORCE_HTTPS === 'true') {
    server.use((req, res, next) => {
      if (req.headers['x-forwarded-proto'] !== 'https') {
        return res.redirect(301, `https://${req.headers.host}${req.url}`);
      }
      next();
    });
  }

  // Handle all requests
  server.all('*', (req, res) => {
    return handle(req, res);
  });

  server.listen(port, hostname, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
```

---

## Method 3: Using cPanel Force HTTPS

### Via cPanel SSL/TLS:
1. Login to cPanel
2. Go to **SSL/TLS Status**
3. Find your domain
4. Click **Run AutoSSL**
5. Go to **Domains** section
6. Enable **Force HTTPS Redirect** for your domain

---

## Recommended Setup

**Use Method 1 (.htaccess)** because:
- ✅ No code changes needed
- ✅ Works at Apache level (faster)
- ✅ Adds security headers automatically
- ✅ Easy to enable/disable
- ✅ Standard practice for cPanel hosting

---

## Testing HTTPS Redirect

### Test 1: HTTP to HTTPS
```bash
curl -I http://yourdomain.com
# Should return: 301 Moved Permanently
# Location: https://yourdomain.com
```

### Test 2: WWW to non-WWW
```bash
curl -I https://www.yourdomain.com
# Should return: 301 Moved Permanently
# Location: https://yourdomain.com
```

### Test 3: Security Headers
```bash
curl -I https://yourdomain.com
# Should include:
# Strict-Transport-Security: max-age=31536000
# X-Frame-Options: SAMEORIGIN
# X-XSS-Protection: 1; mode=block
```

---

## Troubleshooting

### Issue: Redirect Loop
**Cause**: Both .htaccess and server.js doing redirects

**Solution**: 
- Use only .htaccess method
- Remove HTTPS redirect from server.js

### Issue: .htaccess Not Working
**Cause**: Apache modules not enabled

**Solution**:
1. Contact hosting support
2. Ask to enable: mod_rewrite, mod_headers, mod_proxy
3. Or use cPanel Force HTTPS instead

### Issue: Mixed Content Warnings
**Cause**: Some resources loading via HTTP

**Solution**:
- Check all image/CSS/JS URLs use HTTPS
- Use relative URLs: `/assets/image.png`
- Or protocol-relative: `//domain.com/image.png`

---

## Security Best Practices

### 1. HSTS (HTTP Strict Transport Security)
```apache
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
```
- Forces browsers to use HTTPS for 1 year
- Includes all subdomains
- Can be preloaded in browsers

### 2. SSL Certificate
- Make sure SSL certificate is installed
- Use Let's Encrypt (free) via cPanel
- Auto-renewal enabled

### 3. Update Links
- Change all internal links to HTTPS
- Update canonical URLs
- Update sitemap.xml

---

## Deployment Checklist

- [ ] Upload `.htaccess` to `/home/smartcre/webnode/public/`
- [ ] Verify SSL certificate is installed
- [ ] Test HTTP to HTTPS redirect
- [ ] Test www to non-www redirect
- [ ] Check for mixed content warnings
- [ ] Verify security headers
- [ ] Update Google Search Console
- [ ] Update any external links

---

## Quick Deploy

1. **Upload .htaccess**:
   - Include `.htaccess` in your deployment package
   - Or upload separately via cPanel File Manager

2. **Verify**:
   - Visit `http://yourdomain.com` (should redirect to HTTPS)
   - Check browser shows padlock icon
   - No security warnings

3. **Done!** ✅

---

## Notes

- `.htaccess` works immediately (no restart needed)
- Environment variables require app restart
- cPanel Force HTTPS is easiest but less flexible
- Recommended: Use `.htaccess` for full control

