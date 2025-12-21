# UNDP Digital & AI Hub - Web Portal

<div align="center">

![UNDP Logo](https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/UNDP_logo.svg/200px-UNDP_logo.svg.png)

**A comprehensive web platform serving as the official communication channel, capability showcase, collaboration platform, monitoring layer, and pipeline engine for UNDP Digital & AI Hub in Bangladesh.**

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-blue?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)

[Features](#-features) • [Quick Start](#-quick-start) • [Project Structure](#-project-structure) • [Deployment](#-deployment) • [Documentation](#-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Development Guide](#-development-guide)
- [Deployment](#-deployment)
- [Data Structure](#-data-structure)
- [Environment Variables](#-environment-variables)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

The UNDP Digital & AI Hub (DAI) Web Portal is a modern, responsive web application built with Next.js 14, designed to:

- **Showcase** DAI's capabilities, services, and achievements
- **Facilitate** collaboration and partnership opportunities
- **Provide** learning resources and capacity development programs
- **Enable** innovation pipeline management and idea submission
- **Support** service requests and engagement tracking
- **Offer** a secure portal for clients and partners

### Implementation Status

✅ **100% Complete - Production Ready**

All user-facing features from the website plan are implemented, tested, and ready for deployment.

---

## ✨ Features

### 🌐 Public Site Features

- **🏠 Homepage** - Mission statement, key metrics, featured highlights, upcoming events
- **📖 About DAI** - Comprehensive information with 6 subpages:
  - Who We Are
  - Why DAI
  - For Whom
  - How We Work
  - Team
  - Contact
- **🛠️ Services & Products** - Detailed catalog of services and toolkits
- **💼 Portfolio** - Showcase of projects and products with detail pages
- **🏆 Achievements** - Awards, milestones, publications, and impact stories
- **📰 Media & Events** - News, events, and photo gallery with detail pages
- **📚 Learning** - Courses, programs, and resources library (CDaaS)
- **🤝 Partners** - Partner categories and collaboration guide
- **👥 Current Clients** - List of ministries and LGIs supported
- **💡 Innovation Pipeline** - Idea submission and tracking system
- **✈️ Upcoming Missions** - Mission details and registration
- **📝 Request Support** - Multi-step service request form

### 🔐 Secure Portal Features

- **📊 Dashboard** - Overview of assignments, activities, and resources
- **📋 Assignment Management** - Track progress, milestones, and updates
- **👤 Profile Management** - Edit profile and settings
- **📁 Resource Library** - Access to downloaded resources
- **📈 Management Dashboard** - Portfolio health and metrics (for admins)

### 🎨 Interactive Features

- **🤖 AI Agent** - Floating chatbot with FAQ assistance
- **🔍 Site-wide Search** - Search across all content types
- **📧 Newsletter Subscription** - Email subscription component
- **📱 Responsive Design** - Fully optimized for all devices
- **♿ Accessibility** - WCAG compliant design

---

## 🛠️ Tech Stack

### Core Framework
- **Next.js 14.2** - React framework with App Router
- **React 18.3** - UI library
- **TypeScript 5.3** - Type safety

### Styling & UI
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **Framer Motion 10.16** - Animation library
- **Lucide React 0.294** - Icon library

### Utilities
- **date-fns 2.30** - Date formatting and manipulation

### Development Tools
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing
- **ESLint** - Code linting

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** 9.0+ or **yarn** 1.22+
- **Git** (for version control)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/undp-digital-ai-hub.git
   cd undp-digital-ai-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

**Note:** If you encounter path issues with spaces in the directory name on Windows:
```bash
node node_modules\next\dist\bin\next dev
```

---

## 📁 Project Structure

```
undp-digital-ai-hub/
├── app/                          # Next.js App Router directory
│   ├── about/                    # About DAI section
│   │   ├── who-we-are/          # Who We Are page
│   │   ├── why-dia/              # Why DAI page
│   │   ├── for-whom/             # For Whom page
│   │   ├── how-we-work/          # How We Work page
│   │   ├── team/                 # Team page
│   │   ├── contact/              # Contact page
│   │   └── page.tsx              # About hub page
│   ├── achievements/             # Achievements page
│   ├── clients/                  # Current Clients page
│   ├── dashboard/                # Secure portal
│   │   ├── page.tsx              # Dashboard home
│   │   ├── assignments/          # Assignment management
│   │   │   ├── [id]/            # Assignment detail
│   │   │   └── page.tsx
│   │   ├── management/           # Management dashboard
│   │   ├── activities/           # User activities
│   │   ├── resources/            # Resource library
│   │   ├── edit-profile/         # Profile editing
│   │   └── settings/             # User settings
│   ├── learning/                 # Learning & CDaaS
│   │   ├── courses/              # Course catalog
│   │   │   └── [id]/            # Course detail
│   │   ├── programs/             # Learning programs
│   │   │   └── [id]/            # Program detail
│   │   └── page.tsx
│   ├── media-events/             # Media & Events
│   │   ├── news/                 # News/Blogs
│   │   │   └── [id]/            # News detail
│   │   ├── events/               # Events
│   │   │   └── [id]/            # Event detail
│   │   ├── gallery/              # Photo gallery
│   │   │   └── [id]/            # Photo detail
│   │   └── page.tsx
│   ├── missions/                 # Upcoming Missions
│   ├── partners/                 # Partners
│   │   ├── collaborate/         # Collaboration guide
│   │   └── page.tsx
│   ├── pipeline/                 # Innovation Pipeline
│   │   ├── [id]/                # Idea detail
│   │   └── page.tsx
│   ├── portfolio/                # Portfolio
│   │   ├── [id]/                # Project/Product detail
│   │   └── page.tsx
│   ├── services/                 # Services & Products
│   ├── request-support/          # Service Request Form
│   ├── login/                    # Login page
│   ├── signup/                   # Signup page
│   ├── forgot-password/          # Password reset
│   ├── privacy/                  # Privacy Policy
│   ├── terms/                    # Terms of Use
│   ├── accessibility/            # Accessibility statement
│   ├── sitemap/                  # Sitemap page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage
│   ├── globals.css               # Global styles
│   ├── loading.tsx               # Loading component
│   ├── error.tsx                 # Error boundary
│   └── not-found.tsx             # 404 page
├── components/                    # Reusable React components
│   ├── Navbar.tsx                # Navigation bar
│   ├── Footer.tsx                # Footer component
│   ├── NewsletterSubscription.tsx # Newsletter component
│   ├── SiteSearch.tsx             # Site-wide search
│   └── AIAgent.tsx               # AI FAQ assistant
├── data/                         # Data files (TypeScript)
│   ├── achievements.ts           # Achievements data
│   ├── courses.ts                # Course catalog
│   ├── events.ts                 # Events data
│   ├── gallery.ts                # Gallery photos
│   ├── missions.ts               # Missions data
│   ├── news.ts                   # News articles
│   ├── partners.ts               # Partners data
│   ├── pipeline.ts               # Pipeline ideas
│   ├── portfolio.ts             # Portfolio items
│   ├── programs.ts               # Learning programs
│   ├── services.ts               # Services & products
│   ├── team.ts                   # Team members
│   └── strategicFocus.ts         # Strategic focus areas
├── public/                       # Static assets
│   └── demo-files/               # Demo PDF files
│       ├── case-study-sample.pdf
│       ├── dai-overview-brochure.pdf
│       ├── digital-service-design-toolkit.pdf
│       ├── dpi-mapping-methodology.pdf
│       ├── partnership-guide.pdf
│       ├── project-brief-sample.pdf
│       └── responsible-ai-framework.pdf
├── scripts/                      # Utility scripts
│   └── generate-pdfs.js          # PDF generation script
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── postcss.config.js             # PostCSS configuration
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

---

## 💻 Development Guide

### Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Code Style

- **TypeScript** - All components and pages use TypeScript
- **Functional Components** - React functional components with hooks
- **Tailwind CSS** - Utility-first styling approach
- **Component Structure** - Reusable, modular components

### Adding New Pages

1. Create a new directory in `app/` with `page.tsx`
2. Export a default React component
3. Add metadata for SEO (optional)
4. Update navigation if needed

### Adding New Components

1. Create component file in `components/`
2. Use TypeScript interfaces for props
3. Follow existing component patterns
4. Export default component

### Data Management

- All data is stored in TypeScript files in `data/` directory
- Each data file exports typed interfaces and arrays
- Data can be imported and used in pages/components

---

## 🚀 Deployment

### Vercel (Recommended)

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Configure (if needed)**
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

### Other Platforms

**Netlify:**
- Connect GitHub repository
- Build command: `npm run build`
- Publish directory: `.next`

**Self-hosted:**
```bash
npm run build
npm start
```

### Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test production build locally (`npm start`)
- [ ] Verify all PDF files are committed
- [ ] Check all images load correctly
- [ ] Test responsive design on mobile
- [ ] Verify all links work
- [ ] Test forms and interactions

---

## 📊 Data Structure

### Portfolio Items
```typescript
{
  id: string
  title: string
  description: string
  type: 'product' | 'project'
  status: string
  sector: string
  partner: string
  githubUrl?: string
  demoUrl?: string
}
```

### Events
```typescript
{
  id: string
  title: string
  description: string
  date: string
  location: string
  category: string
  imageUrl?: string
}
```

### Services
```typescript
{
  id: string
  title: string
  description: string
  category: 'service' | 'product'
  features: string[]
  deliverables?: string[]
}
```

See individual data files in `data/` directory for complete type definitions.

---

## 🔧 Environment Variables

Currently, no environment variables are required. If you need to add them:

1. Create `.env.local` file:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   NEXT_PUBLIC_API_URL=https://api.your-domain.com
   ```

2. Access in code:
   ```typescript
   const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
   ```

3. Add to Vercel:
   - Project Settings → Environment Variables
   - Add variables for Production, Preview, and Development

---

## 🔗 Route Redirects

The following routes are automatically redirected (configured in `next.config.js`):

- `/events` → `/media-events`
- `/knowledge` → `/learning`
- `/projects` → `/portfolio`

---

## 🎨 Design System

### Colors
- **Primary Blue**: `#0468B1` (UNDP Blue)
- **Dark Blue**: `#003366`
- **Accent Red**: `#D1392A`
- **Text Dark**: `#232323`
- **Background Light**: `#F7F7F7`

### Typography
- **Headers**: Montserrat (Google Fonts)
- **Body**: Inter (Google Fonts)

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (Windows)
taskkill /PID <PID> /F

# Or use different port
$env:PORT=3001; npm run dev
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### PDF Files Not Loading
- Ensure PDF files are in `public/demo-files/`
- Check file paths in code match actual file names
- Verify files are committed to Git

---

## 📚 Documentation

Additional documentation files:

- `DEPLOYMENT_CHECKLIST.md` - Detailed deployment guide
- `DEPLOYMENT_GUIDE.md` - Platform-specific deployment instructions
- `IMPLEMENTATION_STATUS.md` - Feature implementation status
- `COMPLETE_FEATURES_LIST.md` - Complete feature checklist
- `PROJECT_SUMMARY.md` - Project overview

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Guidelines

- Follow TypeScript best practices
- Use functional components and hooks
- Maintain consistent code style
- Add comments for complex logic
- Update documentation as needed

---

## 📝 License

This project is developed for **UNDP Bangladesh**. All rights reserved.

---

## 📞 Contact & Support

- **Email**: info.bd@undp.org
- **Website**: [UNDP Bangladesh](https://www.undp.org/bangladesh)
- **Project Repository**: [GitHub](https://github.com/yourusername/undp-digital-ai-hub)

---

## 🎉 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

<div align="center">

**Made with ❤️ for UNDP Digital & AI Hub Bangladesh**

[⬆ Back to Top](#undp-digital--ai-hub---web-portal)

</div>
