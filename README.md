# Binzagr CO-RO Website

Modern corporate website for Binzagr CO-RO, manufacturer of Suntop, Suncola, and Sunquick beverages in Saudi Arabia.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **i18n**: next-intl (English/Arabic with RTL support)
- **Forms**: React Hook Form + Zod
- **CMS**: Strapi (headless, self-hosted) - to be integrated

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Project Structure

```
src/
├── app/
│   ├── [locale]/          # i18n routing (en/ar)
│   │   ├── page.tsx       # Homepage
│   │   ├── about/         # About page
│   │   ├── brands/        # Brands overview & detail
│   │   ├── products/      # Product catalog
│   │   ├── careers/       # Job listings
│   │   ├── contact/       # Contact form
│   │   └── ...
│   └── api/               # API routes
├── components/
│   ├── ui/                # Base UI components
│   ├── layout/            # Header, Footer
│   ├── sections/          # Page sections
│   └── features/          # Feature components
├── lib/                   # Utilities
├── messages/              # Translations (en.json, ar.json)
└── types/                 # TypeScript definitions
```

## Features

- Bilingual (English/Arabic) with full RTL support
- Responsive design (mobile-first)
- Animated interactions with Framer Motion
- Product filtering and search
- Job listings with application forms
- Multi-path contact forms
- SEO optimized with metadata
- Accessibility (WCAG 2.1 AA)

## Environment Variables

Create a `.env.local` file:

```env
# CMS (Strapi)
STRAPI_API_URL=http://localhost:1337
STRAPI_API_TOKEN=your-token

# Email (for contact forms)
SENDGRID_API_KEY=your-key
CONTACT_EMAIL=info@binzcoro.com
```

## Deployment

Recommended: Vercel

```bash
vercel deploy
```

## License

Private - Binzagr CO-RO Ltd.
