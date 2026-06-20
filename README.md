# 🌸 Smart Saheli — Smartphone Usage & Online Safety for Women SHGs

A production-ready, responsive, accessible web application that helps women Self-Help Group (SHG) members learn smartphone usage, digital literacy, cyber safety, online banking safety, government services, social media awareness, and digital empowerment.

## ✨ Features

- **Landing page** with animated hero, statistics counters, and feature highlights
- **8 Learning Modules** (Smartphone Basics → Women's Digital Rights) with progress tracking, filtering by difficulty
- **Interactive Quizzes** with instant feedback, explanations, and scoring across 5 cyber-safety topics
- **Cyber Safety Awareness page** with expandable scam cards (OTP, loan, lottery, KYC, QR fraud, job scams) and an emergency helpline banner
- **Community feed** (post, like, filter by tag — Facebook-style)
- **Resource Library** with search, category/type filters, and bookmarking
- **Learner Dashboard** with Recharts analytics (weekly hours, module completion pie, quiz radar chart, certificates)
- **Admin Dashboard** with platform-wide analytics (user growth, completion rates, regional participation)
- **Certificate generator** (print/PDF-ready) for completed modules
- **Multilingual support** — English, Hindi, Marathi, Bengali, Tamil (via i18next)
- **Dark/Light mode** toggle, large-text accessibility toggle
- **Authentication flows** — Email/password, Phone OTP (demo), Google sign-in (demo) with Zod validation
- **PWA-ready** — installable, works offline-capable shell
- **Fully responsive**, mobile-first, built with Tailwind CSS + Framer Motion animations

## 🛠️ Tech Stack

- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS
- Framer Motion (animations)
- React Router v6
- Recharts (analytics charts)
- React Hook Form + Zod (form validation)
- Lucide React (icons)
- react-i18next (multilingual support)
- react-hot-toast (notifications)
- vite-plugin-pwa (PWA support)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm installed on your machine

### Installation

```bash
# 1. Extract/navigate into the project folder
cd smart-saheli

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173**

### Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The production-ready static files will be in the `dist/` folder, ready to deploy to Netlify, Vercel, GitHub Pages, or any static host.

## 📁 Project Structure

```
smart-saheli/
├── public/                  # Static assets, PWA icons
├── src/
│   ├── components/
│   │   ├── layout/           # Navbar, Footer, MainLayout
│   │   └── ui/                # ErrorBoundary, Loaders
│   ├── context/               # AppContext (theme, auth, bookmarks)
│   ├── data/                  # Dummy data (modules, quizzes, scams, resources, etc.)
│   ├── pages/                  # All route pages
│   ├── i18n.ts                 # Multilingual translations
│   ├── App.tsx                  # Routes
│   ├── main.tsx                  # Entry point
│   └── index.css                  # Global styles + Tailwind
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

## 🎨 Design System

- **Primary**: `#7C3AED` (Purple)
- **Secondary**: `#EC4899` (Pink)
- **Accent**: `#06B6D4` (Cyan)
- Glassmorphism cards, gradient backgrounds, soft shadows, smooth Framer Motion transitions

## 🔌 Backend Integration

This frontend uses dummy/mock data located in `src/data/index.ts` and a simple in-memory context in `src/context/AppContext.tsx`. To connect a real backend:

1. Create a `src/services/api.ts` with your API client (axios/fetch)
2. Replace dummy data imports with API calls (consider React Query/SWR for caching)
3. Wire up real authentication (JWT/session) in `AppContext.tsx`
4. Add environment variables for API base URL in a `.env` file (see `.env.example`)

## ♿ Accessibility

- Semantic HTML and ARIA-friendly interactive elements
- Keyboard-navigable buttons, links, and forms
- Dark mode and large-text toggle in the navbar
- High color contrast across light/dark themes

## 📞 Emergency Helplines (India)

- Cyber Crime: **1930** / cybercrime.gov.in
- Women Helpline: **1091**
- Police: **100**
- NCW Helpline: **7827170170**

---

Made with ❤️ for the women of India.
