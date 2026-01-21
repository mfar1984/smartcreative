# Database Connection Pool

This module provides a MySQL connection pool for efficient database operations in the Smart Creative admin dashboard system.

## Features

- **Connection Pooling**: Maintains a pool of 10 database connections for optimal performance
- **Type Safety**: Full TypeScript support with generic types for query results
- **SQL Injection Prevention**: Uses parameterized queries exclusively
- **Error Handling**: Comprehensive error handling with meaningful error messages
- **Singleton Pattern**: Single connection pool instance shared across the application

## Requirements

This module satisfies the following requirements:
- **Requirement 5.1**: Database schema with users and sessions tables
- **Requirement 5.2**: Proper data types and constraints
- **Requirement 9.1**: Error handling for database connection failures

## Configuration

The connection pool uses environment variables for configuration:

```bash
DATABASE_HOST=localhost      # Default: localhost
DATABASE_USER=root          # Default: root
DATABASE_PASSWORD=root      # Default: root
DATABASE_NAME=smartcreative # Default: smartcreative
```

Connection pool settings:
- **Connection Limit**: 10 concurrent connections
- **Wait for Connections**: true (queue requests when pool is full)
- **Queue Limit**: 0 (unlimited queue)
- **Keep Alive**: Enabled for connection health

## Usage

### Basic Query (SELECT)

```typescript
import { query } from '@/lib/db/connection';

// Query without parameters
const allUsers = await query('SELECT * FROM users');

// Query with parameters (recommended)
const user = await query('SELECT * FROM users WHERE email = ?', ['user@example.com']);
```

### Typed Queries

```typescript
import { query } from '@/lib/db/connection';

interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  created_at: Date;
  updated_at: Date;
}

// Get type-safe results
const users = await query<User>('SELECT * FROM users WHERE role = ?', ['admin']);

// TypeScript knows the structure
users.forEach(user => {
  console.log(user.email); // Type-safe access
});
```

### Execute (INSERT, UPDATE, DELETE)

```typescript
import { execute } from '@/lib/db/connection';

// Insert
await execute(
  'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
  ['user@example.com', 'hashed_password', 'John Doe', 'admin']
);

// Update
await execute(
  'UPDATE users SET name = ? WHERE email = ?',
  ['Jane Doe', 'user@example.com']
);

// Delete
await execute(
  'DELETE FROM users WHERE email = ?',
  ['user@example.com']
);
```

### Error Handling

```typescript
import { query } from '@/lib/db/connection';

try {
  const users = await query('SELECT * FROM users WHERE email = ?', [email]);
  // Process results
} catch (error) {
  console.error('Database error:', error.message);
  // Handle error appropriately
}
```

### Closing the Connection Pool

The connection pool should be closed when shutting down the application:

```typescript
import { close } from '@/lib/db/connection';

// On application shutdown
await close();
```

## Security

### SQL Injection Prevention

The connection pool **always** uses parameterized queries to prevent SQL injection:

```typescript
// ✅ SAFE - Parameterized query
const users = await query('SELECT * FROM users WHERE email = ?', [userInput]);

// ❌ UNSAFE - String concatenation (DON'T DO THIS)
const users = await query(`SELECT * FROM users WHERE email = '${userInput}'`);
```

### Input Validation

Always validate and sanitize user input before passing to database queries:

```typescript
import { query } from '@/lib/db/connection';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function getUserByEmail(email: string) {
  // Validate input first
  if (!isValidEmail(email)) {
    throw new Error('Invalid email format');
  }
  
  // Then query database
  return await query('SELECT * FROM users WHERE email = ?', [email]);
}
```

## Advanced Usage

### Getting the Raw Pool

For advanced operations, you can access the raw mysql2 pool:

```typescript
import { getRawPool } from '@/lib/db/connection';

const pool = getRawPool();

// Use pool methods directly
const connection = await pool.getConnection();
try {
  await connection.beginTransaction();
  // ... perform multiple operations
  await connection.commit();
} catch (error) {
  await connection.rollback();
  throw error;
} finally {
  connection.release();
}
```

### Using the Connection Object

You can also import the connection object:

```typescript
import connection from '@/lib/db/connection';

// Same as importing individual functions
const users = await connection.query('SELECT * FROM users');
await connection.execute('DELETE FROM users WHERE id = ?', [userId]);
await connection.close();
```

## Testing

The connection pool includes comprehensive unit tests:

```bash
# Run connection pool tests
npm test -- lib/db/connection.test.ts

# Run with coverage
npm run test:coverage -- lib/db/connection.test.ts
```

## Performance Considerations

1. **Connection Pooling**: The pool maintains 10 connections, reusing them for multiple queries
2. **Concurrent Queries**: Multiple queries can run concurrently using different connections from the pool
3. **Automatic Reconnection**: The pool automatically handles connection failures and reconnects
4. **Keep-Alive**: Connections are kept alive to avoid reconnection overhead

## Troubleshooting

### Connection Refused

```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution**: Ensure MySQL server is running:
```bash
# macOS
brew services start mysql

# Linux
sudo systemctl start mysql
```

### Access Denied

```
Error: Access denied for user 'root'@'localhost'
```

**Solution**: Check your database credentials in environment variables or `.env.local`

### Unknown Database

```
Error: Unknown database 'smartcreative'
```

**Solution**: Initialize the database:
```bash
npm run db:init
```

## Related Modules

- **User Repository**: `lib/db/repositories/user-repository.ts` - User data access layer
- **Session Repository**: `lib/db/repositories/session-repository.ts` - Session data access layer
- **Database Initialization**: `database/init-db.ts` - Database setup script
- **Migrations**: `database/migrations/` - SQL migration files

## References

- [mysql2 Documentation](https://github.com/sidorares/node-mysql2)
- [Connection Pooling Best Practices](https://github.com/sidorares/node-mysql2#using-connection-pools)
- [SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
