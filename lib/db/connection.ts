/**
 * Database Connection Pool
 * 
 * This module provides a MySQL connection pool for efficient database operations.
 * It uses mysql2/promise for async/await support and connection pooling.
 * 
 * Requirements: 5.1, 5.2, 9.1
 * 
 * Features:
 * - Connection pooling with configurable limits
 * - Parameterized queries for SQL injection prevention
 * - Error handling for connection failures
 * - TypeScript type safety
 * 
 * Usage:
 *   import { query, execute, close } from '@/lib/db/connection';
 *   
 *   // Query with results
 *   const users = await query<User>('SELECT * FROM users WHERE email = ?', [email]);
 *   
 *   // Execute without results
 *   await execute('INSERT INTO users (email, name) VALUES (?, ?)', [email, name]);
 */

import mysql from 'mysql2/promise';

/**
 * Database configuration interface
 */
export interface DatabaseConfig {
  host: string;
  user: string;
  password: string;
  database: string;
  connectionLimit: number;
}

/**
 * Database connection interface
 */
export interface DatabaseConnection {
  query<T>(sql: string, params?: any[]): Promise<T[]>;
  execute(sql: string, params?: any[]): Promise<void>;
  close(): Promise<void>;
}

/**
 * Load database configuration from environment variables
 */
function loadDatabaseConfig(): DatabaseConfig {
  return {
    host: process.env.DATABASE_HOST || 'localhost',
    user: process.env.DATABASE_USER || 'root',
    password: process.env.DATABASE_PASSWORD || 'root',
    database: process.env.DATABASE_NAME || 'smartcreative',
    connectionLimit: 10,
  };
}

/**
 * Create a MySQL connection pool
 */
function createDatabasePool(config: DatabaseConfig): mysql.Pool {
  try {
    const pool = mysql.createPool({
      host: config.host,
      user: config.user,
      password: config.password,
      database: config.database,
      connectionLimit: config.connectionLimit,
      waitForConnections: true,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
    });

    // Test the connection on pool creation
    pool.getConnection()
      .then((connection) => {
        console.log('✅ Database connection pool initialized successfully');
        connection.release();
      })
      .catch((error) => {
        console.error('❌ Failed to initialize database connection pool:', error.message);
      });

    return pool;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    throw new Error(`Failed to create database pool: ${message}`);
  }
}

// Singleton connection pool instance
let pool: mysql.Pool | null = null;

/**
 * Get or create the database connection pool
 */
function getPool(): mysql.Pool {
  if (!pool) {
    const config = loadDatabaseConfig();
    pool = createDatabasePool(config);
  }
  return pool;
}

/**
 * Execute a SELECT query and return results
 * 
 * @param sql - SQL query string with ? placeholders
 * @param params - Array of parameters to bind to the query
 * @returns Promise resolving to array of results
 * 
 * @example
 * const users = await query<User>('SELECT * FROM users WHERE email = ?', [email]);
 */
export async function query<T = any>(sql: string, params?: any[]): Promise<T[]> {
  try {
    const pool = getPool();
    const [rows] = await pool.execute(sql, params || []);
    return rows as T[];
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Database query error:', message);
    throw new Error(`Database query failed: ${message}`);
  }
}

/**
 * Execute a non-SELECT query (INSERT, UPDATE, DELETE)
 * 
 * @param sql - SQL query string with ? placeholders
 * @param params - Array of parameters to bind to the query
 * @returns Promise resolving when query completes
 * 
 * @example
 * await execute('INSERT INTO users (email, name) VALUES (?, ?)', [email, name]);
 */
export async function execute(sql: string, params?: any[]): Promise<void> {
  try {
    const pool = getPool();
    await pool.execute(sql, params || []);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Database execute error:', message);
    throw new Error(`Database execute failed: ${message}`);
  }
}

/**
 * Close the database connection pool
 * Should be called when shutting down the application
 * 
 * @returns Promise resolving when pool is closed
 * 
 * @example
 * await close();
 */
export async function close(): Promise<void> {
  if (pool) {
    try {
      await pool.end();
      pool = null;
      console.log('✅ Database connection pool closed');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error('Error closing database pool:', message);
      throw new Error(`Failed to close database pool: ${message}`);
    }
  }
}

/**
 * Get the raw connection pool for advanced operations
 * Use with caution - prefer query() and execute() for most operations
 * 
 * @returns The mysql2 Pool instance
 */
export function getRawPool(): mysql.Pool {
  return getPool();
}

// Export the DatabaseConnection interface implementation
export const connection: DatabaseConnection = {
  query,
  execute,
  close,
};

// Export default for convenience
export default connection;
