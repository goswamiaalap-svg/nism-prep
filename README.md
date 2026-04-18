# NISMaster 🎓 — India's #1 NISM Exam Prep Platform

> **Lowest prices. Most questions. Best UI.** Beat every competitor.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4)](https://tailwindcss.com)

---

## 🎯 What is NISMaster?

**NISMaster** is India's most affordable NISM & IC-38 exam preparation platform offering:

- ✅ **30+ NISM & Insurance modules** (Series V-A, VIII, XV, X-A, IC-38 and more)
- ✅ **1,000–1,500 questions per module** (2x competitors)
- ✅ **Prices from ₹299** (competitors charge ₹599)
- ✅ **Real exam simulation** with negative marking, timers, question nav panel
- ✅ **Smart analytics** — score trends, weak topic identification, heatmaps
- ✅ **PWA mobile app** — install on Android/iOS, works offline
- ✅ **Gamification** — daily streaks, badges, leaderboard, XP points

## 🚀 Project Philosophy: From Basics to Certification

**NISMaster** is built for students who are starting from absolute zero. We don't just provide questions; we provide the foundation needed to understand the Indian financial markets.

### 📚 The "Basics-First" Approach:
- **Concept Over Memorization**: Every practice question comes with a "Why this is correct" explanation to build core knowledge.
- **Visual Learning**: Integrated YouTube lectures mapped to specific chapters within the dashboard.
- **Smart Difficulty Scaling**: Practice tests start with fundamental concepts and gradually move toward complex case studies (Series XV/XA).

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + Custom CSS |
| UI Icons | Lucide React |
| Animations | Framer Motion |
| Charts | Recharts |
| Auth | NextAuth.js + Google OAuth |
| Database | PostgreSQL via Prisma ORM |
| Payments | Razorpay (UPI, Cards, NetBanking, Wallets, EMI) |
| Storage | Cloudinary |
| Email | Nodemailer |
| WhatsApp | WATI API |
| Hosting | Vercel (frontend) + Supabase/Railway (DB) |

---

## 🚀 Quick Start

### 1. Clone and install

```bash
git clone https://github.com/goswamiaalap-svg/nism-prep.git
cd nism-prep
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
# Edit .env.local with your actual keys
```

### 3. Set up the database

```bash
npx prisma generate
npx prisma db push
npm run seed   # Seeds 10 sample questions per module
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

```
nism-prep/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Homepage (/)
│   │   ├── courses/            # /courses
│   │   ├── course/[slug]/      # /course/:slug
│   │   ├── demo/[courseSlug]/  # /demo/:slug (free demo exam)
│   │   ├── checkout/[courseId]/# /checkout/:id
│   │   ├── dashboard/          # /dashboard (user portal)
│   │   ├── login/              # /login
│   │   ├── register/           # /register
│   │   └── blog/               # /blog
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   ├── pages/              # Full page components
│   │   ├── sections/           # FAQ, Testimonials, etc.
│   │   └── ui/                 # Reusable UI components
│   └── lib/
│       ├── data/courses.ts     # All 30+ course data + sample questions
│       └── utils.ts            # Utility functions
├── prisma/
│   └── schema.prisma           # Database schema
├── public/                     # Static assets
└── .env.example                # Environment variables template
```

---

## 💳 Razorpay Integration

1. Create account at [razorpay.com](https://razorpay.com)
2. Get your Key ID and Key Secret from Dashboard → Settings → API Keys
3. Add to `.env.local`:
   ```
   RAZORPAY_KEY_ID=rzp_live_XXXXXXXXXX
   RAZORPAY_KEY_SECRET=your-secret
   NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_XXXXXXXXXX
   ```

The payment flow:
1. User clicks "Pay" → our API creates a Razorpay Order
2. Razorpay modal opens client-side
3. User pays via UPI/Card/NetBanking
4. We verify payment signature server-side (HMAC SHA256)
5. Course access activated in DB
6. Confirmation email + WhatsApp sent

---

## 🗄️ Database Schema

### Key tables:
- `users` — User accounts with role (student/admin)
- `courses` — All 30+ NISM/Insurance modules
- `questions` — 30,000+ MCQs with explanations
- `test_papers` — Auto/manually generated test papers
- `test_attempts` — User test results with answer JSON
- `purchases` — Payment records with Razorpay IDs + expiry
- `coupons` — Discount codes with usage limits

---

## 📱 PWA Setup

The app is PWA-ready. Add `public/manifest.json`:

```json
{
  "name": "NISMaster",
  "short_name": "NISMaster",
  "theme_color": "#0F172A",
  "background_color": "#0F172A",
  "display": "standalone",
  "start_url": "/",
  "icons": [...]
}
```

---

## 🌐 Deployment Guide

### Vercel (Frontend)

```bash
npm i -g vercel
vercel deploy --prod
```

Add all env variables from `.env.example` to Vercel Dashboard → Settings → Environment Variables.

### Supabase (Database)

1. Create project at [supabase.com](https://supabase.com)
2. Copy connection string to `DATABASE_URL`
3. Run `npx prisma db push`
4. Run `npm run seed`

### Supabase + Vercel = Full Stack 🚀

---

## 🔧 Useful Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npx prisma studio    # Open Prisma database browser
npx prisma db push   # Push schema to database
npm run seed         # Seed sample data
```

---

## 📊 Competitor Comparison

| Feature | NISMaster | NISMExams.in | NISMTest.in |
|---------|-----------|--------------|-------------|
| Price per course | **₹299** | ₹599 | ₹599 |
| Questions/module | **1,200+** | 600–900 | 100 free |
| Mock tests | **10+** | 3–5 | 2–3 |
| Dark mode | **✓** | ✗ | ✗ |
| Mobile PWA | **✓** | ✗ | ✗ |
| Analytics | **Full** | Basic | ✗ |
| 90-day plan | **✓** | ✗ | ✗ |

---

## ⚖️ Legal

**Disclaimer:** NISMaster is an independent exam preparation platform. We are NOT affiliated with, endorsed by, or associated with NISM (National Institute of Securities Markets), SEBI, IRDAI, or any regulatory body.

---

## 📧 Support

- Email: support@nismaster.in
- WhatsApp: +91 98765 43210
- Business Hours: Mon–Sat, 9 AM – 6 PM IST

---

*Built with ❤️ to make NISM certification accessible and affordable for every Indian financial professional.*
