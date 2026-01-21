# 📋 Deployment Checklist

## ✅ Pre-Deployment Verification

- [x] Package created: `smartcreative-public.zip`
- [x] BUILD_ID exists in package
- [x] File size: ~21MB
- [x] Zip file integrity: OK
- [x] All dependencies included
- [x] Documentation updated

## 📦 Package Information

**File**: `smartcreative-public.zip`  
**BUILD_ID**: `1IiabmVVHswGCBLPOoWnF`  
**Size**: 21MB  
**Status**: ✅ Ready

## 🚀 Deployment Steps

### Step 1: Upload to cPanel
- [ ] Login to cPanel
- [ ] Open File Manager
- [ ] Navigate to `/home/smartcre/webnode/public/`
- [ ] Upload `smartcreative-public.zip`
- [ ] Extract the zip file
- [ ] Delete zip file after extraction
- [ ] Verify files are in `/home/smartcre/webnode/public/` (not in subfolder)

### Step 2: Configure Node.js Application
- [ ] Go to "Setup Node.js App" in cPanel
- [ ] Click "Create Application" (or edit existing)
- [ ] Set Node.js version: **20.19.4** (or latest 20.x)
- [ ] Set Application mode: **Production**
- [ ] Set Application root: **webnode/public**
- [ ] Set Application startup file: **server.js**
- [ ] Click "Create" or "Save"

### Step 3: Start Application
- [ ] Click "Stop App" (if already running)
- [ ] Click "Start App"
- [ ] Wait 10-15 seconds for startup
- [ ] Check for any error messages

### Step 4: Verify Deployment
- [ ] Homepage loads: `https://yourdomain.com/`
- [ ] Contact page: `https://yourdomain.com/contact`
- [ ] Portfolio page: `https://yourdomain.com/portfolio`
- [ ] Services pages work
- [ ] Images display correctly
- [ ] Navigation works
- [ ] No 503 errors
- [ ] No console errors (F12 → Console)

## 🔍 Post-Deployment Checks

### File Structure Verification
```bash
# Verify these files exist in /home/smartcre/webnode/public/
✓ .next/BUILD_ID
✓ .next/build-manifest.json
✓ .next/server/
✓ node_modules/next/
✓ public/assets/
✓ package.json
✓ server.js
```

### Application Status
- [ ] Application status: Running
- [ ] No error logs in cPanel
- [ ] Memory usage: Normal
- [ ] CPU usage: Normal

### Website Functionality
- [ ] All pages load within 3 seconds
- [ ] Images load correctly
- [ ] CSS styles applied
- [ ] JavaScript works
- [ ] Forms functional (if any)
- [ ] Mobile responsive

## ⚠️ Common Issues & Solutions

### Issue: 503 Error
**Symptoms**: "Could not find a production build in the './.next' directory"

**Solutions**:
1. Check `.next/BUILD_ID` exists
2. Verify Application root is `webnode/public`
3. Restart application
4. Check file permissions

### Issue: Application Won't Start
**Solutions**:
1. Check Node.js version (must be 20.x)
2. Review cPanel error logs
3. Verify `server.js` exists
4. Check port 3000 availability

### Issue: Images Not Loading
**Solutions**:
1. Check `public/assets/` folder exists
2. Verify file permissions (644 for files)
3. Check image paths in code
4. Clear browser cache

## 📚 Documentation Reference

- `QUICK_DEPLOY.md` - Fast deployment guide
- `DEPLOYMENT_GUIDE.md` - Detailed instructions
- `CPANEL_FIX.md` - cPanel configuration
- `TROUBLESHOOT_503.md` - Error solutions
- `PRODUCTION_READY.md` - Package details

## 🎯 Success Criteria

Deployment is successful when:
- ✅ Application status shows "Running"
- ✅ Homepage loads without errors
- ✅ All pages accessible
- ✅ Images display correctly
- ✅ No 503 errors
- ✅ No console errors

## 📞 Support

If you encounter issues:
1. Check cPanel error logs
2. Review troubleshooting guides
3. Verify all checklist items
4. Check file permissions
5. Contact hosting support if needed

---

**Ready to deploy!** Follow the steps above carefully. 🚀
