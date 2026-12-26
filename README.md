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
  details at all; real login comes later via Supabase Auth.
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

