# .htaccess Setup Guide

## 📁 File Locations

Saya dah buatkan 2 file `.htaccess` untuk anda:

### 1. `.htaccess` - Untuk App Folder
**Location**: `/home/smartcre/webnode/public/.htaccess`
- Redirect HTTPS untuk app
- Security headers
- **Upload ini dalam deployment package**

### 2. `.htaccess-root` - Untuk Domain Root
**Location**: `/home/smartcre/webnode/.htaccess`
- Redirect HTTPS untuk seluruh domain
- Security headers
- **Upload manual via cPanel File Manager**

## 🚀 Deployment Steps

### Step 1: Upload .htaccess untuk App
File `.htaccess` akan automatically included dalam deployment package.

Lokasi: `/home/smartcre/webnode/public/.htaccess`

### Step 2: Upload .htaccess untuk Domain Root (Optional)
1. Login cPanel → File Manager
2. Navigate to `/home/smartcre/webnode/`
3. Upload file `.htaccess-root`
4. Rename to `.htaccess`

## ✅ Recommended Setup

**Pilihan A: Letak dalam Domain Root sahaja**
```
/home/smartcre/webnode/
├── .htaccess          ← Letak sini
└── public/
    ├── .next/
    ├── server.js
    └── ...
```

**Kenapa?**
- ✅ Redirect seluruh domain ke HTTPS
- ✅ Lebih simple
- ✅ Cover semua subdirectory

**Pilihan B: Letak dalam kedua-dua**
```
/home/smartcre/webnode/
├── .htaccess          ← Domain level
└── public/
    ├── .htaccess      ← App level
    ├── .next/
    └── ...
```

**Kenapa?**
- ✅ Double protection
- ✅ App-specific rules
- ✅ Backup if domain .htaccess removed

## 📝 What's Inside .htaccess

### 1. HTTPS Redirect
```apache
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```
- Redirect semua HTTP → HTTPS
- 301 = Permanent redirect
- SEO friendly

### 2. WWW Redirect (Optional)
```apache
# Uncomment untuk enable
# RewriteCond %{HTTP_HOST} ^www\.(.*)$ [NC]
# RewriteRule ^(.*)$ https://%1/$1 [R=301,L]
```
- Redirect www.domain.com → domain.com
- Uncomment jika nak guna

### 3. Security Headers
```apache
Header always set Strict-Transport-Security "max-age=31536000"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set X-XSS-Protection "1; mode=block"
Header always set X-Content-Type-Options "nosniff"
```
- HSTS: Force HTTPS for 1 year
- X-Frame-Options: Prevent clickjacking
- XSS Protection: Block XSS attacks
- Content-Type: Prevent MIME sniffing

## ⚠️ IMPORTANT: Proxy Settings

**JANGAN LETAK** proxy settings dalam .htaccess:
```apache
# ❌ JANGAN GUNA INI untuk cPanel Node.js App
ProxyPass / http://localhost:3000/
ProxyPassReverse / http://localhost:3000/
```

**Kenapa?**
- cPanel dah auto-handle proxy
- Boleh cause conflict
- Tidak perlu untuk Node.js app setup

## 🧪 Testing

### Test 1: HTTP to HTTPS Redirect
```bash
# Visit dalam browser
http://smartcreative.my

# Should redirect to:
https://smartcreative.my
```

### Test 2: Check Security Headers
```bash
# Guna browser DevTools
F12 → Network → Reload page → Click request → Headers

# Should see:
strict-transport-security: max-age=31536000
x-frame-options: SAMEORIGIN
x-xss-protection: 1; mode=block
x-content-type-options: nosniff
```

### Test 3: SSL Certificate
```bash
# Check padlock icon dalam browser
# Should show: "Connection is secure"
```

## 🔧 Troubleshooting

### Issue: Redirect Loop
**Symptoms**: Page keeps redirecting

**Solution**:
1. Check hanya ada 1 .htaccess dengan HTTPS redirect
2. Pastikan SSL certificate installed
3. Check cPanel Force HTTPS tidak enabled

### Issue: .htaccess Not Working
**Symptoms**: HTTP tidak redirect ke HTTPS

**Solution**:
1. Check file name betul: `.htaccess` (dengan dot)
2. Check file permissions: 644
3. Check Apache mod_rewrite enabled
4. Contact hosting support

### Issue: 500 Internal Server Error
**Symptoms**: Website error after upload .htaccess

**Solution**:
1. Check syntax dalam .htaccess
2. Remove proxy settings jika ada
3. Check Apache modules enabled
4. Rename .htaccess temporarily untuk test

## 📋 Deployment Checklist

- [ ] File `.htaccess` created
- [ ] Proxy settings removed
- [ ] WWW redirect configured (if needed)
- [ ] Upload to `/home/smartcre/webnode/` or `/home/smartcre/webnode/public/`
- [ ] File permissions: 644
- [ ] Test HTTP → HTTPS redirect
- [ ] Check security headers
- [ ] Verify SSL certificate
- [ ] No redirect loops
- [ ] No 500 errors

## 🎯 Quick Summary

**Untuk automatic HTTPS:**

1. **Upload `.htaccess`** ke `/home/smartcre/webnode/`
2. **Pastikan SSL certificate** installed
3. **Test** - visit http://yourdomain.com
4. **Should redirect** to https://yourdomain.com
5. **Done!** ✅

**File permissions:**
```bash
chmod 644 .htaccess
```

**Location options:**
- Domain root: `/home/smartcre/webnode/.htaccess` ← Recommended
- App root: `/home/smartcre/webnode/public/.htaccess` ← Alternative

---

**Note**: Jangan include proxy settings dalam .htaccess untuk cPanel Node.js app. cPanel handle proxy automatically.
