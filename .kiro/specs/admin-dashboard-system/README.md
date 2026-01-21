# Admin Dashboard System

Secure admin dashboard with authentication for Smart Creative website.

## 📚 Specification Files

1. **[requirements.md](./requirements.md)** - Requirements document
   - 10 major requirements
   - 50+ acceptance criteria
   - User stories and scenarios

2. **[design.md](./design.md)** - Design document
   - System architecture
   - Component interfaces
   - Database schema
   - 17 correctness properties
   - Testing strategy

3. **[tasks.md](./tasks.md)** - Implementation tasks
   - 15 major tasks
   - 50+ sub-tasks
   - Property-based tests
   - Checkpoints

## 🎯 Features

- ✅ User authentication (email/password)
- ✅ Argon2id password hashing with salt
- ✅ Session management (24-hour sessions)
- ✅ Route protection middleware
- ✅ Dashboard layout (sidebar, topbar, footer)
- ✅ Overview page with statistics
- ✅ Logout functionality
- ✅ Security best practices

## 🔒 Security

- **Password Hashing**: Argon2id with unique salt per password
- **Session Cookies**: httpOnly, secure, sameSite
- **SQL Injection Prevention**: Parameterized queries
- **XSS Prevention**: Input sanitization
- **Rate Limiting**: 5 login attempts per 15 minutes
- **CSRF Protection**: sameSite cookie attribute

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'admin',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);
```

### Sessions Table
```sql
CREATE TABLE sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  token VARCHAR(64) NOT NULL UNIQUE,
  expires_at DATETIME NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_token (token),
  INDEX idx_expires_at (expires_at)
);
```

## 🧪 Testing

### Property-Based Tests (17 properties)
1. Password Hash Round-Trip Verification
2. Unique Salt Generation
3. Session Creation on Successful Authentication
4. Authentication Rejection for Invalid Credentials
5. Email Format Validation
6. Password Length Validation
7. Session Validation Consistency
8. Session Invalidation on Logout
9. Expired Session Cleanup
10. Route Protection for Unauthenticated Requests
11. Route Access for Authenticated Requests
12. Navigation Active State
13. User Name Display
14. SQL Injection Prevention
15. XSS Prevention
16. Consistent Error Messages
17. Rate Limiting Enforcement

### Unit Tests
- Database operations
- Authentication service
- Session management
- Server actions
- React components

## 📁 File Structure

```
lib/
├── auth/
│   ├── password-hasher.ts       # Argon2id hashing
│   ├── session-manager.ts       # Session CRUD
│   └── authentication-service.ts # Login/logout logic
├── db/
│   ├── connection.ts            # MySQL connection pool
│   └── repositories/
│       ├── user-repository.ts   # User CRUD
│       └── session-repository.ts # Session CRUD
app/
├── login/
│   ├── page.tsx                 # Login page (server)
│   └── LoginForm.tsx            # Login form (client)
├── dashboard/
│   ├── layout.tsx               # Dashboard layout (server)
│   ├── page.tsx                 # Overview page (server)
│   └── components/
│       ├── Sidebar.tsx          # Navigation sidebar (client)
│       ├── TopBar.tsx           # Top bar with logout (client)
│       ├── Footer.tsx           # Footer (server)
│       └── StatsCard.tsx        # Statistics card (client)
├── actions/
│   ├── auth.ts                  # Login/logout actions
│   └── user.ts                  # User actions
middleware.ts                     # Route protection
```

## 🚀 Implementation Status

- [x] Task 1: Project infrastructure and database
  - [x] 1.1 Install dependencies
  - [x] 1.2 Create database schema
  - [x] 1.3 Implement connection pool
  - [ ] 1.4 Write database tests
- [ ] Task 2: Password hashing
- [ ] Task 3: Session management
- [ ] Task 4: Authentication service
- [ ] Task 5: Checkpoint
- [ ] Task 6: Server actions
- [ ] Task 7: Route protection
- [ ] Task 8: Login page
- [ ] Task 9: Dashboard layout
- [ ] Task 10: Overview page
- [ ] Task 11: Checkpoint
- [ ] Task 12: Error handling
- [ ] Task 13: Database seed
- [ ] Task 14: Integration testing
- [ ] Task 15: Final checkpoint

## 🔗 Related Documentation

- [Database Setup](../database-setup/README.md)
- [Security Setup](../security-setup/SECURITY.md)
- [Testing Setup](../testing-setup/TESTING_SETUP.md)
- [Deployment Guide](../deployment-guide/README.md)

## 📝 Requirements Traceability

All 10 requirements are fully documented with acceptance criteria and mapped to:
- Design components
- Implementation tasks
- Test cases (unit + property tests)

See [requirements.md](./requirements.md) for complete requirements.

## 🎨 UI Components

### Dashboard Layout
- **Sidebar**: Navigation menu with active state highlighting
- **TopBar**: User name display and logout button
- **Footer**: Copyright and static content
- **Main Content**: Page-specific content area

### Overview Page
- **Welcome Message**: Personalized greeting with user name
- **Statistics Cards**: Placeholder cards for metrics
- **Recent Activity**: Placeholder section for activity feed

## 🔐 Authentication Flow

1. User submits credentials via login form
2. Server action validates input format
3. Authentication service queries database
4. Password hasher verifies password
5. Session manager creates session
6. Server sets httpOnly cookie
7. Client redirects to dashboard

## 📊 Session Management

- **Token**: 32-byte random hex string
- **Duration**: 24 hours
- **Storage**: MySQL sessions table
- **Cookie**: httpOnly, secure, sameSite=lax
- **Cleanup**: Automatic on validation (lazy cleanup)

---

**Status**: In Development  
**Started**: January 2026  
**Tech Stack**: Next.js 16.1.4, React 19.2.0, MySQL, Argon2id
