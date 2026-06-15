# Luxury E-Commerce Store

A modern, high-performance, headless e-commerce platform built with Next.js 15, TypeScript, Tailwind CSS, and Zustand. Designed for premium brands with focus on performance, customization, and luxury UX.

## Features

- **Modern Tech Stack**: Next.js 15+ with App Router, TypeScript, Tailwind CSS v4
- **Fast Performance**: Server components, image optimization, static generation
- **State Management**: Zustand for lightweight, efficient cart management
- **Responsive Design**: Mobile-first luxury aesthetic with elegant typography and spacing
- **Component Architecture**: Well-organized structure for scalability and maintainability
- **E-commerce Ready**: Cart functionality, product pages, collections, checkout flow
- **Accessibility**: WCAG-compliant with proper semantic HTML
- **SEO Optimized**: Next.js best practices for search visibility
- **Dark/Light Mode Ready**: Configured CSS custom properties for theme switching

## Project Structure

```
enm-luxury-store/
├── app/                       # Next.js App Router
│   ├── (site)/               # Route group for main store
│   │   ├── layout.tsx        # Store layout with header/footer
│   │   ├── page.tsx          # Homepage with hero, featured products
│   │   ├── products/         # Product listing & details
│   │   ├── collections/      # Collection pages
│   │   ├── cart/             # Shopping cart
│   │   └── account/          # User account (scaffold)
│   ├── globals.css           # Global styles & luxury design system
│   ├── layout.tsx            # Root layout
│   └── favicon.ico
├── components/
│   ├── ui/                   # Primitive components (buttons, cards, etc.)
│   ├── layout/               # Header, Footer
│   ├── product/              # ProductCard, ProductGallery, etc.
│   ├── cart/                 # CartDrawer, Checkout components
│   └── common/               # Modals, animations
├── lib/
│   ├── utils.ts              # Utility functions (formatPrice, slug, etc.)
│   └── constants.ts          # App-wide constants, navigation, config
├── hooks/
│   └── useCart.ts            # Custom cart hook
├── store/
│   └── cart.ts               # Zustand cart store
├── types/
│   └── index.ts              # TypeScript definitions
├── public/
│   ├── images/               # High-res product photography
│   └── videos/               # Lifestyle videos
├── .env.local.example        # Environment variables template
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ (20+ recommended)
- npm, yarn, or pnpm

### Installation

1. Navigate to the project:
   ```bash
   cd enm-luxury-store
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` from the template:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Then update with your credentials (Shopify API keys, Stripe keys, etc.)

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development

### Available Scripts

- `npm run dev` — Start development server with hot reload
- `npm run build` — Build for production
- `npm start` — Start production server
- `npm run lint` — Run ESLint checks

### Key Technologies

| Tech | Purpose |
|------|---------|
| **Next.js 15** | React framework with App Router, SSR, Static Generation |
| **TypeScript** | Type-safe development |
| **Tailwind CSS v4** | Utility-first styling |
| **Zustand** | Lightweight state management for cart |
| **Framer Motion** | Smooth animations (installed, ready to use) |
| **Lucide React** | Icon library |

## Integration Guides

### Shopify Integration

For Shopify Hydrogen / Storefront API:

1. Install Shopify packages:
   ```bash
   npm install @shopify/hydrogen @shopify/storefront-api-client
   ```

2. Add API credentials to `.env.local`:
   ```
   NEXT_PUBLIC_SHOPIFY_STORE_URL=your-store.myshopify.com
   NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-token
   ```

3. Create API wrapper in `lib/shopify.ts`

### Custom Backend

For a custom backend (Node/Express + Prisma + PostgreSQL):

1. Create API routes in `app/api/`
2. Implement data fetching in `lib/` utilities

### Stripe Payments

```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

## Performance Tips

- **Images**: Use `next/image` for automatic optimization
- **Data Fetching**: Use `async` Server Components
- **Static Generation**: Use `generateStaticParams()` for product pages

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [Shopify API Docs](https://shopify.dev)
- [Stripe Docs](https://stripe.com/docs)

## License

MIT — feel free to use for commercial projects
