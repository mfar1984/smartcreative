# Database Quick Start Guide

## Initialize Database (First Time Setup)

### Step 1: Ensure MySQL is Running

```bash
# Check if MySQL is running
mysql -u root -p -e "SELECT 1;"
```

### Step 2: Create Database (if not exists)

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS smartcreative CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

### Step 3: Run Database Initialization

```bash
# From the smartcreative-website directory
npm run db:init
```

That's it! Your database is now ready with:
- ✅ users table (for admin accounts)
- ✅ sessions table (for authentication)
- ✅ All indexes and constraints

## Environment Variables

Create a `.env.local` file in the `smartcreative-website` directory:

```env
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=root
DATABASE_NAME=smartcreative
```

## Verify Setup

Check that tables were created:

```bash
mysql -u root -p smartcreative -e "SHOW TABLES;"
```

Expected output:
```
+-------------------------+
| Tables_in_smartcreative |
+-------------------------+
| sessions                |
| users                   |
+-------------------------+
```

## Next Steps

1. **Create your first admin user** (coming in Task 13.1)
2. **Test the database connection** in your application
3. **Start development**: `npm run dev`

## Troubleshooting

### Can't connect to MySQL
- Make sure MySQL is installed and running
- Check your credentials in `.env.local`

### Database doesn't exist
```bash
mysql -u root -p -e "CREATE DATABASE smartcreative;"
```

### Need to reset the database
```bash
mysql -u root -p smartcreative -e "DROP TABLE IF EXISTS sessions; DROP TABLE IF EXISTS users;"
npm run db:init
```

## Database Credentials (Development)

**Default credentials for local development:**
- Host: `localhost`
- Username: `root`
- Password: `root`
- Database: `smartcreative`

⚠️ **Never use these credentials in production!**
