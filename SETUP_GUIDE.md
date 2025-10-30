# PT Gawai Mutu Digital - Setup & Deployment Guide

## Panduan Lengkap untuk Frontend Developer (Dita)

---

## 1. Prerequisites

Sebelum memulai, pastikan Anda telah menginstall:

- **Node.js** (v18 atau lebih baru): https://nodejs.org
- **npm** atau **yarn**: Biasanya sudah terinstall dengan Node.js
- **Git**: https://git-scm.com
- **Code Editor**: VS Code (recommended): https://code.visualstudio.com

Verifikasi instalasi:
\`\`\`bash
node --version
npm --version
git --version
\`\`\`

---

## 2. Project Setup

### Clone Repository
\`\`\`bash
git clone https://github.com/gawaimutu/website.git
cd website
\`\`\`

### Install Dependencies
\`\`\`bash
npm install
# atau
yarn install
\`\`\`

### Setup Environment Variables

Buat file `.env.local` di root project:

\`\`\`bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
\`\`\`

**Untuk Production:**
\`\`\`bash
NEXT_PUBLIC_API_URL=https://api.gawaimutu.com/api
NEXT_PUBLIC_SITE_URL=https://gawaimutu.com
\`\`\`

### Run Development Server
\`\`\`bash
npm run dev
# atau
yarn dev
\`\`\`

Buka browser dan akses: http://localhost:3000

---

## 3. Project Structure

\`\`\`
website/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Global styles
│   ├── about/
│   │   └── page.tsx            # About page
│   ├── services/
│   │   └── page.tsx            # Services page
│   ├── team/
│   │   └── page.tsx            # Team page
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/
│   │       └── page.tsx        # Blog detail
│   ├── contact/
│   │   └── page.tsx            # Contact page
│   └── admin/
│       └── page.tsx            # Admin dashboard
├── components/
│   ├── navigation.tsx          # Navigation bar
│   ├── hero.tsx                # Hero section
│   ├── features.tsx            # Features section
│   ├── services.tsx            # Services section
│   ├── cta.tsx                 # Call to action
│   └── footer.tsx              # Footer
├── public/
│   └── images/                 # Static images
├── .env.local                  # Environment variables
├── next.config.mjs             # Next.js config
├── tsconfig.json               # TypeScript config
└── package.json                # Dependencies
\`\`\`

---

## 4. Key Features & Implementation

### Landing Page
- **File**: `app/page.tsx`
- **Components**: Navigation, Hero, Features, Services, CTA, Footer
- **Features**: Responsive design, smooth scrolling, call-to-action buttons

### About Page
- **File**: `app/about/page.tsx`
- **Content**: Company story, vision, mission, values
- **Features**: Company statistics, team highlights

### Services Page
- **File**: `app/services/page.tsx`
- **Content**: 6 main services with detailed features
- **Features**: Service cards, process workflow

### Team Page
- **File**: `app/team/page.tsx`
- **Features**: Fetches team data from API, displays member profiles with social links
- **API Integration**: `GET /api/team`

### Blog Page
- **File**: `app/blog/page.tsx`
- **Features**: Blog listing with category filter, pagination
- **API Integration**: `GET /api/blog?published=true`

### Blog Detail Page
- **File**: `app/blog/[slug]/page.tsx`
- **Features**: Full article display with metadata
- **API Integration**: `GET /api/blog/:slug`

### Contact Page
- **File**: `app/contact/page.tsx`
- **Features**: Contact form with validation, success/error messages
- **API Integration**: `POST /api/contact`

### Admin Dashboard
- **File**: `app/admin/page.tsx`
- **Features**: Login, overview stats, blog management, team management, message management
- **Note**: Requires backend authentication implementation

---

## 5. API Integration

### Environment Variables
\`\`\`javascript
// Akses API URL di client-side
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
\`\`\`

### Fetch Examples

#### Get Team Data
\`\`\`javascript
// app/team/page.tsx
const fetchTeam = async () => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/team`);
  const data = await response.json();
  return data.data;
};
\`\`\`

#### Submit Contact Form
\`\`\`javascript
// app/contact/page.tsx
const handleSubmit = async (formData) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  const data = await response.json();
  return data;
};
\`\`\`

#### Get Blog Posts
\`\`\`javascript
// app/blog/page.tsx
const fetchBlog = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/blog?published=true`
  );
  const data = await response.json();
  return data.data;
};
\`\`\`

---

## 6. Styling & Customization

### Color System
Colors are defined in `app/globals.css` using CSS variables:

\`\`\`css
:root {
  --primary: oklch(0.25 0.15 260);
  --secondary: oklch(0.45 0.12 260);
  --accent: oklch(0.35 0.18 260);
  --background: oklch(0.98 0.001 0);
  --foreground: oklch(0.15 0.01 0);
  /* ... more colors ... */
}
\`\`\`

### Tailwind CSS
Menggunakan Tailwind CSS v4 untuk styling. Contoh:

\`\`\`tsx
<div className="bg-primary text-primary-foreground rounded-lg p-4">
  Content
</div>
\`\`\`

### Responsive Design
Menggunakan Tailwind breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

\`\`\`tsx
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Responsive grid */}
</div>
\`\`\`

---

## 7. Development Workflow

### Creating a New Page

1. **Create page file**:
\`\`\`bash
mkdir -p app/new-page
touch app/new-page/page.tsx
\`\`\`

2. **Add content**:
\`\`\`tsx
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function NewPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      {/* Your content */}
      <Footer />
    </main>
  )
}
\`\`\`

3. **Update navigation** in `components/navigation.tsx` to add link

### Creating a New Component

1. **Create component file**:
\`\`\`bash
touch components/my-component.tsx
\`\`\`

2. **Write component**:
\`\`\`tsx
export default function MyComponent() {
  return (
    <div className="...">
      {/* Component content */}
    </div>
  )
}
\`\`\`

3. **Import and use** in pages

---

## 8. Testing

### Manual Testing
1. Test all pages in development mode
2. Test responsive design (mobile, tablet, desktop)
3. Test API integration with backend
4. Test form submissions
5. Test navigation and routing

### Browser Testing
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

---

## 9. Build & Deployment

### Build for Production
\`\`\`bash
npm run build
# atau
yarn build
\`\`\`

### Test Production Build Locally
\`\`\`bash
npm run build
npm run start
\`\`\`

### Deploy to Vercel (Recommended)

1. **Push to GitHub**:
\`\`\`bash
git add .
git commit -m "Initial commit"
git push origin main
\`\`\`

2. **Connect to Vercel**:
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Configure environment variables
   - Click "Deploy"

3. **Set Environment Variables in Vercel**:
   - Go to Project Settings → Environment Variables
   - Add `NEXT_PUBLIC_API_URL` with production API URL
   - Add `NEXT_PUBLIC_SITE_URL` with production site URL

### Deploy to Other Platforms

**Netlify**:
\`\`\`bash
npm install -g netlify-cli
netlify deploy --prod
\`\`\`

**GitHub Pages**:
- Configure `next.config.mjs` for static export
- Push to `gh-pages` branch

---

## 10. Performance Optimization

### Image Optimization
- Use Next.js `Image` component for automatic optimization
- Compress images before uploading
- Use WebP format when possible

### Code Splitting
- Next.js automatically code-splits at page level
- Use dynamic imports for large components:

\`\`\`tsx
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('@/components/heavy'), {
  loading: () => <p>Loading...</p>
})
\`\`\`

### Caching
- Leverage browser caching
- Use SWR for data fetching and caching
- Implement service workers for offline support

---

## 11. SEO Optimization

### Metadata
Update metadata in `app/layout.tsx`:

\`\`\`tsx
export const metadata: Metadata = {
  title: 'PT Gawai Mutu Digital',
  description: 'Solusi digital berkualitas tinggi',
  keywords: ['digital', 'transformasi', 'teknologi'],
  openGraph: {
    title: 'PT Gawai Mutu Digital',
    description: 'Solusi digital berkualitas tinggi',
    url: 'https://gawaimutu.com',
    siteName: 'Gawai Mutu Digital',
    images: [
      {
        url: 'https://gawaimutu.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
  },
}
\`\`\`

### Sitemap
Create `public/sitemap.xml`:

\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://gawaimutu.com</loc>
    <lastmod>2024-01-15</lastmod>
  </url>
  <url>
    <loc>https://gawaimutu.com/about</loc>
  </url>
  <!-- More URLs -->
</urlset>
\`\`\`

---

## 12. Troubleshooting

### Common Issues

**Issue**: API calls returning 404
- **Solution**: Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Ensure backend is running on correct port
- Verify API endpoints match documentation

**Issue**: Images not loading
- **Solution**: Check image paths in `public/` folder
- Verify image URLs are correct
- Check CORS settings if using external images

**Issue**: Styling not applying
- **Solution**: Clear `.next` folder: `rm -rf .next`
- Rebuild: `npm run build`
- Check Tailwind CSS configuration

**Issue**: Build fails
- **Solution**: Check for TypeScript errors: `npm run type-check`
- Clear node_modules: `rm -rf node_modules && npm install`
- Check for missing dependencies

---

## 13. Git Workflow

### Branch Strategy
\`\`\`bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature

# Create Pull Request on GitHub
\`\`\`

### Commit Messages
- Use clear, descriptive messages
- Format: `type: description`
- Examples:
  - `feat: add blog page`
  - `fix: fix navigation styling`
  - `docs: update API documentation`

---

## 14. Useful Commands

\`\`\`bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run type-check       # Check TypeScript types

# Git
git status               # Check status
git log                  # View commit history
git diff                 # View changes
git branch               # List branches
\`\`\`

---

## 15. Resources & Documentation

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **TypeScript**: https://www.typescriptlang.org
- **Vercel Deployment**: https://vercel.com/docs

---

## 16. Support & Contact

For questions or issues:
- Email: dev@gawaimutu.com
- Slack: #frontend-support
- GitHub Issues: https://github.com/gawaimutu/website/issues

---

**Last Updated**: January 2024
**Version**: 1.0
