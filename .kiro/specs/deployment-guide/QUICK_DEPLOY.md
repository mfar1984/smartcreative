# Quick Deploy Guide

## ✅ Package Ready: `smartcreative-public.zip`

Your production deployment package is ready at:
```
smartcreative-website/smartcreative-public.zip
```

**Size**: ~21MB  
**Status**: ✅ Verified with BUILD_ID

## What's Inside

✅ `.next/` - Production build with BUILD_ID  
✅ `node_modules/` - All required dependencies (Next.js, React, Sharp)  
✅ `public/` - Static assets (images, CSS, JS, vendor files)  
✅ `package.json` - Package configuration  
✅ `server.js` - Custom Node.js server  

## Deploy to cPanel (3 Steps)

### Step 1: Upload & Extract
1. Login to cPanel File Manager
2. Navigate to `/home/smartcre/webnode/public/`
3. Upload `smartcreative-public.zip`
4. Right-click → Extract
5. Delete the zip file after extraction

**Important**: Files must be directly in `/home/smartcre/webnode/public/`, not in a subfolder.

### Step 2: Configure Node.js App
1. Go to "Setup Node.js App" in cPanel
2. Click "Create Application" (or edit existing)
3. Configure:
   - **Node.js version**: 20.19.4 (or latest 20.x)
   - **Application mode**: Production
   - **Application root**: `webnode/public`
   - **Application URL**: Your domain
   - **Application startup file**: `server.js`
   - **Environment variables**: (leave default)
4. Click "Create" or "Save"

### Step 3: Start Application
1. Click "Stop App" (if running)
2. Click "Start App" button
3. Wait 10-15 seconds for startup
4. Visit your domain to verify

## Verify Deployment

Check these URLs work:
- ✅ Homepage: `https://yourdomain.com/`
- ✅ Contact: `https://yourdomain.com/contact`
- ✅ Portfolio: `https://yourdomain.com/portfolio`
- ✅ Services: `https://yourdomain.com/services/digital-creative`

## Common Issues

### 503 Error: "Could not find production build"
**Solution**: 
- Verify `.next/BUILD_ID` file exists in `/home/smartcre/webnode/public/.next/`
- Check Application root is set to `webnode/public` (not just `webnode`)
- Restart the application

### Port Already in Use
**Solution**: 
- Stop the old application first
- Or edit `server.js` to use different port

### Application Won't Start
**Solution**:
- Check Node.js version is 20.x
- Verify all files extracted correctly
- Check cPanel error logs

## File Structure After Extraction

```
/home/smartcre/webnode/public/
├── .next/
│   ├── BUILD_ID          ← Must exist!
│   ├── build-manifest.json
│   ├── required-server-files.json
│   └── server/
├── node_modules/
│   ├── next/
│   ├── react/
│   └── ...
├── public/
│   └── assets/
├── package.json
└── server.js
```

## Need Help?

See detailed guides:
- `DEPLOYMENT_GUIDE.md` - Complete deployment instructions
- `CPANEL_FIX.md` - cPanel configuration details
- `TROUBLESHOOT_503.md` - Fix 503 errors

## Version Info

- Next.js: 16.1.4
- React: 19.2.0
- Node.js: 20.19.4+
- Build Date: January 21, 2026
