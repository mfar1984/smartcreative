# REBUILD PLAN - EXACT COPY ANSARTECHNOLOGIES

## What I Found in ANSARTECHNOLOGIES:

### 1. **Header Structure:**
```tsx
<header className="header d-flex align-items-center fixed-top">
  <div className="container-fluid container-xl position-relative d-flex align-items-center">
    <Link href="/" className="logo d-flex align-items-center me-auto">
      <Image src="/logo.png" />
    </Link>
    <Menu />
    <Link className="btn-getstarted" href="/contact">Contact Us</Link>
  </div>
</header>
```

### 2. **Hero Structure:**
```tsx
<section className="hero section dark-background">
  <div className="container">
    <div className="row gy-4">
      <div className="col-lg-6 order-2 order-lg-1">
        {/* Content */}
      </div>
      <div className="col-lg-6 order-1 order-lg-2">
        {/* Image */}
      </div>
    </div>
  </div>
</section>
```

### 3. **Footer Structure:**
```tsx
<footer className="footer">
  <div className="container footer-top">
    <div className="row gy-4">
      <div className="col-lg-4 col-md-6">
        {/* Company info */}
      </div>
      <div className="col-lg-2 col-md-3">
        {/* Quick links */}
      </div>
      {/* ... more columns */}
    </div>
  </div>
</footer>
```

## KEY FINDINGS:

1. **Uses Bootstrap CSS** (not pure Tailwind)
2. **Container classes:** `container` and `container-fluid container-xl`
3. **Bootstrap Grid:** `row`, `col-lg-6`, `col-md-3`, etc.
4. **Bootstrap utilities:** `d-flex`, `align-items-center`, `me-auto`, etc.

## ACTION PLAN:

1. ✅ Install Bootstrap CSS
2. ✅ Rewrite Header component - EXACT structure
3. ✅ Rewrite Hero component - EXACT structure
4. ✅ Rewrite Footer component - EXACT structure
5. ✅ Use Bootstrap classes instead of custom Tailwind
6. ✅ Import ANSAR's main.css for exact styling

## STARTING NOW...

