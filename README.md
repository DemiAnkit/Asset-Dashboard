# Precious Metals Asset Dashboard

A modern, real-time dashboard for tracking precious metal investments (Gold, Silver, Platinum). Built with Next.js 14, React, and TypeScript.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

### Core Features
- **Real-time Price Tracking** - Live precious metal prices (Gold, Silver, Platinum)
- **Asset Management** - Full CRUD operations for your metal holdings
- **Portfolio Overview** - Total value, gains/losses, and statistics
- **Weight Summary** - Breakdown by metal type with market values
- **Import/Export** - JSON and CSV export functionality
- **Multi-section Navigation** - Dashboard, Real-time Prices, Assets, Profile, Account, Admin
- **Responsive Design** - Works on desktop and mobile devices
- **Dark Theme** - Modern futuristic UI

## Tech Stack

- **Framework**: Next.js 14.1.0 (App Router)
- **UI Library**: React 18.2.0
- **Language**: TypeScript 5.4.2
- **Styling**: Custom CSS

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/asset-dashboard.git
cd asset-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Real-time Prices

### Default (Simulated Prices)
The app works out of the box with realistic simulated prices based on current market rates:
- Gold: ~$5,143/oz
- Silver: ~$88/oz
- Platinum: ~$2,154/oz

Prices update every 30 seconds with realistic fluctuations.

### Live Market Data
To get real prices, get a free API key:

1. **MetalpriceAPI** (1,000 free requests/month)
   - Go to [metalpriceapi.com](https://metalpriceapi.com)
   - Sign up for free
   - Copy your API key

2. Create `.env.local`:
```bash
METAL_PRICE_API_KEY=your_api_key_here
```

3. Restart the server

## Project Structure

```
asset-dashboard/
├── app/                    # Next.js App Router
│   ├── api/metals/         # Metal prices API
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main page
├── components/
│   ├── assets/             # Asset components
│   ├── pages/              # Page components
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   └── Toast.tsx
├── hooks/
│   └── useAssets.ts        # Asset state management
├── utils/
│   ├── calculations.ts
│   └── metalPrices.ts
├── types/
│   └── index.ts
├── constants/
│   └── mockData.ts
├── .env.example
└── README.md
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |

## Usage Guide

### Dashboard
- Portfolio value with gain/loss display
- Total items and weight stats
- Live metal prices
- Holdings breakdown with visual bars
- Recent assets table

### Assets
- Add asset categories (Gold Bars, Silver Coins, etc.)
- Add individual items with weight, purchase price, date
- Import/Export data (JSON/CSV)

### Profile & Account
- Update personal information
- Configure notifications
- Security settings

### Admin
- User management (admin only)
- System statistics
- Activity logs

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details.

## Support

If you find this useful, please give it a ⭐️!

---

Made with ❤️
