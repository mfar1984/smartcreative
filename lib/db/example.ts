/**
 * Database Connection Pool Usage Examples
 * 
 * This file demonstrates how to use the database connection pool
 * for various database operations.
 * 
 * DO NOT RUN THIS FILE DIRECTLY - It's for reference only
 */

import { query, execute, close } from './connection';

// ============================================================================
// Example 1: Basic SELECT Query
// ============================================================================

async function example1_basicQuery() {
  console.log('Example 1: Basic SELECT Query');
  
  // Query all users
  const users = await query('SELECT * FROM users');
  console.log('All users:', users);
}

// ============================================================================
// Example 2: Parameterized Query (Recommended)
// ============================================================================

async function example2_parameterizedQuery() {
  console.log('Example 2: Parameterized Query');
  
  const email = 'admin@example.com';
  
  // Use ? placeholders for parameters
  const users = await query('SELECT * FROM users WHERE email = ?', [email]);
  
  if (users.length > 0) {
    console.log('Found user:', users[0]);
  } else {
    console.log('User not found');
  }
}

// ============================================================================
// Example 3: Typed Query Results
// ============================================================================

interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  created_at: Date;
  updated_at: Date;
}

async function example3_typedQuery() {
  console.log('Example 3: Typed Query Results');
  
  // Specify the type for type-safe results
  const users = await query<User>('SELECT * FROM users WHERE role = ?', ['admin']);
  
  // TypeScript knows the structure
  users.forEach(user => {
    console.log(`User: ${user.name} (${user.email})`);
  });
}

// ============================================================================
// Example 4: INSERT Operation
// ============================================================================

async function example4_insert() {
  console.log('Example 4: INSERT Operation');
  
  const email = 'newuser@example.com';
  const passwordHash = '$argon2id$v=19$m=65536,t=3,p=4$...'; // Hashed password
  const name = 'New User';
  const role = 'admin';
  
  await execute(
    'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
    [email, passwordHash, name, role]
  );
  
  console.log('User created successfully');
}

// ============================================================================
// Example 5: UPDATE Operation
// ============================================================================

async function example5_update() {
  console.log('Example 5: UPDATE Operation');
  
  const newName = 'Updated Name';
  const email = 'user@example.com';
  
  await execute(
    'UPDATE users SET name = ?, updated_at = NOW() WHERE email = ?',
    [newName, email]
  );
  
  console.log('User updated successfully');
}

// ============================================================================
// Example 6: DELETE Operation
// ============================================================================

async function example6_delete() {
  console.log('Example 6: DELETE Operation');
  
  const email = 'user@example.com';
  
  await execute(
    'DELETE FROM users WHERE email = ?',
    [email]
  );
  
  console.log('User deleted successfully');
}

// ============================================================================
// Example 7: Error Handling
// ============================================================================

async function example7_errorHandling() {
  console.log('Example 7: Error Handling');
  
  try {
    const users = await query('SELECT * FROM users WHERE email = ?', ['test@example.com']);
    console.log('Query successful:', users);
  } catch (error) {
    if (error instanceof Error) {
      console.error('Database error:', error.message);
      
      // Handle specific error types
      if (error.message.includes('ECONNREFUSED')) {
        console.error('Cannot connect to database. Is MySQL running?');
      } else if (error.message.includes('Access denied')) {
        console.error('Invalid database credentials');
      } else {
        console.error('Unknown database error');
      }
    }
  }
}

// ============================================================================
// Example 8: Multiple Queries
// ============================================================================

async function example8_multipleQueries() {
  console.log('Example 8: Multiple Queries');
  
  // Execute multiple queries sequentially
  const users = await query('SELECT * FROM users');
  console.log(`Found ${users.length} users`);
  
  const sessions = await query('SELECT * FROM sessions');
  console.log(`Found ${sessions.length} sessions`);
}

// ============================================================================
// Example 9: Concurrent Queries
// ============================================================================

async function example9_concurrentQueries() {
  console.log('Example 9: Concurrent Queries');
  
  // Execute multiple queries concurrently
  const [users, sessions] = await Promise.all([
    query('SELECT * FROM users'),
    query('SELECT * FROM sessions'),
  ]);
  
  console.log(`Found ${users.length} users and ${sessions.length} sessions`);
}

// ============================================================================
// Example 10: Complex Query with JOIN
// ============================================================================

interface UserWithSession {
  user_id: number;
  email: string;
  name: string;
  session_token: string;
  expires_at: Date;
}

async function example10_joinQuery() {
  console.log('Example 10: Complex Query with JOIN');
  
  const result = await query<UserWithSession>(`
    SELECT 
      u.id as user_id,
      u.email,
      u.name,
      s.token as session_token,
      s.expires_at
    FROM users u
    INNER JOIN sessions s ON u.id = s.user_id
    WHERE s.expires_at > NOW()
  `);
  
  console.log('Active sessions:', result);
}

// ============================================================================
// Example 11: Transaction-like Operations
// ============================================================================

async function example11_multipleOperations() {
  console.log('Example 11: Multiple Operations');
  
  try {
    // Create a user
    await execute(
      'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
      ['transaction@example.com', 'hash', 'Transaction User', 'admin']
    );
    
    // Get the user
    const users = await query<User>(
      'SELECT * FROM users WHERE email = ?',
      ['transaction@example.com']
    );
    
    if (users.length > 0) {
      const userId = users[0].id;
      
      // Create a session for the user
      await execute(
        'INSERT INTO sessions (user_id, token, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 24 HOUR))',
        [userId, 'session_token_123']
      );
      
      console.log('User and session created successfully');
    }
  } catch (error) {
    console.error('Operation failed:', error);
    // In a real transaction, you would rollback here
  }
}

// ============================================================================
// Example 12: Cleanup
// ============================================================================

async function example12_cleanup() {
  console.log('Example 12: Cleanup');
  
  // Close the connection pool when shutting down
  await close();
  console.log('Connection pool closed');
}

// ============================================================================
// Main Function (for demonstration only)
// ============================================================================

async function main() {
  try {
    // Run examples (comment out as needed)
    // await example1_basicQuery();
    // await example2_parameterizedQuery();
    // await example3_typedQuery();
    // await example4_insert();
    // await example5_update();
    // await example6_delete();
    // await example7_errorHandling();
    // await example8_multipleQueries();
    // await example9_concurrentQueries();
    // await example10_joinQuery();
    // await example11_multipleOperations();
    
    // Always cleanup
    await example12_cleanup();
  } catch (error) {
    console.error('Example failed:', error);
    process.exit(1);
  }
}

// Uncomment to run examples
// main();

export {
  example1_basicQuery,
  example2_parameterizedQuery,
  example3_typedQuery,
  example4_insert,
  example5_update,
  example6_delete,
  example7_errorHandling,
  example8_multipleQueries,
  example9_concurrentQueries,
  example10_joinQuery,
  example11_multipleOperations,
  example12_cleanup,
};
