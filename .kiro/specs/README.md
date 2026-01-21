# Specifications and Documentation

This directory contains all project specifications, documentation, and guides organized by category.

## 📁 Directory Structure

### Active Specs

- **[admin-dashboard-system/](./admin-dashboard-system/)** - Admin dashboard with authentication
  - Requirements, Design, Tasks for admin panel implementation
  
- **[database-setup/](./database-setup/)** - Database configuration and setup
  - MySQL schema, connection pool, initialization scripts
  
- **[deployment-guide/](./deployment-guide/)** - Production deployment guides
  - cPanel setup, HTTPS configuration, troubleshooting
  
- **[security-setup/](./security-setup/)** - Security best practices
  - Environment variables, password hashing, secure coding
  
- **[testing-setup/](./testing-setup/)** - Testing infrastructure
  - Vitest configuration, property-based testing, test guidelines

### Reference Specs

- **[website-foundation/](./website-foundation/)** - Original website foundation
  - Base website requirements and design
  
- **[contact-form-integration/](./contact-form-integration/)** - Contact form feature
  - Example spec for contact form
  
- **[version-updates/](./version-updates/)** - Version update logs
  - Next.js and dependency update history

### Archive

- **[archive/](./archive/)** - Historical documentation
  - Old plans and fixes for reference

## 🚀 Quick Links

### Getting Started
1. [Database Setup Guide](.kiro/specs/database-setup/QUICK_START.md)
2. [Environment Variables Setup](.kiro/specs/security-setup/ENV_SETUP.md)
3. [Testing Setup](.kiro/specs/testing-setup/TESTING_SETUP.md)

### Deployment
1. [Quick Deploy Guide](.kiro/specs/deployment-guide/QUICK_DEPLOY.md)
2. [Production Ready Checklist](.kiro/specs/deployment-guide/PRODUCTION_READY.md)
3. [cPanel Configuration](.kiro/specs/deployment-guide/CPANEL_FIX.md)

### Security
1. [Security Best Practices](.kiro/specs/security-setup/SECURITY.md)
2. [Environment Setup](.kiro/specs/security-setup/ENV_SETUP.md)

## 📖 Documentation Standards

All specs follow the requirements-first workflow:
1. **requirements.md** - User stories and acceptance criteria
2. **design.md** - Architecture and implementation details
3. **tasks.md** - Step-by-step implementation tasks

## 🔍 Finding Documentation

Use the directory structure above or search by topic:
- **Database**: See `database-setup/`
- **Deployment**: See `deployment-guide/`
- **Security**: See `security-setup/`
- **Testing**: See `testing-setup/`
- **Features**: See individual feature folders

## 📝 Adding New Specs

When creating new specs:
1. Create a new folder: `.kiro/specs/feature-name/`
2. Add three files: `requirements.md`, `design.md`, `tasks.md`
3. Update this README with a link to your spec
4. Follow the spec-driven development methodology

## 🎯 Current Active Development

- ✅ Database setup complete
- ✅ Testing infrastructure ready
- 🚧 Admin dashboard system (in progress)
- 📋 Planned: Content management features

---

For questions or issues, refer to the specific documentation in each folder.
