/**
 * Database Initialization Script
 * 
 * This script initializes the database by running all SQL migrations in order.
 * It connects to the MySQL database and executes migration files to create
 * the required tables and indexes.
 * 
 * Requirements: 5.1, 5.2, 5.3, 5.4, 5.5
 * 
 * Usage:
 *   npx tsx database/init-db.ts
 * 
 * Environment Variables Required:
 *   - DATABASE_HOST (default: localhost)
 *   - DATABASE_USER (default: root)
 *   - DATABASE_PASSWORD (default: root)
 *   - DATABASE_NAME (default: smartcreative)
 */

import mysql from 'mysql2/promise';
import { readFileSync } from 'fs';
import { join } from 'path';

// Database configuration from environment variables or defaults
const config = {
  host: process.env.DATABASE_HOST || 'localhost',
  user: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || 'root',
  database: process.env.DATABASE_NAME || 'smartcreative',
  multipleStatements: true, // Allow multiple SQL statements
};

// Migration files in order
const migrations = [
  '001_create_users_table.sql',
  '002_create_sessions_table.sql',
];

/**
 * Initialize the database by running all migrations
 */
async function initializeDatabase() {
  let connection;

  try {
    console.log('🔌 Connecting to MySQL database...');
    console.log(`   Host: ${config.host}`);
    console.log(`   Database: ${config.database}`);
    console.log(`   User: ${config.user}`);
    
    // Create connection
    connection = await mysql.createConnection(config);
    console.log('✅ Connected to database successfully\n');

    // Run each migration
    for (const migrationFile of migrations) {
      console.log(`📄 Running migration: ${migrationFile}`);
      
      const migrationPath = join(__dirname, 'migrations', migrationFile);
      const sql = readFileSync(migrationPath, 'utf-8');
      
      await connection.query(sql);
      console.log(`✅ Migration completed: ${migrationFile}\n`);
    }

    console.log('🎉 Database initialization completed successfully!');
    console.log('\nCreated tables:');
    console.log('  - users (with email index)');
    console.log('  - sessions (with token and expires_at indexes, foreign key to users)');
    
  } catch (error) {
    console.error('❌ Database initialization failed:');
    
    if (error instanceof Error) {
      console.error(`   Error: ${error.message}`);
      
      // Provide helpful error messages for common issues
      if (error.message.includes('ECONNREFUSED')) {
        console.error('\n💡 Tip: Make sure MySQL server is running');
        console.error('   - Check if MySQL is installed and started');
        console.error('   - Verify the host and port are correct');
      } else if (error.message.includes('Access denied')) {
        console.error('\n💡 Tip: Check your database credentials');
        console.error('   - Verify DATABASE_USER and DATABASE_PASSWORD');
        console.error('   - Make sure the user has proper permissions');
      } else if (error.message.includes('Unknown database')) {
        console.error('\n💡 Tip: Create the database first');
        console.error(`   - Run: CREATE DATABASE ${config.database};`);
        console.error('   - Or update DATABASE_NAME environment variable');
      }
    }
    
    process.exit(1);
  } finally {
    // Close connection
    if (connection) {
      await connection.end();
      console.log('\n🔌 Database connection closed');
    }
  }
}

// Run the initialization
initializeDatabase();
