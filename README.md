# WorkableHub - E-commerce Platform for Local Businesses

A production-quality, visually appealing public shop website with a comprehensive design system foundation. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## 🎨 Design System

### Color Palette

**Platform Colors:**
- Warm Slate: `#F8FAFC`
- Deep Teal: `#0F766E`
- Charcoal: `#1F2937`

**Status Colors:**
- Emerald: `#10B981`
- Amber: `#F59E0B`

**Default Shop Theme:**
- Blue: `#2563EB`

### Typography

- **Display**: Geist Sans (modern, approachable)
- **Body**: Geist Sans (highly readable)
- **Monospace**: Geist Mono

### Custom Animations

- Float effect for hero elements
- Orbit animation for product cards
- Fade in/up transitions
- Pulse effects for CTAs
- Blob animations for backgrounds
- Smooth hover transitions

## 📁 Project Structure

```
/app
  /components
    /shared              # Reusable UI components
      - Button.tsx       # Multiple variants with loading states
      - Input.tsx        # With validation and focus states
      - Card.tsx         # With hover effects
      - Badge.tsx        # Status and discount variants
      - Modal.tsx        # Overlay with blur backdrop
      - Container.tsx    # Responsive container
      - SectionDivider.tsx # Decorative dividers
    /shop                # Shop-specific sections
      - Navbar.tsx       # Sticky navigation with scroll behavior
      - Hero.tsx         # Split layout with animated products
      - About.tsx        # Centered content with parallax
      - Products.tsx     # Bento grid with quick view modal
      - Contact.tsx      # Contact methods + form
      - Footer.tsx       # Three-column footer
    /layout
      - ShopLayout.tsx   # Main shop page layout
  /shop
    /[slug]
      - page.tsx         # Dynamic shop page
  - page.tsx             # Platform landing page
  - layout.tsx           # Root layout
  - globals.css          # Custom animations & theme tokens
/data
  - shops.ts             # Shop metadata
  - products.ts          # Product data
```

## 🚀 Features

### Shared Components

All components are:
- **Theme-aware**: Accept `themeColor` prop for dynamic theming
- **Accessible**: ARIA labels, keyboard navigation, proper focus states
- **Responsive**: Mobile-first design approach
- **Smooth**: 200-300ms transitions, no jarring changes

### Shop Template

**Navbar (Sticky)**
- Shrinks on scroll (64px → 56px)
- Active section highlighting
- Mobile hamburger menu
- Smooth scroll navigation

**Hero Section (Split Layout)**
- Left: Shop name, tagline, CTAs
- Right: 3 animated product cards in orbit
- Gradient background with organic blobs
- Trust badge with founding year

**About Section**
- Centered content with floated image
- Paragraph-by-paragraph fade-in animation
- Radial gradient background

**Products Section (Bento Grid)**
- Asymmetric grid (first product spans 2 columns)
- Hover effects: lift, shadow, image scale
- Quick view modal with quantity selector
- Discount badges
- Empty state with friendly message

**Contact Section**
- Contact methods (Phone, WhatsApp, Address)
- Contact form with inline validation
- Topographic pattern background
- WhatsApp button with pulse animation

**Footer**
- Dark theme (#1E293B)
- Three-column layout
- WorkableHub branding
- Quick links with smooth scroll

## 🎯 Key Design Principles

### Visual Quality
- ✅ Generous spacing (80-120px section gaps)
- ✅ Asymmetric layouts (not uniform)
- ✅ Shadow hierarchy (subtle → deep on hover)
- ✅ Smooth transitions (200-300ms)
- ✅ Micro-interactions (button press, input focus)
- ✅ Real visual depth (floating cards, parallax)
- ✅ Decorative elements (blobs, grain texture, wavy dividers)

### Accessibility
- ✅ Keyboard navigation (Tab, Escape)
- ✅ Focus indicators (2px outline in theme color)
- ✅ Touch targets (minimum 44-48px)
- ✅ ARIA labels on icons
- ✅ Color contrast (WCAG AA)
- ✅ Semantic HTML

### Responsiveness
- ✅ Mobile-first approach
- ✅ Hamburger navigation on mobile
- ✅ Stacked layouts on mobile
- ✅ Lazy loading images
- ✅ Appropriate keyboard types (tel, email)

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.1
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS v4
- **Fonts**: Geist Sans & Mono

## 📦 Installation

```bash
npm install
```

## 🔧 Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the platform landing page.

Visit [http://localhost:3000/shop/ahmed-garments](http://localhost:3000/shop/ahmed-garments) to see the demo shop.

## 🏗️ Build

```bash
npm run build
```

## 🚀 Start Production Server

```bash
npm start
```

## 🧪 Lint

```bash
npm run lint
```

## 📝 Adding a New Shop

1. Add shop data to `data/shops.ts`:

```typescript
{
  slug: "your-shop-slug",
  name: "Your Shop Name",
  tagline: "Your Tagline",
  description: "Your shop description...",
  phone: "+92XXXXXXXXXX",
  whatsapp: "+92XXXXXXXXXX",
  address: "Your Address",
  founded: 2024,
  themeColor: "#2563EB", // Your brand color
}
```

2. Add products to `data/products.ts`:

```typescript
{
  id: "1",
  shopSlug: "your-shop-slug",
  name: "Product Name",
  price: 1000,
  currency: "Rs.",
  description: "Product description...",
  image: "#3B82F6", // Placeholder color or image URL
  discount: 20, // Optional
  inStock: true,
}
```

3. Access your shop at `/shop/your-shop-slug`

## 🎨 Customizing Theme Colors

Each shop can have its own theme color that drives:
- Primary buttons
- Focus states
- Links and accents
- Active navigation indicators
- Hover effects

Simply set the `themeColor` property in the shop data.

## 🌟 Demo Shop

**Ahmed Garments**
- URL: `/shop/ahmed-garments`
- Theme: Blue (#2563EB)
- 8 sample products
- Full demonstration of all features

## 📱 Responsive Breakpoints

- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

## ⚡ Performance

- Static Site Generation (SSG) for all shop pages
- Optimized animations (60fps)
- Lazy loading for images
- Minimal JavaScript bundle
- CSS-only animations where possible

## 🎓 Component Reusability

All shared components (`/app/components/shared`) are designed to be reused in:
- Public shop pages ✅
- Admin dashboard (future phase)
- Any other section of the platform

They accept theme colors and can adapt to different contexts while maintaining consistent behavior and accessibility.

## 🔮 Future Enhancements

- Shopping cart functionality
- Payment integration
- Order management
- Admin dashboard
- Multi-language support
- Product search and filtering
- Customer reviews
- Wishlist functionality

## 📄 License

All rights reserved © 2025 WorkableHub

---

Built with ❤️ for local businesses
