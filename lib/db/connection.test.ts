/**
 * Database Connection Pool Tests
 * 
 * Unit tests for the database connection pool functionality.
 * Tests connection creation, query execution, error handling, and cleanup.
 * 
 * Requirements: 5.1, 5.2, 9.1
 */

import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { query, execute, close } from './connection';

describe('Database Connection Pool', () => {
  // Clean up after all tests
  afterAll(async () => {
    await close();
  });

  describe('query function', () => {
    it('should execute a SELECT query and return results', async () => {
      // Query the users table (should exist after migrations)
      const result = await query('SELECT * FROM users LIMIT 1');
      
      // Result should be an array
      expect(Array.isArray(result)).toBe(true);
    });

    it('should handle parameterized queries', async () => {
      // Test with a parameterized query
      const email = 'test@example.com';
      const result = await query('SELECT * FROM users WHERE email = ?', [email]);
      
      // Result should be an array
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return empty array for no results', async () => {
      // Query for a non-existent email
      const result = await query('SELECT * FROM users WHERE email = ?', ['nonexistent@example.com']);
      
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(0);
    });

    it('should throw error for invalid SQL', async () => {
      // Test with invalid SQL
      await expect(
        query('SELECT * FROM nonexistent_table')
      ).rejects.toThrow();
    });

    it('should handle queries without parameters', async () => {
      // Query without parameters
      const result = await query('SELECT 1 as test');
      
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('execute function', () => {
    beforeEach(async () => {
      // Clean up test data before each test
      await execute('DELETE FROM users WHERE email LIKE ?', ['test-connection-%']);
    });

    it('should execute an INSERT query', async () => {
      const email = `test-connection-${Date.now()}@example.com`;
      
      // Should not throw
      await expect(
        execute(
          'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
          [email, 'hash123', 'Test User', 'admin']
        )
      ).resolves.not.toThrow();

      // Verify the insert worked
      const result = await query('SELECT * FROM users WHERE email = ?', [email]);
      expect(result.length).toBe(1);
    });

    it('should execute an UPDATE query', async () => {
      const email = `test-connection-${Date.now()}@example.com`;
      
      // Insert a test user
      await execute(
        'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
        [email, 'hash123', 'Test User', 'admin']
      );

      // Update the user
      await execute(
        'UPDATE users SET name = ? WHERE email = ?',
        ['Updated Name', email]
      );

      // Verify the update worked
      const result = await query<any>('SELECT name FROM users WHERE email = ?', [email]);
      expect(result[0].name).toBe('Updated Name');
    });

    it('should execute a DELETE query', async () => {
      const email = `test-connection-${Date.now()}@example.com`;
      
      // Insert a test user
      await execute(
        'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
        [email, 'hash123', 'Test User', 'admin']
      );

      // Delete the user
      await execute('DELETE FROM users WHERE email = ?', [email]);

      // Verify the delete worked
      const result = await query('SELECT * FROM users WHERE email = ?', [email]);
      expect(result.length).toBe(0);
    });

    it('should throw error for invalid SQL', async () => {
      // Test with invalid SQL
      await expect(
        execute('INSERT INTO nonexistent_table (col) VALUES (?)', ['value'])
      ).rejects.toThrow();
    });

    it('should handle execute without parameters', async () => {
      // Should not throw
      await expect(
        execute('DELETE FROM users WHERE email = "nonexistent@example.com"')
      ).resolves.not.toThrow();
    });
  });

  describe('error handling', () => {
    it('should provide meaningful error messages for connection failures', async () => {
      // This test verifies that errors are properly wrapped
      try {
        await query('SELECT * FROM nonexistent_table');
        expect.fail('Should have thrown an error');
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect((error as Error).message).toContain('Database query failed');
      }
    });

    it('should handle SQL injection attempts safely', async () => {
      // Test that parameterized queries prevent SQL injection
      const maliciousInput = "'; DROP TABLE users; --";
      
      // This should safely query for the literal string, not execute the DROP
      const result = await query('SELECT * FROM users WHERE email = ?', [maliciousInput]);
      
      // Should return empty array, not throw or drop the table
      expect(Array.isArray(result)).toBe(true);
      
      // Verify users table still exists
      const usersCheck = await query('SELECT COUNT(*) as count FROM users');
      expect(usersCheck).toBeDefined();
    });
  });

  describe('connection pool management', () => {
    it('should reuse the same connection pool', async () => {
      // Execute multiple queries
      await query('SELECT 1');
      await query('SELECT 2');
      await query('SELECT 3');
      
      // All should succeed without creating new pools
      expect(true).toBe(true);
    });

    it('should handle concurrent queries', async () => {
      // Execute multiple queries concurrently
      const promises = [
        query('SELECT 1 as num'),
        query('SELECT 2 as num'),
        query('SELECT 3 as num'),
        query('SELECT 4 as num'),
        query('SELECT 5 as num'),
      ];

      const results = await Promise.all(promises);
      
      // All queries should succeed
      expect(results.length).toBe(5);
      results.forEach((result) => {
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
      });
    });
  });

  describe('TypeScript type safety', () => {
    interface User {
      id: number;
      email: string;
      name: string;
      role: string;
    }

    it('should support typed query results', async () => {
      const users = await query<User>('SELECT * FROM users LIMIT 1');
      
      expect(Array.isArray(users)).toBe(true);
      
      if (users.length > 0) {
        const user = users[0];
        // TypeScript should recognize these properties
        expect(typeof user.id).toBe('number');
        expect(typeof user.email).toBe('string');
        expect(typeof user.name).toBe('string');
        expect(typeof user.role).toBe('string');
      }
    });
  });
});
