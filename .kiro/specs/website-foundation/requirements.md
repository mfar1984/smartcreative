# Website Foundation - Requirements

## Overview
Dokumentasi requirements untuk Smart Digital Creative Management & Resources website foundation yang telah dibina menggunakan Next.js 16 dengan App Router.

## 1. User Stories

### 1.1 Visitor Experience
**As a** website visitor  
**I want to** navigate easily through the website  
**So that** I can find information about Smart Digital Creative's services and company information

**Acceptance Criteria:**
- Navigation menu accessible from all pages
- Responsive design works on mobile, tablet, and desktop
- Page load time under 3 seconds
- Smooth scroll animations using AOS library

### 1.2 Company Information Display
**As a** potential client  
**I want to** learn about the company's mission, vision, and values  
**So that** I can understand if they align with my needs

**Acceptance Criteria:**
- About Us section displays company registration details
- Mission, Vision, and Values sections clearly presented
- Dark theme with neon accents for modern look
- Content organized in readable sections

### 1.3 Services Showcase
**As a** business owner  
**I want to** view available services  
**So that** I can determine which services suit my needs

**Acceptance Criteria:**
- Services overview on homepage
- Individual service pages for detailed information
- Service categories: Event Management, Online Registration, Digital Creative
- Clear call-to-action buttons

### 1.4 Contact Capability
**As a** interested client  
**I want to** contact the company  
**So that** I can inquire about services or request quotes

**Acceptance Criteria:**
- Contact page with form
- Form validation using Zod
- Company contact information displayed
- Form submission feedback

## 2. Technical Requirements

### 2.1 Framework & Architecture
- Next.js 16.1.4 with App Router (Turbopack enabled by default)
- React 19.2.0
- TypeScript 5.x for type safety
- Node.js ≥ 20.9.0 (recommended: 20.19.5+)
- Server components by default, client components only when needed

### 2.2 Styling System
- Tailwind CSS 4 for utility classes
- Bootstrap 5 for grid and layout
- Custom CSS in `/public/assets/css/main.css`
- Dark theme as primary design
- Neon effects (cyan, magenta, yellow, teal)

### 2.3 Performance
- Standalone output for cPanel deployment
- Image optimization using Next.js Image component
- Lazy loading for below-fold content
- AOS animations for scroll effects

### 2.4 SEO & Metadata
- Proper meta tags in layout.tsx
- Descriptive page titles
- Alt text for all images
- Semantic HTML structure

### 2.5 Responsive Design
- Mobile-first approach
- Breakpoints: sm (540px), md (720px), lg (960px), xl (1140px)
- Touch-friendly navigation on mobile
- Optimized images for different screen sizes

## 3. Content Requirements

### 3.1 Homepage Sections
1. Hero section with company tagline
2. About Us (Who We Are)
3. Our Mission (3 key points)
4. Our Vision (3 strategic goals)
5. Our Values (4 core values)
6. Our Objectives (4 strategic objectives)
7. Services Overview (3 main services)

### 3.2 Service Pages
- Event Management
- Online Registration
- Digital Creative

### 3.3 Additional Pages
- Portfolio
- Shop
- Contact

## 4. Design Requirements

### 4.1 Color Palette
- Primary Accent: #47b2e4 (cyan blue)
- Dark Backgrounds: #1a1a2e, #16213e
- Neon Accents: Cyan, Magenta (#ff00ff), Yellow (#ffff00), Teal
- Text: White and light gray on dark backgrounds

### 4.2 Typography
- Primary Font: Open Sans
- Secondary Font: Poppins
- Accent Font: Jost
- Loaded from Google Fonts

### 4.3 Components
- Container component with size variants
- PageHeader component for internal pages
- Neon card components with glow effects
- Animated sections with AOS

## 5. Integration Requirements

### 5.1 Third-Party Libraries
- Bootstrap 5 (via CDN)
- AOS (Animate On Scroll)
- GLightbox (lightbox gallery)
- Swiper (carousel/slider)
- Isotope (filtering/sorting)

### 5.2 Future Integrations
- NextAuth.js for authentication
- Prisma for database operations
- React Hook Form + Zod for form handling
- Zustand for state management

## 6. Deployment Requirements

### 6.1 Build Configuration
- Output: standalone (for cPanel)
- Node.js version: 20.x
- Production build optimization

### 6.2 Hosting
- cPanel compatible
- Node.js support required
- SSL certificate for HTTPS

## 7. Accessibility Requirements

### 7.1 WCAG Compliance
- Proper heading hierarchy
- Alt text for images
- Keyboard navigation support
- Sufficient color contrast

### 7.2 Semantic HTML
- Use appropriate HTML5 elements
- ARIA labels where needed
- Form labels properly associated

## 8. Browser Support

### 8.1 Supported Browsers
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

### 8.2 Mobile Browsers
- iOS Safari
- Chrome Mobile
- Samsung Internet

## 9. Security Requirements

### 9.1 Form Security
- Input validation (client and server)
- CSRF protection
- XSS prevention
- Rate limiting for form submissions

### 9.2 Data Protection
- HTTPS only
- Secure headers
- No sensitive data in client-side code

## 10. Maintenance Requirements

### 10.1 Code Quality
- TypeScript strict mode
- ESLint configuration
- Consistent code formatting
- Component documentation

### 10.2 Updates
- Regular dependency updates
- Security patch monitoring
- Performance monitoring
- Error logging

## Success Metrics

1. **Performance**: Page load time < 3 seconds
2. **Accessibility**: WCAG 2.1 AA compliance
3. **SEO**: Lighthouse score > 90
4. **Mobile**: Responsive on all devices
5. **Browser**: Works on all supported browsers

## Future Enhancements

1. Multi-language support (Malay/English)
2. Blog/News section
3. Client testimonials
4. Portfolio gallery with filtering
5. Online booking system
6. Payment integration
7. Admin dashboard
8. Analytics integration
