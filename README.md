# LOTUS Astro-Vastu — Premium 3D Consulting Platform

A full-stack **Node.js + Express + React + Three.js + Tailwind CSS** website and Admin Dashboard built for **LOTUS Astro-Vastu**, founded by **Dr. Praachi J Dixit** (*PhD Astro-Vastu, Numerologist, Healer*) in Dombivli East.

## Quick Start (Local Development & Production)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and update secrets before deploying:
   ```bash
   cp .env.example .env
   ```
3. Build the React + Three.js frontend:
   ```bash
   npm run build
   ```
4. Start the Node.js server (serves API, SEO `sitemap.xml`/`robots.txt`, uploads, and built frontend):
   ```bash
   npm start
   ```
5. Open:
   - Website: `http://localhost:3000`
   - Admin Dashboard: `http://localhost:3000/admin`

## Default Admin Login (Change Immediately!)

When the database seeds for the first time, it creates the admin account from `.env`:
- Email: `ADMIN_DEFAULT_EMAIL` (default: `lotusastrovastu6@gmail.com`)
- Password: `ADMIN_DEFAULT_PASSWORD` (default: `LotusAdmin@2026`)

Sign in at `/admin` and update your password under **Security**.

## Key Features Included

- **Interactive 3D WebGL Hero (`Three.js`)**: Deep emerald & champagne-gold rotating Zodiac/Vastu Mandala wheel, metallic astrolabe torus rings, floating 3D golden lotus, and mouse-reactive constellation network.
- **3D Tilt Cards**: Interactive perspective hover tilt and champagne-gold spotlight sheen across Services, Special Programs, and Consulting Pillars.
- **All 5 Service Categories (20 Services)**: Numerology, Astrology, Vastu, Healing, and Special Programs — each with dedicated detail modal (`/services/:slug`) and pre-filled WhatsApp / booking triggers.
- **Authentic Media Slots**: Upload **Dr. Praachi J Dixit's official portrait** and the **original One World Vastu – Vastu Grand Master Certificate scan (25 March 2022)** directly from `/admin` under **Website Images** and **Certificates**.
- **Testimonials Policy**: Starts empty with no fabricated reviews. Publish authentic client reflections anytime under `/admin` → **Testimonials**.
- **WhatsApp Integration**: Floating dual-number WhatsApp launcher (`+91 7039295592` primary, `+91 9175935712` alternate) with context-aware pre-filled messages.
- **AI Chatbot (`LOTUS Virtual Assistant`)**: Supports optional `GEMINI_API_KEY` or `OPENAI_API_KEY` with strict guardrails (no invented prices, no guaranteed predictions, no impersonating Dr. Praachi), plus built-in database-backed assistant engine, quick-reply buttons, enquiry/callback capture form, and WhatsApp handoff.
- **Database Layer (`PostgreSQL` + Local `SQLite` Fallback)**:
  - Set `DATABASE_URL` in `.env` to connect to PostgreSQL (`db/schema.sql` is applied automatically on startup).
  - Without `DATABASE_URL`, Node.js uses a persistent built-in `node:sqlite` database at `data/lotus.sqlite` so everything runs immediately out of the box.
- **Exports & SEO**: Real Excel (`.xlsx`) and CSV (`.csv`) lead exports in Admin Dashboard, dynamic `sitemap.xml`, `robots.txt`, Open Graph metadata, and Schema.org JSON-LD markup.
