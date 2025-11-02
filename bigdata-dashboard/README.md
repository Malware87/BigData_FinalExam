# BigData Analytics Dashboard

A modern, responsive web dashboard for visualizing sports analytics data from FIFA and Premier League datasets, built with Next.js, TypeScript, and Tailwind CSS.

## 🎯 Features

- **Dashboard Overview**: Real-time statistics and key metrics
- **FIFA Analysis**: Comprehensive player statistics and insights
- **Premier League**: Match data and team rankings
- **Countries**: Demographic and economic data by nation
- **Responsive Design**: Works seamlessly on all devices
- **Modern UI**: Dark theme with gradient accents

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd bigdata-dashboard
```

2. Install dependencies (already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
bigdata-dashboard/
├── app/
│   ├── layout.tsx          # Root layout with sidebar
│   ├── page.tsx            # Dashboard home page
│   ├── fifa/
│   │   └── page.tsx        # FIFA analysis page
│   ├── premier-league/
│   │   └── page.tsx        # Premier League page
│   └── countries/
│       └── page.tsx        # Countries demographics page
├── components/
│   ├── Sidebar.tsx         # Navigation sidebar
│   ├── Header.tsx          # Page header component
│   ├── StatCard.tsx        # Statistics card component
│   └── DataTable.tsx       # Data table component
└── public/                 # Static assets
```

## 🎨 Design Features

- **Color Scheme**: Dark theme with cyan-purple gradients
- **Typography**: Inter font family for clean readability
- **Components**: Reusable cards, tables, and stat widgets
- **Animations**: Smooth transitions and hover effects
- **Layout**: Fixed sidebar with scrollable content area

## 📊 Data Sources

The dashboard visualizes data from:
- FIFA 2020 Player Database (18,278 players)
- Premier League Match Statistics (2015-2020)
- Country Demographics (164 countries)

## 🛠️ Technologies

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Google Fonts (Inter)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Pages

1. **Dashboard** (`/`) - Overview with key metrics
2. **FIFA Analysis** (`/fifa`) - Player statistics and rankings
3. **Premier League** (`/premier-league`) - Match data and standings
4. **Countries** (`/countries`) - Population and GDP data

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎓 Based on PySpark Analysis

This dashboard presents data analyzed using PySpark from the following Python scripts:
- `De1_Cau3.py` - FIFA player analysis
- `De1_Cau4.py` - Premier League rankings
- Data files in `Data/` and `FinalData/` directories

## 📄 License

This project is for educational purposes.

## 👨‍💻 Author

Created as part of BigData Analytics course project.
