# PT Gawai Mutu Digital - Website

Website profesional untuk PT Gawai Mutu Digital - perusahaan solusi digital berkualitas tinggi.

## Overview

Website ini dibangun menggunakan teknologi modern:
- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js, MySQL (akan diintegrasikan)
- **Deployment**: Vercel (Frontend), Render/Railway (Backend)

## Features

### Public Pages
- **Landing Page**: Hero section, features, services, CTA
- **About**: Company story, vision, mission, values
- **Services**: Detailed service offerings with features
- **Team**: Team member profiles with social links
- **Blog**: Article listing with category filter and detail pages
- **Contact**: Contact form with email submission

### Admin Features
- **Dashboard**: Overview statistics and recent activity
- **Blog Management**: Create, edit, delete articles
- **Team Management**: Manage team members
- **Message Management**: View and respond to contact messages

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation

\`\`\`bash
# Clone repository
git clone https://github.com/gawaimutu/website.git
cd website

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Run development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
website/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── team/              # Team page
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── admin/             # Admin dashboard
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── navigation.tsx
│   ├── hero.tsx
│   ├── features.tsx
│   ├── services.tsx
│   ├── cta.tsx
│   └── footer.tsx
├── public/                # Static assets
├── .env.local            # Environment variables
├── next.config.mjs       # Next.js configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
\`\`\`

## Environment Variables

Create `.env.local` file:

\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
\`\`\`

For production:

\`\`\`env
NEXT_PUBLIC_API_URL=https://api.gawaimutu.com/api
NEXT_PUBLIC_SITE_URL=https://gawaimutu.com
\`\`\`

## Available Scripts

\`\`\`bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript types
\`\`\`

## API Integration

The frontend integrates with backend APIs for:
- Fetching team members
- Fetching blog posts
- Submitting contact forms
- Admin dashboard operations

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API specifications.

## Styling

- **Framework**: Tailwind CSS v4
- **Colors**: Custom color system defined in `globals.css`
- **Responsive**: Mobile-first design with breakpoints at 640px, 768px, 1024px, 1280px

## Performance

- Optimized images with Next.js Image component
- Code splitting at page level
- Lazy loading for components
- Caching strategies for API calls

## SEO

- Metadata configuration in `app/layout.tsx`
- Open Graph tags for social sharing
- Sitemap and robots.txt
- Semantic HTML structure

## Deployment

### Frontend (Vercel)

\`\`\`bash
# Push to GitHub
git push origin main

# Deploy via Vercel dashboard
# https://vercel.com
\`\`\`

### Backend Integration

See [BACKEND_INTEGRATION_CHECKLIST.md](./BACKEND_INTEGRATION_CHECKLIST.md) for backend setup.

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

## Documentation

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Complete setup and development guide
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - API specifications
- [BACKEND_INTEGRATION_CHECKLIST.md](./BACKEND_INTEGRATION_CHECKLIST.md) - Backend integration checklist
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Deployment instructions

## Team

- **Frontend Developer**: Dita Kusuma
- **Backend Developer**: Ahmad Wijaya
- **Project Manager**: Budi Santoso
- **UI/UX Designer**: Siti Nurhaliza

## Support

For questions or issues:
- Email: dev@gawaimutu.com
- Slack: #development
- GitHub Issues: https://github.com/gawaimutu/website/issues

## License

© 2025 PT Gawai Mutu Digital. All rights reserved.

## Changelog

### v1.0 (January 2024)
- Initial release
- Landing page with all sections
- About, Services, Team, Blog pages
- Contact form
- Admin dashboard (basic)
- API integration documentation

---

**Last Updated**: January 2024
**Version**: 1.0
