# NEXORA – AI Super Universe

A futuristic, all-in-one public platform: playable browser games, AI tools,
an AI website builder, an AI software builder, a software directory, a
developer zone, a user dashboard and the NEXORA AI assistant — in one place.
Anyone can open it and do their own work. No account is needed to start.

Built with Next.js (App Router) and plain CSS. Only three dependencies:
`next`, `react`, `react-dom`. No external fonts or images, so it loads fast.

## What works right now (no keys needed)

- **Games Hub** – 8 playable games: Cyber Snake, Neon Lane Racer, Memory
  Match, Tic-Tac-Toe vs computer, Reaction Test, Word Scramble, Galaxy Quiz,
  Number Hunter. Category filters and favourites included.
- **AI Tools** – chat assistant, canvas image generator with PNG download,
  video storyboard generator, music melody + lyrics, voice generator, coding
  assistant with templates, presentation outline maker, text reader with
  summary, English–Hindi translator, writing assistant (email / essay /
  caption / letter).
- **AI Website Builder** – prompt + type (landing, business, e-commerce,
  educational, custom) generates a complete standalone HTML page with live
  preview and download.
- **AI Software Builder** – calculator, student management, business bill
  tool and custom task app, all working in preview and downloadable.
- **Software Hub** – directory with search, categories and links to official
  websites.
- **Developer Zone** – HTML/CSS/JavaScript editors with live preview, Python
  and C++ editors with starter code and download, and live public GitHub
  repository search.
- **Dashboard** – local display name (typed by each visitor for themselves),
  favourites, saved projects, recently used, download history, dark/light
  theme. Saved in the browser (localStorage). The site collects no sign-in
  details at all; real login comes later via Supabase Auth (see below).
- **NEXORA AI** – floating assistant with text and voice input and voice
  replies.

## What needs your own accounts / API keys (clearly labelled in the app)

| Feature | What to connect |
| --- | --- |
| Real LLM chat, AI image/video rendering | `AI_API_KEY` from an AI provider |
| Real login/signup + cloud-saved data for all visitors | Supabase (free tier) |
| Running Python / C++ in the browser | A hosted compiler API |
| GitHub login and pushing code | The visitor's own GitHub account |
| Your own domain name (example.com) | Buy a domain, add it in Vercel |

Until those are connected, the app uses built-in versions and labels them.

## Run it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel (step by step)

1. Put this folder in a GitHub repository:
   - Create a new empty repository on github.com (for example `nexora`).
   - Upload all files from this folder to that repository
     (GitHub website: **Add file → Upload files**, or use git commands).
   - Do **not** upload `node_modules` or `.next` — `.gitignore` already
     excludes them.
2. Go to **vercel.com** and click **Sign Up → Continue with GitHub**.
   Log in with your own GitHub account. Never share your password with anyone.
3. In Vercel, click **Add New → Project**.
4. Find your `nexora` repository and click **Import**.
5. Vercel detects Next.js automatically. Do not change build settings.
6. Click **Deploy** and wait about a minute.
7. You get a free public link like `https://nexora-xxxx.vercel.app`.
   Anyone can open it — no login needed to use the platform.
8. Every future push to GitHub redeploys the site automatically.

**Free plan note:** Vercel's Hobby plan is free for personal, non-commercial
projects. If you start earning money from the site, upgrade to a paid plan.

## Add environment variables (optional, for real accounts and AI)

In Vercel: **Project → Settings → Environment Variables**. Add the names from
`.env.example`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (secret — server only, never share it)
- `AI_API_KEY` (secret)

Then redeploy: **Deployments → ⋯ → Redeploy**.

## Supabase setup (real login + database)

1. Create a free project at supabase.com.
2. Open **SQL Editor → New query**, paste everything from
   `supabase/schema.sql`, and click **Run**.
   This creates `profiles`, `favourites`, `projects` and `activity` tables
   with Row Level Security, so each user sees only their own data.
3. Copy your project URL and anon key from
   **Project Settings → API** into the Vercel environment variables above.
4. Manage registered users any time in Supabase under
   **Authentication → Users**. Only the site owner should have this access.

## Custom domain (optional)

Buy a domain from any registrar, then in Vercel go to
**Project → Settings → Domains → Add**, type your domain, and add the DNS
records Vercel shows you at your registrar. HTTPS is set up automatically.

## Project structure

```
app/
  layout.js      Page shell and metadata
  page.js        Navigation, home, dashboard, admin, global search
  data.js        Games, tools and software catalogues
  games.js       The 8 playable games
  tools.js       The 10 AI tools + chat assistant
  builders.js    Website builder + software builder generators
  devzone.js     Code editors + GitHub search
  lib.js         Storage, download, voice and assistant helpers
  globals.css    Futuristic neon theme (dark + light)
supabase/
  schema.sql     Database tables + Row Level Security
.env.example     Environment variable names (no real values)
```

---

## Hindi summary (saral bhasha me)

Ye **NEXORA** website ka pura code hai. Isme games, AI tools, website
builder, software builder, software list, coding zone aur dashboard — sab
kuch hai. Koi bhi is website ko kholkar apna kaam kar sakta hai.

**Vercel par live karne ke steps:**

1. Is folder ki saari files apne GitHub par ek nayi repository me upload karo.
2. **vercel.com** par jao aur **Continue with GitHub** se login karo
   (password kisi ko mat do).
3. **Add New → Project** dabao, apni repository chuno, **Import** karo.
4. **Deploy** dabao. Ek minute me tumhe free link milega, jaise
   `nexora-xxxx.vercel.app`. Ye link sabko bhej sakte ho, koi bhi bina
   login ke website use kar sakta hai.
5. Vercel ka free Hobby plan personal use ke liye hai. Paise kamane lago
   to paid plan lena hoga.
6. Real login aur database ke liye free **Supabase** project banao,
   `supabase/schema.sql` wahan chalao, aur keys Vercel ke
   **Environment Variables** me dalo. Secret keys kabhi GitHub par mat dalo.
7. Apna domain (jaise `nexora.in`) chahiye to wo alag se kharidkar Vercel
   ke **Settings → Domains** me jodo.
