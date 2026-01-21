# Security Best Practices

## Environment Variables

### ✅ SECURE: Using Environment Variables

The application uses environment variables to store sensitive credentials. This is the **correct and secure** approach.

**How it works:**
```typescript
// lib/db/connection.ts
const config = {
  host: process.env.DATABASE_HOST || 'localhost',
  user: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || 'root',
  database: process.env.DATABASE_NAME || 'smartcreative',
};
```

### Configuration Files

1. **`.env.local`** (NEVER commit to Git)
   - Contains actual credentials
   - Used in development and production
   - Already in `.gitignore`

2. **`.env.local.example`** (Safe to commit)
   - Template file with placeholder values
   - Documentation for required variables
   - No actual credentials

### Setup Instructions

**For Development:**
```bash
# Copy the example file
cp .env.local.example .env.local

# Edit with your actual credentials
nano .env.local
```

**For Production:**
```bash
# Set environment variables in your hosting platform
# Examples:
# - Vercel: Project Settings → Environment Variables
# - cPanel: Node.js App → Environment Variables
# - Docker: docker-compose.yml or .env file
```

## Database Security

### ✅ DO: Use Environment Variables
```typescript
// CORRECT ✅
const password = process.env.DATABASE_PASSWORD;
```

### ❌ DON'T: Hardcode Credentials
```typescript
// WRONG ❌
const password = 'root';
```

### ✅ DO: Use Parameterized Queries
```typescript
// CORRECT ✅ - Prevents SQL injection
await query('SELECT * FROM users WHERE email = ?', [email]);
```

### ❌ DON'T: String Concatenation
```typescript
// WRONG ❌ - Vulnerable to SQL injection
await query(`SELECT * FROM users WHERE email = '${email}'`);
```

## Password Security

### ✅ DO: Use Argon2id with Salt
```typescript
// CORRECT ✅
import argon2 from 'argon2';
const hash = await argon2.hash(password, {
  type: argon2.argon2id,
  memoryCost: 65536,
  timeCost: 3,
  parallelism: 4,
});
```

### ❌ DON'T: Store Plaintext Passwords
```typescript
// WRONG ❌
await execute('INSERT INTO users (password) VALUES (?)', [password]);
```

## Session Security

### ✅ DO: Use httpOnly Cookies
```typescript
// CORRECT ✅
cookies().set('session', token, {
  httpOnly: true,  // Prevents XSS access
  secure: true,    // HTTPS only
  sameSite: 'lax', // CSRF protection
  maxAge: 86400,   // 24 hours
});
```

### ❌ DON'T: Store Tokens in localStorage
```typescript
// WRONG ❌ - Vulnerable to XSS
localStorage.setItem('session', token);
```

## API Security

### ✅ DO: Validate All Inputs
```typescript
// CORRECT ✅
if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
  throw new Error('Invalid email format');
}
```

### ✅ DO: Rate Limiting
```typescript
// CORRECT ✅
const attempts = await getLoginAttempts(email);
if (attempts >= 5) {
  throw new Error('Too many login attempts');
}
```

### ✅ DO: Generic Error Messages
```typescript
// CORRECT ✅ - Don't reveal if email exists
return { error: 'Invalid email or password' };
```

### ❌ DON'T: Specific Error Messages
```typescript
// WRONG ❌ - Reveals if email exists
return { error: 'Email not found' };
```

## Production Checklist

Before deploying to production:

- [ ] Change all default passwords
- [ ] Generate strong SESSION_SECRET: `openssl rand -base64 32`
- [ ] Use strong database password (16+ characters, mixed case, numbers, symbols)
- [ ] Enable HTTPS (SSL/TLS certificate)
- [ ] Set `NODE_ENV=production`
- [ ] Restrict database user permissions (no DROP, CREATE USER, etc.)
- [ ] Enable database SSL/TLS connection
- [ ] Set up database backups
- [ ] Configure firewall rules (only allow necessary ports)
- [ ] Review and update `.gitignore` to exclude sensitive files
- [ ] Use environment variables in hosting platform (not .env files)
- [ ] Enable security headers (HSTS, CSP, X-Frame-Options)
- [ ] Set up monitoring and logging
- [ ] Regular security updates for dependencies

## Environment Variables Reference

### Required Variables

```env
# Database
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=your-secure-password-here
DATABASE_NAME=smartcreative

# Session
SESSION_SECRET=generate-with-openssl-rand-base64-32

# Application
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### Generating Secure Secrets

```bash
# Generate SESSION_SECRET
openssl rand -base64 32

# Generate strong password
openssl rand -base64 24
```

## Common Security Mistakes

### 1. Committing .env.local to Git
**Problem**: Exposes credentials to anyone with repository access

**Solution**: 
- Ensure `.env*` is in `.gitignore`
- Use `.env.local.example` for documentation
- Never commit actual credentials

### 2. Using Default Credentials in Production
**Problem**: Easy for attackers to guess

**Solution**:
- Change all default passwords
- Use strong, unique passwords
- Use password managers

### 3. Exposing Error Details to Users
**Problem**: Reveals system information to attackers

**Solution**:
- Log detailed errors server-side
- Show generic messages to users
- Never expose stack traces

### 4. Not Using HTTPS
**Problem**: Credentials sent in plaintext

**Solution**:
- Always use HTTPS in production
- Redirect HTTP to HTTPS
- Use HSTS header

## Reporting Security Issues

If you discover a security vulnerability:

1. **DO NOT** create a public GitHub issue
2. Email security concerns to: [your-email@domain.com]
3. Include detailed description and steps to reproduce
4. Allow reasonable time for fix before public disclosure

## Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Next.js Security](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)
- [MySQL Security](https://dev.mysql.com/doc/refman/8.0/en/security.html)
- [Argon2 Password Hashing](https://github.com/P-H-C/phc-winner-argon2)

---

**Remember**: Security is not a one-time task. Regularly review and update security practices.
