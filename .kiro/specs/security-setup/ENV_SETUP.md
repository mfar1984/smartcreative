# Environment Variables Setup Guide

## Quick Setup (Development)

### Step 1: Copy Example File
```bash
cp .env.local.example .env.local
```

### Step 2: Edit Credentials
```bash
# Open in your editor
nano .env.local
# or
code .env.local
```

### Step 3: Update Values
```env
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=root          # ← Change this!
DATABASE_NAME=smartcreative
SESSION_SECRET=dev-secret-key   # ← Change this!
```

### Step 4: Verify
```bash
# Test database connection
npm run db:init
```

## Why Environment Variables?

### ✅ Secure
- Credentials NOT in code
- NOT committed to Git
- Different values per environment

### ✅ Flexible
- Easy to change without code changes
- Different settings for dev/staging/prod
- Team members use their own credentials

### ✅ Standard Practice
- Industry best practice
- Supported by all hosting platforms
- Required for 12-factor apps

## File Structure

```
smartcreative-website/
├── .env.local          ← Your actual credentials (NEVER commit)
├── .env.local.example  ← Template (safe to commit)
├── .gitignore          ← Ensures .env.local not committed
└── lib/db/
    └── connection.ts   ← Reads from process.env
```

## How It Works

**1. You set environment variables:**
```env
# .env.local
DATABASE_PASSWORD=my-secret-password
```

**2. Next.js loads them automatically:**
```typescript
// Available in your code
process.env.DATABASE_PASSWORD // → 'my-secret-password'
```

**3. Code uses them securely:**
```typescript
// lib/db/connection.ts
const config = {
  password: process.env.DATABASE_PASSWORD || 'fallback',
};
```

## Production Setup

### cPanel
1. Go to Node.js App settings
2. Click "Environment Variables"
3. Add each variable:
   - Name: `DATABASE_PASSWORD`
   - Value: `your-production-password`

### Vercel
1. Project Settings → Environment Variables
2. Add variables for Production, Preview, Development
3. Redeploy after adding variables

### Docker
```yaml
# docker-compose.yml
environment:
  - DATABASE_HOST=db
  - DATABASE_USER=root
  - DATABASE_PASSWORD=${DB_PASSWORD}
```

## Security Checklist

- [x] `.env.local` in `.gitignore` ✅
- [x] Using `process.env` in code ✅
- [x] `.env.local.example` for documentation ✅
- [ ] Change default passwords
- [ ] Generate strong SESSION_SECRET
- [ ] Different credentials for production

## Generate Secure Values

```bash
# Generate SESSION_SECRET
openssl rand -base64 32

# Generate database password
openssl rand -base64 24

# Or use password generator
pwgen -s 32 1
```

## Troubleshooting

### Environment variables not loading?

**Check 1**: File name correct?
```bash
ls -la .env.local  # Should exist
```

**Check 2**: Restart dev server
```bash
# Stop server (Ctrl+C)
npm run dev  # Start again
```

**Check 3**: Syntax correct?
```env
# CORRECT ✅
DATABASE_PASSWORD=mypassword

# WRONG ❌ (no spaces around =)
DATABASE_PASSWORD = mypassword
```

### Still using default values?

**Check**: Environment variable name matches
```typescript
// Code expects:
process.env.DATABASE_PASSWORD

// .env.local must have:
DATABASE_PASSWORD=value
```

## Best Practices

### ✅ DO
- Use `.env.local` for local development
- Use `.env.local.example` for documentation
- Use hosting platform's environment variables for production
- Generate strong, unique secrets
- Different credentials per environment

### ❌ DON'T
- Commit `.env.local` to Git
- Hardcode credentials in code
- Share credentials in chat/email
- Use same password everywhere
- Use default/weak passwords

## Quick Reference

| Variable | Purpose | Example |
|----------|---------|---------|
| `DATABASE_HOST` | MySQL server address | `localhost` |
| `DATABASE_USER` | MySQL username | `root` |
| `DATABASE_PASSWORD` | MySQL password | `secure-password-123` |
| `DATABASE_NAME` | Database name | `smartcreative` |
| `SESSION_SECRET` | Session encryption key | `random-32-byte-string` |
| `NODE_ENV` | Environment mode | `development` or `production` |

## Need Help?

- See `SECURITY.md` for security best practices
- See `database/README.md` for database setup
- See `.env.local.example` for all available variables

---

**Remember**: Never commit `.env.local` to version control! 🔒
