# cPanel Configuration Fix

## ❌ Current Issues

Based on your screenshot, there are configuration problems:

### Issue 1: Wrong Application Root
**Current**: `webnode/public`  
**Problem**: This points to the `public` folder INSIDE your deployment package  
**Should be**: The root folder where you extracted the deployment package

### Issue 2: File Structure
The deployment package needs to be extracted to the correct location.

## ✅ Correct Setup Steps

### Step 1: Determine Your Correct Path

First, find out your actual path structure. In cPanel File Manager, navigate to where you want to deploy and note the full path.

**Common paths**:
- `/home/username/public_html/` (main domain)
- `/home/username/public_html/smartcreative.my/` (subdomain)
- `/home/username/domains/smartcreative.my/public_html/` (addon domain)

### Step 2: Upload & Extract Correctly

1. **Upload** `smartcreative-production.zip` to your chosen location
2. **Extract** the zip file
3. **Move** all contents from `deployment-package` folder to your root:

```bash
# After extraction, you should have:
/home/username/public_html/smartcreative.my/
├── deployment-package/    # ← This folder contains everything
│   ├── .next/
│   ├── node_modules/
│   ├── public/
│   ├── package.json
│   └── server.js
```

4. **Move everything OUT** of `deployment-package` folder:
   - Select all files inside `deployment-package`
   - Move them to parent directory
   - Delete empty `deployment-package` folder

**Final structure should be**:
```bash
/home/username/public_html/smartcreative.my/
├── .next/              # ← Directly in root
├── node_modules/       # ← Directly in root
├── public/             # ← Directly in root
├── package.json        # ← Directly in root
└── server.js           # ← Directly in root
```

### Step 3: Configure Node.js App Correctly

Based on your path, configure:

#### If using `/home/username/public_html/smartcreative.my/`:

```
Node.js version: 20.19.4 ✅ (already correct)
Application mode: Production ✅ (already correct)
Application root: /home/username/public_html/smartcreative.my
Application URL: smartcreative.my ✅ (already correct)
Application startup file: server.js ✅ (already correct)
```

#### Environment Variables (already correct ✅):
```
HOST=0.0.0.0
NEXT_TELEMETRY_DISABLED=1
NODE_ENV=production
TZ=Asia/Kuala_Lumpur
```

### Step 4: Verify File Structure

In cPanel File Manager, navigate to your application root and verify:

```
✓ .next/ folder exists
✓ node_modules/ folder exists
✓ public/ folder exists
✓ package.json file exists
✓ server.js file exists
```

**DO NOT** have a `deployment-package` folder at this level!

### Step 5: Run NPM Install (if needed)

Click "Run NPM Install" button in cPanel to ensure all dependencies are installed.

### Step 6: Start Application

Click "RESTART" button to start the application.

## 🔍 Troubleshooting

### Error: "Cannot find module"
**Cause**: Files not in correct location  
**Fix**: Ensure all files are directly in application root, not in a subfolder

### Error: "ENOENT: no such file or directory"
**Cause**: Application root path is wrong  
**Fix**: Update application root to correct path

### Error: "Port already in use"
**Cause**: Another app using same port  
**Fix**: Stop other apps or change port in environment variables

## 📋 Quick Checklist

Before starting app:
- [ ] Zip file extracted
- [ ] Files moved out of `deployment-package` folder
- [ ] `server.js` is in application root
- [ ] `.next` folder is in application root
- [ ] `public` folder is in application root
- [ ] `node_modules` folder exists
- [ ] Application root path is correct
- [ ] NPM install completed
- [ ] Environment variables set

## ✅ Correct Configuration Example

```
Application root: /home/faizancp/public_html/smartcreative.my
                  └─ .next/
                  └─ node_modules/
                  └─ public/
                  └─ package.json
                  └─ server.js

NOT like this ❌:
Application root: /home/faizancp/public_html/smartcreative.my
                  └─ deployment-package/
                      └─ .next/
                      └─ node_modules/
                      └─ public/
                      └─ package.json
                      └─ server.js
```

## 🎯 Summary

**The key issue**: Your application root should point to where `server.js` is located, NOT to the `public` folder inside the deployment package.

**Fix**:
1. Extract zip
2. Move all files from `deployment-package` to root
3. Update application root path
4. Restart app

---

**Need help?** Check the file structure in cPanel File Manager first!
