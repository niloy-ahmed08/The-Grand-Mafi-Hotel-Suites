# The Grand Mafi Hotel & Suites

Official web application for **The Grand Mafi Hotel & Suites** — Mirabazar, Sylhet - 3100, Bangladesh.

## Features
- **Editorial Brand Header & Mobile Drawer** with direct contact numbers and instant booking modal trigger
- **Photo Showcase & Video Tour** highlighting suites, reception hospitality, fine dining, corporate boardrooms, and rooftop facilities
- **Rooms & Signature Suites** (`৳1,700` – `৳7,500` per night) with suite comparison table, interactive photo gallery lightbox, and category filters
- **Marriage & Love Events** showcasing royal Bangladeshi wedding banquets, Mehedi & Holud pavilions, honeymoon suites, and couple celebrations
- **Fine Dining & Corporate Meetings** with venue capacity specs and instant inquiry booking
- **Our Facilities & Special Offers** with 24-hour guest services and seasonal packages
- **Interactive Booking & Contact** with real-time tariff calculator (`৳` BDT), Mirabazar live street map, and quick WhatsApp / Messenger / Phone floating menu

## Tech Stack
- React 19 + TypeScript
- Tailwind CSS v4
- Vite
- Lucide Icons

## Project Structure
```text
├── public/                 # Static public assets
├── src/
│   ├── assets/images/      # Hotel photography assets
│   ├── components/         # Modular UI sections, modals & navigation
│   ├── data/               # Centralized hotel content, rates & venues
│   ├── types/              # Strict TypeScript interfaces
│   ├── App.tsx             # Root application & section router
│   ├── index.css           # Global Tailwind CSS styles & animations
│   └── main.tsx            # React entry point
├── index.html              # Document metadata & typography
├── package.json            # Dependencies & npm scripts
└── vite.config.ts          # Vite configuration
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run lint
npm run build
```
