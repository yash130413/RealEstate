# RealEstate SaaS - Premium B2B Marketplace

A production-grade, multi-role real estate marketplace platform built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

### Multi-Role System
- **Builder Dashboard**: Property inventory management, lead tracking, analytics
- **Broker Dashboard**: Property discovery, advanced filtering, saved properties
- **Investor Dashboard**: ROI analytics, market insights, portfolio tracking

### Design System
- Premium UI components (Button, Input, Card, Modal, Select)
- Dark/light mode support
- Responsive design
- Smooth animations and transitions
- 8px spacing system

### Technical Stack
- **React 18** with TypeScript
- **Vite** for blazing fast development
- **Tailwind CSS** for styling
- **Zustand** for state management
- **React Router DOM** for routing
- **Recharts** for analytics visualization
- **Lucide React** for icons

## 📦 Installation

```bash
npm install
```

## 🏃 Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🔐 Demo Credentials

Use any email/password combination and select your role:
- Builder
- Broker
- Investor

## 📁 Project Structure

```
src/
├── app/              # App-level components (ProtectedRoute)
├── components/       # Reusable UI components
│   └── ui/          # Design system components
├── features/        # Feature-based modules
│   ├── builder/     # Builder dashboard
│   ├── broker/      # Broker dashboard
│   └── investor/    # Investor dashboard
├── layouts/         # Layout components
├── pages/           # Page components
├── store/           # Zustand stores
├── types/           # TypeScript types
└── utils/           # Utilities and mock data
```

## 🎨 Design Philosophy

- **Minimalist**: Clean, uncluttered interfaces
- **Professional**: Enterprise-grade aesthetics
- **Consistent**: Unified design system
- **Responsive**: Mobile-first approach
- **Accessible**: WCAG compliant

## 🛠️ Build

```bash
npm run build
```

## 📝 License

MIT
