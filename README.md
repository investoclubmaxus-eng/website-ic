# InvestoClub — React.js (Vite) Luxury Real Estate & AI Platform

This is the complete **React.js + Vite** conversion of the InvestoClub luxury real estate advisory website and InvestoAI platform.

---

## 🚀 Getting Started

From inside this folder (`investoclub-react`):

```bash
# Start the local development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## 📁 Architecture & File Structure

All CSS and JSX files are cleanly separated and modular:

```
investoclub-react/
├── index.html                       # HTML5 entry with luxury Google Fonts
├── vite.config.js                   # Vite configuration (port 3000)
├── package.json                     # Dependencies: React 18, React Router 6, Lucide React
│
├── public/
│   └── assets/                      # All imagery, city photos, developer logos, and project galleries
│
└── src/
    ├── main.jsx                     # Application bootstrap & BrowserRouter
    ├── App.jsx                      # App Shell & Global Routing
    ├── App.css                      # App layout styling
    │
    ├── styles/
    │   ├── variables.css            # Luxury theme variables, fonts, colors, breakpoints
    │   └── global.css               # Global reset, typography, and utility classes
    │
    ├── data/
    │   └── projectsData.js          # All 64 projects, developers, corridor rates, and locations
    │
    ├── services/
    │   └── aiEngine.js              # In-browser InvestoAI NLP query engine & EMI calculator
    │
    ├── context/
    │   └── FavoritesContext.jsx     # Wishlist & Comparison state with localStorage persistence
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx           # Responsive navigation bar with mobile drawer
    │   │   ├── Navbar.css
    │   │   ├── Footer.jsx           # Luxury footer with skyline mask & RERA compliance
    │   │   └── Footer.css
    │   │
    │   ├── home/
    │   │   ├── HeroBanner.jsx       # Cross-fading background, interactive finder & live KPIs
    │   │   ├── HeroBanner.css
    │   │   ├── CitiesSection.jsx    # Gurgaon, Noida, Mumbai, Delhi, Bangalore, Goa cards
    │   │   ├── CitiesSection.css
    │   │   ├── FeaturedProjects.jsx # Filter tabs (New Launches, RTM, Branded, ₹10 Cr+)
    │   │   ├── FeaturedProjects.css
    │   │   ├── MarketIntel.jsx      # Indicative corridor price benchmarks & YoY appreciation
    │   │   ├── MarketIntel.css
    │   │   ├── AdvisorySection.jsx  # NRI Desk, 4-point due diligence, zero buyer fee
    │   │   ├── AdvisorySection.css
    │   │   ├── InvestmentCalc.jsx   # Live interactive sliders for Price, Down Payment, Tenure, Rate
    │   │   ├── InvestmentCalc.css
    │   │   ├── DevelopersSection.jsx# Premier developers (DLF, M3M, Sobha, Godrej, Oberoi, etc.)
    │   │   ├── DevelopersSection.css
    │   │   ├── NewsletterSection.jsx# Quarterly luxury market memorandum subscription
    │   │   └── NewsletterSection.css
    │   │
    │   ├── projects/
    │   │   ├── ProjectCard.jsx      # Reusable card with image hover, score, wishlist & compare
    │   │   ├── ProjectCard.css
    │   │   ├── FilterBar.jsx        # Search, Developer, Location, Budget, Sort & More filters
    │   │   ├── FilterBar.css
    │   │   ├── CompareDrawer.jsx    # Floating comparison bar & side-by-side comparison modal
    │   │   └── CompareDrawer.css
    │   │
    │   └── ai/
    │       ├── InvestoAIWidget.jsx  # Global floating AI assistant widget with chat & EMI
    │       └── InvestoAIWidget.css
    │
    └── pages/
        ├── HomePage.jsx             # Complete homepage showcase
        ├── HomePage.css
        ├── ProjectsPage.jsx         # Full directory of 60+ projects with multi-filter & pagination
        ├── ProjectsPage.css
        ├── ProjectDetailPage.jsx   # Dynamic project page for all 64 projects (/projects/:slug)
        ├── ProjectDetailPage.css
        ├── AIPage.jsx               # Dedicated standalone InvestoAI portal (/ai)
        ├── AIPage.css
        ├── NotFoundPage.jsx         # Custom 404 luxury error page
        └── NotFoundPage.css
```

---

## 🌟 Key Features Implemented

1. **Vite + React 18 + React Router v6 SPA:**
   - Instant page transitions with zero full-page reloads.
   - Dynamic route `/projects/:slug` handles all 64 luxury projects from a single modular component.
2. **Clean Separation of Concerns:**
   - Every single component has its own dedicated `.jsx` and `.css` file.
   - Clean, readable, and maintainable structure.
3. **Responsive Across All Screens:**
   - Desktop (1200px+), Laptop (992px–1199px), Tablet (768px–991px), and Mobile (<768px).
   - Features responsive mobile drawer menus, horizontal swipe carousels, and stacked grids.
4. **Complete "InvestoAI" Engine (Client-Side NLP):**
   - No external API key required.
   - Cleans queries, handles typos/Hinglish, extracts budgets, cities, configurations, and calculates EMIs in real time.
   - Stepped reasoning progress bar, suggestion chips, and WhatsApp advisor hand-off.
5. **Interactive Tools:**
   - Live EMI & cashflow calculator with interactive sliders and visual principal/interest breakdown.
   - Project comparison tray & modal (compare up to 4 properties side-by-side).
   - LocalStorage saved wishlist / favorites.
