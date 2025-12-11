# UNDP Digital & AI Hub - Web Portal

A centralized digital platform serving as a catalytic enabler of digital innovation for UNDP Bangladesh. The site functions as a knowledge repository, portfolio showcase, and service request portal.

## Features

- **Home Page**: Vision statement, mission, and strategic focus areas
- **About Us**: Team structure and roadmap timeline
- **Knowledge Hub & Tools**: Searchable resource library with filters
- **Portfolio Repository**: Technical assets and code repositories
- **Project Portfolio**: Case studies of ongoing collaborations
- **Events**: Calendar/list view of workshops and activities
- **Request Support**: Service request form for Hub support

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Date Handling**: date-fns
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

**Note:** If you encounter path issues with spaces in the directory name, you can use:
```bash
node node_modules\next\dist\bin\next dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── about/             # About Us page
│   ├── events/            # Events page
│   ├── knowledge/         # Knowledge Hub page
│   ├── portfolio/         # Portfolio Repository page
│   ├── projects/          # Project Portfolio page
│   ├── request-support/   # Request Support page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Navbar.tsx         # Navigation bar
│   └── Footer.tsx         # Footer component
├── data/                  # Data files
│   ├── events.ts          # Events data
│   ├── knowledge.ts       # Knowledge items data
│   ├── portfolio.ts       # Portfolio items data
│   ├── projects.ts        # Projects data
│   ├── roadmap.ts         # Roadmap data
│   ├── strategicFocus.ts  # Strategic focus areas
│   └── team.ts            # Team members data
└── public/                # Static assets
```

## Design System

### Colors
- **Primary Blue**: #006EB0 (UNDP Blue)
- **Dark Blue**: #003366
- **Accent Red**: #D1392A
- **Text Dark**: #232323
- **Background Light**: #F7F7F7

### Typography
- **Headers**: Montserrat
- **Body**: Inter

## Features Implemented

✅ Responsive design (Mobile, Tablet, Desktop)
✅ Sticky navbar with active state highlighting
✅ Client-side search functionality
✅ Filtering by category/status/type
✅ Card-based layout inspired by Open Gov design
✅ Smooth animations with Framer Motion
✅ Form handling with validation
✅ Demo data in separate data files
✅ UNDP brand guidelines compliance

## License

This project is developed for UNDP Bangladesh.

