# Website Foundation - Design Document

## 1. System Architecture

### 1.1 High-Level Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                     Next.js App Router                       │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Pages      │  │  Components  │  │   Public     │     │
│  │  (Routes)    │  │   (Reusable) │  │   (Static)   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
├─────────────────────────────────────────────────────────────┤
│              Server Components (Default)                     │
│              Client Components (When Needed)                 │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Tailwind    │  │  Bootstrap   │  │  Custom CSS  │     │
│  │    CSS       │  │      5       │  │   (Vendor)   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 Directory Structure
```
smartcreative-website/
├── app/
│   ├── layout.tsx              # Root layout with vendor scripts
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Minimal global styles
│   ├── home-dark.css           # Homepage specific styles
│   ├── contact/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── services/
│   │   ├── event-management/
│   │   ├── online-registration/
│   │   └── digital-creative/
│   └── shop/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Main navigation
│   │   ├── Footer.tsx          # Footer with links
│   │   ├── Topbar.tsx          # Top info bar
│   │   ├── Menu.tsx            # Navigation menu
│   │   └── HeaderLogo.tsx      # Logo component
│   ├── sections/
│   │   └── PageHeader.tsx      # Page title section
│   └── ui/
│       ├── Container.tsx       # Responsive container
│       └── index.ts            # Barrel export
├── public/
│   └── assets/
│       ├── css/
│       │   └── main.css        # Main stylesheet
│       ├── js/
│       │   └── main.js         # Main JavaScript
│       ├── img/                # Images
│       └── vendor/             # Third-party libraries
└── .kiro/
    ├── steering/
    │   └── agents.md           # Development rules
    └── specs/
        └── website-foundation/
            ├── requirements.md
            ├── design.md
            └── tasks.md
```

## 2. Component Design

### 2.1 Layout Components

#### Header Component
```typescript
// components/layout/Header.tsx
"use client";

interface HeaderProps {
  // No props needed - reads from navigation config
}

Features:
- Fixed position on scroll
- Responsive mobile menu
- Active link highlighting
- Smooth scroll to sections
```

#### Footer Component
```typescript
// components/layout/Footer.tsx
interface FooterProps {
  // Static content
}

Sections:
- Company info
- Quick links
- Services
- Contact details
- Social media links
- Copyright notice
```

#### Topbar Component
```typescript
// components/layout/Topbar.tsx
Features:
- Contact information
- Social media icons
- Dismissible on mobile
```

### 2.2 UI Components

#### Container Component
```typescript
// components/ui/Container.tsx
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

Sizes:
- sm: max-w-[540px]
- md: max-w-[720px]
- lg: max-w-[960px]
- xl: max-w-[1140px]
- full: w-full
```

#### PageHeader Component
```typescript
// components/sections/PageHeader.tsx
interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

Features:
- Dark background with gradient
- Centered text
- Responsive typography
- Consistent spacing
```

### 2.3 Section Components

#### Hero Section
```typescript
Features:
- Full-width background image
- Two-column layout (text + image)
- Call-to-action buttons
- AOS animations
- Responsive stacking on mobile
```

#### About Section
```typescript
Features:
- Company information
- Service categories grid
- Neon-bordered cards
- Animated on scroll
```

#### Mission/Vision/Values Sections
```typescript
Features:
- Neon card designs
- Icon-based visual hierarchy
- Gradient backgrounds
- Glow effects
```

## 3. Styling System

### 3.1 CSS Architecture

#### Layer Priority
1. **Vendor CSS** (Bootstrap, AOS, etc.) - Loaded first
2. **Custom CSS** (main.css) - Theme and components
3. **Tailwind Utilities** - Fine-tuning and spacing
4. **Inline Styles** - Component-specific overrides

#### Color System
```css
:root {
  --accent-color: #47b2e4;
  --dark-bg-1: #1a1a2e;
  --dark-bg-2: #16213e;
  --neon-cyan: #00ffff;
  --neon-magenta: #ff00ff;
  --neon-yellow: #ffff00;
  --neon-teal: #00ffaa;
}
```

### 3.2 Component Classes

#### Neon Effects
```css
.neon-border-cyan { border: 2px solid var(--neon-cyan); }
.neon-border-magenta { border: 2px solid var(--neon-magenta); }
.neon-border-yellow { border: 2px solid var(--neon-yellow); }

.neon-card {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  box-shadow: 0 0 20px rgba(71, 178, 228, 0.3);
}

.glow-text {
  text-shadow: 0 0 10px rgba(71, 178, 228, 0.8);
}
```

#### Section Styles
```css
.section {
  padding: 60px 0;
}

.dark-background {
  background-color: var(--dark-bg-1);
  color: #fff;
}

.light-background {
  background-color: #f8f9fa;
  color: #333;
}
```

### 3.3 Responsive Breakpoints
```css
/* Mobile First */
@media (min-width: 576px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 992px) { /* lg */ }
@media (min-width: 1200px) { /* xl */ }
```

## 4. Animation Strategy

### 4.1 AOS (Animate On Scroll)
```typescript
// Initialized in layout.tsx
AOS.init({
  duration: 600,
  easing: 'ease-in-out',
  once: true,
  mirror: false
});
```

#### Common Animations
```html
<!-- Fade effects -->
<div data-aos="fade-up">
<div data-aos="fade-down">
<div data-aos="fade-left">
<div data-aos="fade-right">

<!-- Zoom effects -->
<div data-aos="zoom-in">
<div data-aos="zoom-out">

<!-- Flip effects -->
<div data-aos="flip-left">
<div data-aos="flip-right">

<!-- With delay -->
<div data-aos="fade-up" data-aos-delay="100">
```

### 4.2 CSS Animations
```css
/* Floating animation for decorative elements */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

.floating-element {
  animation: float 3s ease-in-out infinite;
}

/* Glow pulse */
@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 20px rgba(71, 178, 228, 0.3); }
  50% { box-shadow: 0 0 40px rgba(71, 178, 228, 0.6); }
}
```

## 5. Data Flow

### 5.1 Static Content
```typescript
// Content stored in components
// Future: Move to CMS or JSON files

const services = [
  {
    id: 'event-management',
    title: 'Event Management',
    icon: 'bi-calendar-event',
    description: '...',
    link: '/services/event-management'
  },
  // ...
];
```

### 5.2 Navigation Structure
```typescript
const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services', submenu: [
    { label: 'Event Management', href: '/services/event-management' },
    { label: 'Online Registration', href: '/services/online-registration' },
    { label: 'Digital Creative', href: '/services/digital-creative' }
  ]},
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Shop', href: '/shop' },
  { label: 'Contact', href: '/contact' }
];
```

## 6. Performance Optimization

### 6.1 Image Optimization
```typescript
// Use Next.js Image component
import Image from 'next/image';

<Image
  src="/assets/img/hero.png"
  alt="Description"
  width={800}
  height={600}
  priority // For above-fold images
  loading="lazy" // For below-fold images
/>
```

### 6.2 Code Splitting
```typescript
// Automatic with Next.js App Router
// Each route is automatically code-split

// Dynamic imports for heavy components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Spinner />
});
```

### 6.3 Font Loading
```html
<!-- Preconnect to Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin />

<!-- Load fonts with display=swap -->
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
```

## 7. SEO Strategy

### 7.1 Metadata
```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: 'Smart Digital Creative Management & Resources',
  description: 'Event management, online registration, and digital creative solutions in Sibu, Sarawak, Malaysia',
  keywords: ['event management', 'online registration', 'digital creative', 'Sibu', 'Sarawak', 'Malaysia'],
  openGraph: {
    title: 'Smart Digital Creative',
    description: '...',
    images: ['/assets/img/og-image.png']
  }
};
```

### 7.2 Structured Data
```typescript
// Future implementation
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Smart Digital Creative Management & Resources",
  "url": "https://smartdigitalcreative.com",
  "logo": "https://smartdigitalcreative.com/assets/img/logo.png",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Sibu",
    "addressRegion": "Sarawak",
    "addressCountry": "MY"
  }
};
```

## 8. Accessibility

### 8.1 Semantic HTML
```html
<!-- Use proper heading hierarchy -->
<h1>Main Title</h1>
<h2>Section Title</h2>
<h3>Subsection Title</h3>

<!-- Use semantic elements -->
<header>, <nav>, <main>, <section>, <article>, <footer>

<!-- Proper form labels -->
<label for="email">Email</label>
<input id="email" type="email" />
```

### 8.2 ARIA Labels
```html
<!-- Navigation -->
<nav aria-label="Main navigation">

<!-- Buttons -->
<button aria-label="Close menu">
  <i class="bi bi-x"></i>
</button>

<!-- Images -->
<img src="..." alt="Descriptive text" />
```

### 8.3 Keyboard Navigation
```typescript
// Ensure all interactive elements are keyboard accessible
// Tab order follows logical flow
// Focus indicators visible
```

## 9. Testing Strategy

### 9.1 Manual Testing Checklist
- [ ] All pages load without errors
- [ ] Navigation works on all pages
- [ ] Forms validate correctly
- [ ] Images load and display properly
- [ ] Animations trigger correctly
- [ ] Responsive on mobile, tablet, desktop
- [ ] Cross-browser compatibility

### 9.2 Automated Testing (Future)
```typescript
// Unit tests for components
// Integration tests for pages
// E2E tests for critical flows
```

## 10. Deployment

### 10.1 Build Process
```bash
# Install dependencies
npm ci

# Build for production (uses Turbopack by default)
npm run build

# Output: .next/standalone folder
```

**Note**: Next.js 16.1+ uses Turbopack as the default bundler for faster builds (2-5x faster than Webpack).

### 10.2 cPanel Setup
```
1. Upload .next/standalone to server
2. Upload public folder
3. Upload node_modules (or run npm ci --production)
4. Set Node.js version to 20.x
5. Configure start command: node server.js
6. Set up SSL certificate
7. Configure domain/subdomain
```

## 11. Future Enhancements

### 11.1 Phase 2 Features
- Multi-language support (i18n)
- Blog/News section with CMS
- Client testimonials with carousel
- Portfolio gallery with filtering
- Online booking system

### 11.2 Phase 3 Features
- User authentication (NextAuth.js)
- Admin dashboard
- Payment integration (Stripe)
- Email notifications
- Analytics dashboard

### 11.3 Technical Improvements
- Implement proper testing suite
- Add error boundary components
- Implement logging system
- Add monitoring (Sentry)
- Optimize bundle size
- Implement PWA features

## 12. Correctness Properties

### 12.1 Navigation Properties
**Property 1.1**: All navigation links must resolve to valid routes
**Property 1.2**: Active link highlighting must match current route
**Property 1.3**: Mobile menu must toggle correctly

### 12.2 Responsive Properties
**Property 2.1**: All content must be readable on screens ≥ 320px width
**Property 2.2**: Images must not overflow containers
**Property 2.3**: Touch targets must be ≥ 44x44px on mobile

### 12.3 Performance Properties
**Property 3.1**: Initial page load must complete in < 3 seconds
**Property 3.2**: Largest Contentful Paint (LCP) < 2.5 seconds
**Property 3.3**: Cumulative Layout Shift (CLS) < 0.1

### 12.4 Accessibility Properties
**Property 4.1**: All images must have alt text
**Property 4.2**: Color contrast ratio must be ≥ 4.5:1
**Property 4.3**: All interactive elements must be keyboard accessible

## 13. Maintenance

### 13.1 Regular Tasks
- Update dependencies monthly
- Review and fix security vulnerabilities
- Monitor performance metrics
- Update content as needed
- Backup database regularly

### 13.2 Documentation
- Keep README.md updated
- Document new features
- Update API documentation
- Maintain changelog

## Conclusion

This design document provides a comprehensive blueprint for the Smart Digital Creative website foundation. The architecture leverages Next.js 16's App Router for optimal performance, combines Bootstrap and Tailwind for flexible styling, and implements a dark theme with neon accents for a modern, professional appearance.

The modular component structure ensures maintainability and scalability for future enhancements.
