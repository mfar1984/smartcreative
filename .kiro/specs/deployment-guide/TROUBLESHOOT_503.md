# Fix 503 Error - Missing .next Directory

## 🔴 Error Message
```
Error: Could not find a production build in the './.next' directory.
Try building your app with 'next build' before starting the production server.
```

## 🎯 Root Cause
The `.next` folder from the deployment package is not in the correct location or is incomplete.

## ✅ Solution Steps

### Step 1: Stop the Application
In cPanel Node.js App interface:
- Click **STOP APP**
- Wait for it to stop completely

### Step 2: Check File Structure in cPanel File Manager

Navigate to `/home/smartcre/webnode/` and verify:

**❌ WRONG Structure** (if you see this):
```
/home/smartcre/webnode/
└── deployment-package/
    ├── .next/
    ├── node_modules/
    ├── public/
    ├── package.json
    └── server.js
```

**✅ CORRECT Structure** (should be like this):
```
/home/smartcre/webnode/
├── .next/              ← Must be HERE
├── node_modules/       ← Must be HERE
├── public/             ← Must be HERE
├── package.json        ← Must be HERE
└── server.js           ← Must be HERE
```

### Step 3: Fix File Structure

If files are inside `deployment-package` folder:

#### Option A: Using cPanel File Manager (Recommended)

1. Navigate to `/home/smartcre/webnode/deployment-package/`
2. Select ALL files and folders:
   - `.next` (folder)
   - `node_modules` (folder)
   - `public` (folder)
   - `package.json` (file)
   - `server.js` (file)
3. Click **Move**
4. Move to: `/home/smartcre/webnode/`
5. Confirm move
6. Delete empty `deployment-package` folder

#### Option B: Using SSH (if available)

```bash
cd /home/smartcre/webnode

# Check current structure
ls -la

# If deployment-package exists, move files:
cd deployment-package
mv .next ../
mv node_modules ../
mv public ../
mv package.json ../
mv server.js ../

# Go back and remove empty folder
cd ..
rmdir deployment-package

# Verify structure
ls -la
# Should see: .next, node_modules, public, package.json, server.js
```

### Step 4: Verify .next Folder Contents

Navigate to `/home/smartcre/webnode/.next/` and verify it contains:

```
.next/
├── BUILD_ID (file)
├── package.json (file)
├── server/ (folder)
├── static/ (folder)
└── [hash]/ (folder with random name)
```

**Important**: The `.next` folder should be around 5-10MB in size.

### Step 5: Check File Permissions

In cPanel File Manager:
1. Select `.next` folder
2. Click **Permissions**
3. Set to: `755` (rwxr-xr-x)
4. Check "Recurse into subdirectories"
5. Apply

Do the same for:
- `node_modules` → 755
- `public` → 755
- `server.js` → 644

### Step 6: Restart Application

In cPanel Node.js App:
1. Verify **Application root**: `/home/smartcre/webnode`
2. Verify **Application startup file**: `server.js`
3. Click **RESTART**
4. Wait 30-60 seconds for app to start

### Step 7: Check Logs

In cPanel Node.js App:
- Click **View Logs**
- Look for:
  - ✅ "Server listening on port 3000" (or similar)
  - ❌ Any error messages

## 🔍 Additional Checks

### Check 1: Verify .next is from standalone build

The `.next` folder should come from `.next/standalone/.next/` in your local build, NOT from `.next/` directly.

**Correct source** (from local machine):
```
smartcreative-website/.next/standalone/.next/  ← Use this
```

**Wrong source**:
```
smartcreative-website/.next/  ← Don't use this
```

### Check 2: Re-upload if necessary

If `.next` folder is corrupted or incomplete:

1. **Stop the app** in cPanel
2. **Delete** `/home/smartcre/webnode/` contents
3. **Re-upload** `smartcreative-production.zip`
4. **Extract** the zip
5. **Move** all files from `deployment-package` to `/home/smartcre/webnode/`
6. **Restart** the app

## 📋 Quick Checklist

Before restarting:
- [ ] Files are in `/home/smartcre/webnode/` (NOT in subfolder)
- [ ] `.next` folder exists and is not empty
- [ ] `.next` folder contains `BUILD_ID` file
- [ ] `.next` folder contains `server` subfolder
- [ ] `server.js` exists in root
- [ ] `public` folder exists
- [ ] `node_modules` folder exists
- [ ] File permissions are correct (755 for folders, 644 for files)
- [ ] Application root is `/home/smartcre/webnode`

## 🆘 Still Not Working?

### Check Application Logs

In cPanel Node.js App, click "View Logs" and look for specific errors:

**Error: "Cannot find module"**
- Solution: Click "Run NPM Install"

**Error: "Port already in use"**
- Solution: Stop other Node.js apps or change port

**Error: "Permission denied"**
- Solution: Fix file permissions (see Step 5)

### Verify Package Contents

The `smartcreative-production.zip` should contain:
```
deployment-package/
├── .next/
│   ├── BUILD_ID
│   ├── package.json
│   ├── server/
│   ├── static/
│   └── [hash]/
├── node_modules/
├── public/
├── package.json
└── server.js
```

If any of these are missing, you need to rebuild the package locally.

## 🎯 Expected Result

After fixing, you should see:
- ✅ Application status: **Running**
- ✅ Website loads at: `https://smartcreative.my`
- ✅ No errors in logs

---

**Common Mistake**: Uploading the wrong `.next` folder. Make sure you're using the one from `.next/standalone/.next/`, not the root `.next/` folder!
