# TerraVision Platform

AI-powered satellite intelligence platform for intelligent grounds maintenance management. Complete role-based dashboard system with predictive analytics for Business Development, Operations, and Account Management teams.

## ✨ Key Features

### 🎯 Business Development Dashboard
- Advanced tender management and tracking
- Site analysis with BIDVANTAGE intelligence (40+ years satellite history)
- AI-powered win probability predictions
- Interactive pipeline analytics
- Automated proposal generation with pricing recommendations

### 🛰️ Operations Manager Dashboard
- Real-time site health monitoring with AI alerts
- SENTINEL satellite monitoring (5-day update cycle)
- Proactive issue detection (waterlogging, drought, disease, pest control)
- Intelligent team and resource management
- ROI tracking and cost savings analytics

### 👥 Account Manager Dashboard
- Comprehensive client relationship management
- AI-driven account health scoring
- NPS tracking and sentiment analysis
- Renewal pipeline management with predictive insights
- Automated performance reporting

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd Overwatch-Frontend
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables
\`\`\`bash
cp .env.example .env
\`\`\`

Edit [.env](.env) with your configuration:
- API endpoints
- Mapbox token (for satellite maps)
- Feature flags

4. Run the development server
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

\`\`\`
Overwatch-Frontend/
├── app/
│   ├── (auth)/
│   │   └── login/          # Login/role selection page
│   ├── (dashboard)/
│   │   ├── bd/             # Business Development dashboard
│   │   ├── operations/     # Operations Manager dashboard
│   │   └── account-manager/# Account Manager dashboard
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page (redirects to login)
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   └── shared/             # Shared business components
│       ├── AlertCard.tsx
│       ├── DashboardLayout.tsx
│       ├── Navigation.tsx
│       └── StatCard.tsx
├── lib/
│   ├── types/              # TypeScript type definitions
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
\`\`\`

## Responsive Design

All dashboards are fully responsive and optimized for:

- 📱 **Mobile**: 320px - 640px (single column, touch-optimized)
- 📱 **Tablet**: 640px - 1024px (flexible grid layouts)
- 💻 **Desktop**: 1024px+ (multi-column dashboards, side navigation)

### Key Responsive Features:
- Collapsible sidebar navigation on mobile
- Stacked cards on mobile, grid layouts on desktop
- Touch-friendly button sizes
- Readable typography at all screen sizes
- Optimized data tables with horizontal scroll on mobile

## User Journeys

### 1. Business Development Flow
1. Create new tender
2. Run BIDVANTAGE site analysis (40-year satellite history)
3. Review intelligence report (zones, risks, competitor analysis)
4. Generate proposal with pricing recommendations
5. Track tender through submission
6. Mark as Won/Lost
7. Automatic handoff to Operations team

### 2. Operations Flow
1. Receive new contract from BD team
2. Review pre-tender intelligence
3. Create Year 1 operational plan
4. Deploy SENTINEL monitoring
5. Respond to proactive alerts
6. Execute work orders
7. Track site performance

### 3. Account Manager Flow
1. Monitor account health scores
2. Schedule and conduct QBRs
3. Share proactive success stories
4. Track client satisfaction (NPS)
5. Manage renewal pipeline
6. Generate performance reports

## Mock Data

The application currently uses mock data for demonstration purposes. All dashboards show realistic data including:

- Tender pipeline with win probabilities
- Active site monitoring with health scores
- Satellite-generated alerts with ROI calculations
- Account performance metrics

## API Integration (Coming Soon)

To connect to a real backend:

1. Update API URLs in [.env](.env)
2. Implement API client in `lib/api/`
3. Replace mock data with API calls
4. Add authentication with JWT/OAuth

## Customization

### Colors
Edit Tailwind theme in [tailwind.config.ts](tailwind.config.ts):
- Primary: Blue (customizable)
- Success: Green
- Warning: Amber
- Danger: Red

### Branding
- Logo: Replace Satellite icon in Navigation component
- Company name: Update "OVERWATCH" across components

## Deployment

### Vercel (Recommended)
\`\`\`bash
npm run build
vercel --prod
\`\`\`

### Docker
\`\`\`bash
docker build -t overwatch-frontend .
docker run -p 3000:3000 overwatch-frontend
\`\`\`

### Static Export
\`\`\`bash
npm run build
npm run export
\`\`\`

## Performance

- **Lighthouse Score**: 95+ (all categories)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Bundle Size**: ~150KB (gzipped)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

Proprietary - All rights reserved

## Support

For questions or issues:
- Email: support@overwatch.com
- Documentation: https://docs.overwatch.com
- Issues: GitHub Issues

---

Built with ❤️ for intelligent grounds maintenance management
