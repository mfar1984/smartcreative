---
inclusion: always
---

# Smart Digital Creative - Development Rules

## Project Overview
This is a Next.js 16 website for Smart Digital Creative Management & Resources, a company based in Sibu, Sarawak, Malaysia specializing in event management, online registration platforms, and digital creative solutions.

## Tech Stack
- **Framework**: Next.js 16.1.4 with App Router (Turbopack enabled)
- **React**: 19.2.0
- **TypeScript**: 5.x
- **Node.js**: ≥ 20.9.0 (Current: 20.19.5)
- **Styling**: Tailwind CSS 4 + Bootstrap 5 (hybrid approach)
- **Authentication**: NextAuth.js with Prisma adapter
- **Database**: Prisma ORM
- **Form Handling**: React Hook Form with Zod validation
- **State Management**: Zustand
- **Deployment**: Standalone output for cPanel

## Architecture Patterns

### File Structure
```
app/
  ├── (routes)/          # Page routes
  ├── layout.tsx         # Root layout with vendor CSS/JS
  ├── globals.css        # Minimal global styles
  └── page.tsx           # Home page

components/
  ├── layout/            # Header, Footer, Topbar, Menu
  ├── sections/          # Reusable page sections
  └── ui/                # UI components (Container, etc.)

public/
  └── assets/            # Static assets (CSS, JS, images, vendor libs)
```

### Component Guidelines
1. **Use Client Components Sparingly**: Only add `"use client"` when needed (interactivity, hooks, event handlers)
2. **Server Components by Default**: Leverage Next.js 16 server components for better performance
3. **Container Pattern**: Use the `Container` component for consistent max-width and padding
4. **TypeScript**: All components must be typed with proper interfaces

### Styling Approach
1. **Hybrid System**: Bootstrap 5 for layout/grid + Tailwind for utilities
2. **Vendor CSS**: Bootstrap, AOS, GLightbox, Swiper loaded via CDN in layout.tsx
3. **Custom CSS**: Main styles in `/public/assets/css/main.css`
4. **Dark Theme**: Primary design uses dark backgrounds with neon accents
5. **Responsive**: Mobile-first approach, test all breakpoints

### Color Scheme
- **Primary Accent**: `#47b2e4` (cyan blue)
- **Dark Background**: `#1a1a2e`, `#16213e`
- **Neon Effects**: Cyan, magenta, yellow, teal for cards and highlights
- **Text**: White/light gray on dark backgrounds

## Code Standards

### TypeScript
```typescript
// ✅ Good - Proper typing
interface ComponentProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function Component({ title, subtitle, children }: ComponentProps) {
  return <div>{children}</div>;
}

// ❌ Bad - No types
export default function Component({ title, subtitle, children }) {
  return <div>{children}</div>;
}
```

### Component Structure
```typescript
// ✅ Good - Clean, typed, documented
"use client"; // Only if needed

import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

/**
 * Reusable button component with variants
 */
export default function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={`btn btn-${variant}`}
    >
      {label}
    </button>
  );
}
```

### Image Optimization
```typescript
// ✅ Good - Next.js Image with proper sizing
import Image from 'next/image';

<Image 
  src="/assets/img/logo.png" 
  alt="Smart Digital Creative Logo"
  width={200}
  height={60}
  priority // For above-fold images
/>

// ❌ Bad - Regular img tag
<img src="/assets/img/logo.png" alt="Logo" />
```

### Routing
```typescript
// ✅ Good - Next.js Link
import Link from 'next/link';
<Link href="/services">Services</Link>

// ❌ Bad - Regular anchor
<a href="/services">Services</a>
```

## Animation & Effects

### AOS (Animate On Scroll)
```html
<!-- Initialized in layout.tsx -->
<div data-aos="fade-up" data-aos-delay="100">
  Content
</div>
```

### Neon Effects
Use predefined classes from main.css:
- `.neon-border-cyan`, `.neon-border-magenta`, `.neon-border-yellow`
- `.neon-card`, `.stat-card`, `.value-card-neon`
- `.glow-text`, `.hollow-title`

## Performance

### Build Configuration
```typescript
// next.config.ts
output: "standalone" // For cPanel deployment
```

### Best Practices
1. Use `priority` prop for above-fold images
2. Lazy load components below the fold
3. Minimize client-side JavaScript
4. Use server components for static content
5. Optimize images (WebP format preferred)

## Forms & Validation

### React Hook Form + Zod
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    // Handle submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}
    </form>
  );
}
```

## Database & Authentication

### Prisma
- Schema defined in `prisma/schema.prisma`
- Run migrations: `npx prisma migrate dev`
- Generate client: `npx prisma generate`

### NextAuth.js
- Configuration in `app/api/auth/[...nextauth]/route.ts`
- Use Prisma adapter for session management
- Implement proper role-based access control

## Testing

### Commands
```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint check
```

### Pre-deployment Checklist
- [ ] All TypeScript errors resolved
- [ ] No console errors in browser
- [ ] Responsive on mobile, tablet, desktop
- [ ] Images optimized and loading properly
- [ ] Forms validated and working
- [ ] Links and navigation functional
- [ ] SEO metadata complete

## Common Patterns

### Page Template
```typescript
import PageHeader from '@/components/sections/PageHeader';
import { Container } from '@/components/ui';

export default function ServicePage() {
  return (
    <>
      <PageHeader 
        title="Service Name" 
        subtitle="Brief description"
      />
      <main className="main">
        <section className="section">
          <Container>
            {/* Content */}
          </Container>
        </section>
      </main>
    </>
  );
}
```

### Section with Animation
```typescript
<section className="section dark-background">
  <div className="container section-title" data-aos="fade-up">
    <h2>Section Title</h2>
    <p>Section subtitle</p>
  </div>
  <div className="container">
    <div className="row gy-4">
      <div className="col-lg-6" data-aos="fade-right">
        {/* Content */}
      </div>
    </div>
  </div>
</section>
```

## Deployment

### cPanel Deployment
1. Build: `npm run build`
2. Upload `.next/standalone` folder
3. Upload `public` folder
4. Upload `node_modules` (or run `npm ci --production`)
5. Set Node.js version to 20.x
6. Start command: `node server.js`

## Important Notes

1. **Bootstrap + Tailwind**: Don't conflict classes, use Bootstrap for grid/layout, Tailwind for utilities
2. **Vendor Libraries**: Loaded via CDN in layout.tsx, don't reinstall via npm
3. **Dark Theme**: Default design, maintain consistency
4. **Malaysian Context**: Company based in Sibu, Sarawak - consider local context
5. **Bilingual Support**: Prepare for Malay/English content where needed

## Contact & Support

**Company**: Smart Digital Creative Management & Resources  
**Registration**: 202303326459 (003562257-U)  
**Location**: Sibu, Sarawak, Malaysia  
**Focus**: Event Management, Online Registration, Digital Creative Solutions
