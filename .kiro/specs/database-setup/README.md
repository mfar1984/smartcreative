# Database Setup Documentation

Complete guide for MySQL database setup and configuration.

## 📚 Documentation Files

1. **[QUICK_START.md](./QUICK_START.md)** - Quick setup guide
   - Step-by-step initialization
   - Common commands
   - Troubleshooting

2. **[README.md](./README.md)** - Complete database documentation
   - Schema details
   - Migration system
   - Security notes
   - Requirements traceability

3. **[CONNECTION_POOL.md](./CONNECTION_POOL.md)** - Connection pool guide
   - Usage examples
   - Configuration
   - Best practices

## 🚀 Quick Start

```bash
# 1. Create database
mysql -u root -p -e "CREATE DATABASE smartcreative;"

# 2. Run migrations
npm run db:init

# 3. Verify
mysql -u root -p smartcreative -e "SHOW TABLES;"
```

## 📋 Database Schema

- **users** - Admin user accounts
- **sessions** - Authentication sessions

## 🔗 Related Documentation

- [Security Setup](../security-setup/SECURITY.md)
- [Environment Variables](../security-setup/ENV_SETUP.md)
- [Admin Dashboard](../admin-dashboard-system/design.md)
