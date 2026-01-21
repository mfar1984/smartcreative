# Smart Digital Creative Website

Modern Next.js website with admin dashboard for Smart Digital Creative Management & Resources.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local
nano .env.local

# Initialize database
npm run db:init

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📋 Features

- ✅ Modern Next.js 16.1.4 with App Router
- ✅ React 19.2.0
- ✅ TypeScript with strict mode
- ✅ MySQL database integration
- ✅ Admin dashboard with authentication
- ✅ Argon2id password hashing
- ✅ Session-based authentication
- ✅ Responsive design
- ✅ Property-based testing with fast-check
- ✅ Vitest testing framework

## 🗂️ Project Structure

```
smartcreative-website/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Admin dashboard pages
│   ├── login/             # Login page
│   └── ...                # Public pages
├── lib/                   # Shared libraries
│   ├── auth/             # Authentication services
│   └── db/               # Database connection
├── database/             # Database migrations
│   └── migrations/       # SQL migration files
├── .kiro/                # Project documentation
│   ├── specs/           # All specifications
│   └── steering/        # Development guidelines
└── ...
```

## 📚 Documentation

All documentation is organized in `.kiro/specs/`:

### Quick Links
- **[Getting Started](.kiro/specs/database-setup/QUICK_START.md)** - Setup guide
- **[Deployment](.kiro/specs/deployment-guide/QUICK_DEPLOY.md)** - Deploy to production
- **[Security](.kiro/specs/security-setup/SECURITY.md)** - Security best practices
- **[Testing](.kiro/specs/testing-setup/TESTING_SETUP.md)** - Testing guide

### Documentation Categories
- **[Database Setup](.kiro/specs/database-setup/)** - MySQL configuration
- **[Deployment Guide](.kiro/specs/deployment-guide/)** - Production deployment
- **[Security Setup](.kiro/specs/security-setup/)** - Security practices
- **[Testing Setup](.kiro/specs/testing-setup/)** - Testing infrastructure
- **[Admin Dashboard](.kiro/specs/admin-dashboard-system/)** - Dashboard specs

See [.kiro/specs/README.md](.kiro/specs/README.md) for complete documentation index.

## 🛠️ Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Initialize database
npm run db:init
```

## 🔒 Environment Variables

Required environment variables (see `.env.local.example`):

```env
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=your-password
DATABASE_NAME=smartcreative
SESSION_SECRET=your-secret-key
NODE_ENV=development
```

See [ENV_SETUP.md](.kiro/specs/security-setup/ENV_SETUP.md) for detailed setup.

## 🗄️ Database

MySQL database with two main tables:
- **users** - Admin user accounts
- **sessions** - Authentication sessions

See [Database Setup](.kiro/specs/database-setup/) for details.

## 🧪 Testing

Dual testing approach:
- **Unit Tests** - Specific examples and edge cases
- **Property Tests** - Universal properties with fast-check

```bash
npm test                 # Run all tests
npm run test:ui         # Interactive test UI
npm run test:coverage   # Coverage report
```

## 🚀 Deployment

### cPanel Deployment

1. Build production package
2. Upload to cPanel
3. Configure Node.js app
4. Start application

See [Quick Deploy Guide](.kiro/specs/deployment-guide/QUICK_DEPLOY.md) for details.

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📦 Tech Stack

- **Framework**: Next.js 16.1.4
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5.x
- **Database**: MySQL 8.0+
- **Password Hashing**: Argon2id
- **Testing**: Vitest + fast-check
- **Styling**: CSS Modules + Bootstrap

## 🔐 Security

- ✅ Argon2id password hashing with salt
- ✅ httpOnly session cookies
- ✅ Parameterized SQL queries (SQL injection prevention)
- ✅ Input validation and sanitization
- ✅ Rate limiting on login attempts
- ✅ CSRF protection
- ✅ XSS prevention

See [SECURITY.md](.kiro/specs/security-setup/SECURITY.md) for best practices.

## 📝 License

Private - Smart Digital Creative Management & Resources

## 🤝 Contributing

This is a private project. For internal development guidelines, see [.kiro/steering/agents.md](.kiro/steering/agents.md).

## 📞 Support

For issues or questions:
- Check documentation in `.kiro/specs/`
- Review troubleshooting guides
- Contact development team

---

**Version**: 0.1.0  
**Last Updated**: January 2026  
**Node.js**: 20.19.4+  
**Next.js**: 16.1.4
