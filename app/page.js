"use client";
import { useEffect, useMemo, useState } from "react";
import { SECTIONS, GAMES, GAME_CATEGORIES, TOOLS, SOFTWARE, SOFTWARE_CATEGORIES } from "./data";
import { GAME_COMPONENTS } from "./games";
import { TOOL_COMPONENTS, ChatBox } from "./tools";
import { WebsiteBuilder, SoftwareBuilder } from "./builders";
import DevZone from "./devzone";
import { load, save, downloadFile } from "./lib";

export default function Home() {
  const [section, setSection] = useState("home");
  const [theme, setTheme] = useState("dark");
  const [query, setQuery] = useState("");
  const [favourites, setFavourites] = useState([]);
  const [projects, setProjects] = useState([]);
  const [recent, setRecent] = useState([]);
  const [downloads, setDownloads] = useState([]);
  const [profile, setProfile] = useState({ name: "" });
  const [gameCat, setGameCat] = useState("All");
  const [playing, setPlaying] = useState(null);
  const [toolId, setToolId] = useState(null);
  const [softCat, setSoftCat] = useState("All");
  const [softQuery, setSoftQuery] = useState("");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setTheme(load("theme", "dark"));
    setFavourites(load("favourites", []));
    setProjects(load("projects", []));
    setRecent(load("recent", []));
    setDownloads(load("downloads", []));
    setProfile(load("profile", { name: "" }));
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; save("theme", theme); }, [theme]);
  useEffect(() => { save("favourites", favourites); }, [favourites]);
  useEffect(() => { save("projects", projects); }, [projects]);
  useEffect(() => { save("recent", recent); }, [recent]);
  useEffect(() => { save("downloads", downloads); }, [downloads]);

  function notify(text) {
    setToast(text);
    setTimeout(() => setToast(""), 3200);
  }
  function go(id, label) {
    setSection(id);
    setQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (label) recordRecent(label, id);
  }
  function recordRecent(label, sec) {
    setRecent((r) => [{ label, section: sec, at: Date.now() },
      ...r.filter((x) => x.label !== label)].slice(0, 10));
  }
  function recordDownload(name) {
    setDownloads((d) => [{ name, at: Date.now() }, ...d].slice(0, 30));
    notify("Downloaded: " + name);
  }
  function saveProject(title, content) {
    setProjects((p) => [{ id: Date.now(), title, content, at: Date.now() }, ...p].slice(0, 50));
    notify("Saved to your Dashboard: " + title);
  }
  const favKey = (kind, id) => kind + ":" + id;
  const isFav = (kind, id) => favourites.some((f) => f.key === favKey(kind, id));
  function toggleFav(kind, id, name, sec) {
    if (isFav(kind, id)) {
      setFavourites(favourites.filter((f) => f.key !== favKey(kind, id)));
      notify("Removed from favourites");
    } else {
      setFavourites([{ key: favKey(kind, id), kind, id, name, section: sec }, ...favourites]);
      notify("Added to favourites ❤️");
    }
  }
  const ctx = { saveProject, recordDownload, go };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out = [];
    SECTIONS.forEach((s) => { if (s.label.toLowerCase().includes(q)) out.push({ label: s.label, type: "Section", section: s.id }); });
    GAMES.forEach((g) => { if ((g.name + " " + g.tags.join(" ")).toLowerCase().includes(q)) out.push({ label: g.icon + " " + g.name, type: "Game", section: "games", game: g.id }); });
    TOOLS.forEach((t) => { if (t.name.toLowerCase().includes(q)) out.push({ label: t.icon + " " + t.name, type: "AI Tool", section: "tools", tool: t.id }); });
    SOFTWARE.forEach((s) => { if ((s.name + " " + s.cat).toLowerCase().includes(q)) out.push({ label: s.icon + " " + s.name, type: "Software", section: "software" }); });
    return out.slice(0, 10);
  }, [query]);

  function openResult(r) {
    if (r.game) setPlaying(r.game);
    if (r.tool) setToolId(r.tool);
    go(r.section, r.label);
  }

  const PlayingGame = playing ? GAME_COMPONENTS[playing] : null;
  const ActiveTool = toolId ? TOOL_COMPONENTS[toolId] : null;
  const activeToolMeta = TOOLS.find((t) => t.id === toolId);

  return (
    <div className="shell">
      {/* Sidebar (desktop / tablet) */}
      <aside className="sidebar">
        <div className="logo">NEXORA</div>
        <div className="logo-sub">AI SUPER UNIVERSE</div>
        {SECTIONS.map((s) => (
          <button key={s.id} className={"nav-btn" + (section === s.id ? " active" : "")}
            onClick={() => go(s.id)}>
            <span>{s.icon}</span> {s.label}
          </button>
        ))}
        <div style={{ height: 16 }} />
        <button className="nav-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          <span>{theme === "dark" ? "☀️" : "🌙"}</span> {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
        <p className="muted small" style={{ padding: "0 6px", lineHeight: 1.6 }}>
          One public platform for everyone. Open it, play, learn, build — and do your own work.
        </p>
      </aside>

      <main className="main">
        {/* Top bar with global search */}
        <div className="topbar">
          <div className="search-wrap">
            <input value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="🔍 Search games, AI tools, software…" aria-label="Global search" />
            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map((r, i) => (
                  <button key={i} onClick={() => openResult(r)}>
                    <span>{r.label}</span><span className="pill">{r.type}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="btn ghost" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
          <button className="btn" onClick={() => go("dashboard")}>
            {profile.name ? "👤 " + profile.name : "👤 Dashboard"}
          </button>
        </div>

        {toast && <div className="notice ok fade">{toast}</div>}

        {/* ---------------- HOME ---------------- */}
        {section === "home" && (
          <div className="fade">
            <div className="hero">
              <span className="pill">🌌 Futuristic OS · AI Marketplace · Gaming Platform</span>
              <h1>Welcome to <span className="grad">NEXORA</span></h1>
              <p>
                Games, AI tools, a website builder, a software builder, a software directory
                and a developer zone — everything in one place. Anyone can open NEXORA
                and start their own work in seconds.
              </p>
              <div className="row">
                <button className="btn" onClick={() => go("games", "Games Hub")}>🎮 Play games</button>
                <button className="btn ghost" onClick={() => go("webbuilder", "Website Builder")}>🌐 Build a website</button>
                <button className="btn ghost" onClick={() => setAssistantOpen(true)}>🤖 Ask NEXORA AI</button>
              </div>
            </div>

            <div className="grid">
              {[
                [GAMES.length, "Playable games"],
                [TOOLS.length, "AI tools"],
                [SOFTWARE.length, "Software listings"],
                [projects.length, "Your saved projects"],
              ].map(([n, label]) => (
                <div key={label} className="card" style={{ textAlign: "center" }}>
                  <div className="stat">{n}</div>
                  <p style={{ margin: 0 }}>{label}</p>
                </div>
              ))}
            </div>

            <h2 className="section-title">Explore the Universe</h2>
            <div className="grid">
              {SECTIONS.filter((s) => s.id !== "home").map((s) => (
                <div key={s.id} className="card">
                  <div className="icon">{s.icon}</div>
                  <h3>{s.label}</h3>
                  <p>{{
                    games: "Action, racing, puzzle, strategy and more — all playable in your browser.",
                    tools: "Chat, image, music, voice, writing, presentation and more AI tools.",
                    webbuilder: "Describe a website and get a complete page with live preview and download.",
                    softbuilder: "Describe an app and get working software you can preview and download.",
                    software: "Trusted Windows, Android, developer and creative tools with official links.",
                    dev: "HTML, CSS, JavaScript, Python and C++ editors plus GitHub search.",
                    dashboard: "Your profile, favourites, saved projects and download history.",
                    admin: "Platform statistics and setup checklist for the site owner.",
                  }[s.id]}</p>
                  <button className="btn small" onClick={() => go(s.id, s.label)}>Open →</button>
                </div>
              ))}
            </div>

            {recent.length > 0 && (
              <div>
                <h2 className="section-title">Recently Used</h2>
                <div className="chips">
                  {recent.map((r, i) => (
                    <button key={i} className="chip" onClick={() => go(r.section)}>{r.label}</button>
                  ))}
                </div>
              </div>
            )}

            <h2 className="section-title">Featured Games</h2>
            <div className="grid">
              {GAMES.slice(0, 4).map((g) => (
                <div key={g.id} className="card">
                  <div className="icon">{g.icon}</div>
                  <h3>{g.name}</h3><p>{g.desc}</p>
                  <button className="btn small" onClick={() => { setPlaying(g.id); go("games", g.name); }}>▶ Play now</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---------------- GAMES ---------------- */}
        {section === "games" && (
          <div className="fade">
            <h2 className="section-title">🎮 Games Hub</h2>
            <p className="section-sub">Every game here is playable right in your browser — no download, no login. Pick a category or press Play.</p>
            <div className="chips">
              {GAME_CATEGORIES.map((c) => (
                <button key={c} className={"chip" + (gameCat === c ? " active" : "")} onClick={() => setGameCat(c)}>{c}</button>
              ))}
            </div>
            {PlayingGame && (
              <div className="panel">
                <div className="row between">
                  <h3 style={{ margin: 0 }}>{GAMES.find((g) => g.id === playing)?.icon} {GAMES.find((g) => g.id === playing)?.name}</h3>
                  <button className="btn small ghost" onClick={() => setPlaying(null)}>✕ Close game</button>
                </div>
                <div style={{ height: 10 }} />
                <PlayingGame />
              </div>
            )}
            <div className="grid">
              {GAMES.filter((g) => gameCat === "All" || g.tags.includes(gameCat)).map((g) => (
                <div key={g.id} className="card">
                  <div className="row between">
                    <div className="icon">{g.icon}</div>
                    <button className={"fav-btn" + (isFav("game", g.id) ? " on" : "")}
                      onClick={() => toggleFav("game", g.id, g.name, "games")}>
                      {isFav("game", g.id) ? "❤️ Saved" : "🤍 Favourite"}
                    </button>
                  </div>
                  <h3>{g.name}</h3>
                  <p>{g.desc}</p>
                  <div>{g.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                  <button className="btn small" onClick={() => { setPlaying(g.id); recordRecent(g.name, "games"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                    ▶ Play
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---------------- AI TOOLS ---------------- */}
        {section === "tools" && (
          <div className="fade">
            <h2 className="section-title">🤖 AI Tools Hub</h2>
            <p className="section-sub">
              Tools marked <span className="tag live">WORKS NOW</span> run fully in your browser.
              Tools marked <span className="tag api">API KEY</span> include a working built-in version,
              and unlock their full power when the site owner adds an API key.
            </p>
            {ActiveTool && (
              <div className="panel">
                <div className="row between">
                  <h3 style={{ margin: 0 }}>{activeToolMeta.icon} {activeToolMeta.name}</h3>
                  <button className="btn small ghost" onClick={() => setToolId(null)}>✕ Close tool</button>
                </div>
                {activeToolMeta.api && <div className="notice"><b>Label:</b> {activeToolMeta.api}</div>}
                <div style={{ height: 8 }} />
                <ActiveTool {...ctx} />
              </div>
            )}
            <div className="grid">
              {TOOLS.map((t) => (
                <div key={t.id} className="card">
                  <div className="row between">
                    <div className="icon">{t.icon}</div>
                    <button className={"fav-btn" + (isFav("tool", t.id) ? " on" : "")}
                      onClick={() => toggleFav("tool", t.id, t.name, "tools")}>
                      {isFav("tool", t.id) ? "❤️ Saved" : "🤍 Favourite"}
                    </button>
                  </div>
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                  <div>
                    {t.api
                      ? <span className="tag api">API KEY FOR FULL POWER</span>
                      : <span className="tag live">WORKS NOW</span>}
                  </div>
                  <button className="btn small" onClick={() => { setToolId(t.id); recordRecent(t.name, "tools"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                    Open tool →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---------------- BUILDERS ---------------- */}
        {section === "webbuilder" && (
          <div className="fade">
            <h2 className="section-title">🌐 AI Website Builder</h2>
            <p className="section-sub">Write one line about your website, choose a type, and NEXORA generates a complete page with live preview. Download it and publish it anywhere.</p>
            <WebsiteBuilder {...ctx} />
          </div>
        )}
        {section === "softbuilder" && (
          <div className="fade">
            <h2 className="section-title">🛠️ AI Software Builder</h2>
            <p className="section-sub">Describe software in simple language. NEXORA generates a working app with live preview and downloadable code.</p>
            <SoftwareBuilder {...ctx} />
          </div>
        )}

        {/* ---------------- SOFTWARE HUB ---------------- */}
        {section === "software" && (
          <div className="fade">
            <h2 className="section-title">💾 Software Hub</h2>
            <p className="section-sub">Discover trusted software. Every button opens the official website, so you always download from the real source.</p>
            <input value={softQuery} onChange={(e) => setSoftQuery(e.target.value)}
              placeholder="Search software…" style={{ maxWidth: 460 }} />
            <div className="chips">
              {SOFTWARE_CATEGORIES.map((c) => (
                <button key={c} className={"chip" + (softCat === c ? " active" : "")} onClick={() => setSoftCat(c)}>{c}</button>
              ))}
            </div>
            <div className="grid">
              {SOFTWARE
                .filter((s) => softCat === "All" || s.cat === softCat)
                .filter((s) => (s.name + " " + s.desc).toLowerCase().includes(softQuery.toLowerCase()))
                .map((s) => (
                  <div key={s.name} className="card">
                    <div className="row between">
                      <div className="icon">{s.icon}</div>
                      <button className={"fav-btn" + (isFav("software", s.name) ? " on" : "")}
                        onClick={() => toggleFav("software", s.name, s.name, "software")}>
                        {isFav("software", s.name) ? "❤️ Saved" : "🤍 Favourite"}
                      </button>
                    </div>
                    <h3>{s.name}</h3>
                    <p>{s.desc}</p>
                    <div><span className="tag">{s.cat}</span><span className="tag live">OFFICIAL SITE</span></div>
                    <a className="btn small" href={s.url} target="_blank" rel="noreferrer"
                      style={{ display: "inline-block", textDecoration: "none" }}
                      onClick={() => recordRecent(s.name, "software")}>
                      Open official website ↗
                    </a>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ---------------- DEVELOPER ZONE ---------------- */}
        {section === "dev" && (
          <div className="fade">
            <h2 className="section-title">💻 Developer Zone</h2>
            <p className="section-sub">Write code, see live previews, download your files, and search public GitHub repositories.</p>
            <DevZone recordDownload={recordDownload} />
          </div>
        )}

        {/* ---------------- DASHBOARD ---------------- */}
        {section === "dashboard" && (
          <div className="fade">
            <h2 className="section-title">👤 Your Dashboard</h2>
            <p className="section-sub">
              Your personal workspace. Everything here is saved privately on this device.
            </p>
            <div className="two">
              <div className="panel" style={{ margin: 0 }}>
                <h3 style={{ marginTop: 0 }}>Your Profile</h3>
                <p className="muted">
                  NEXORA does not ask for any sign-in details. Just type a display
                  name for yourself — it is saved only in this browser.
                </p>
                <div className="notice">
                  <b>Coming later:</b> real login / sign up for all visitors and
                  owner-only admin access will be added through Supabase Auth,
                  connected with the site owner&apos;s own Supabase project.
                  Until then, everything works without an account.
                </div>
                <label>Display name (only for you, on this device)</label>
                <input value={profile.name} onChange={(e) => setProfile({ name: e.target.value })} placeholder="Type your name" />
                <div style={{ height: 12 }} />
                <button className="btn ghost" onClick={() => { save("profile", profile); notify("Profile saved"); }}>Save profile</button>
              </div>

              <div className="panel" style={{ margin: 0 }}>
                <h3 style={{ marginTop: 0 }}>Settings</h3>
                <div className="list-item">
                  <span>Theme</span>
                  <button className="btn small ghost" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                    {theme === "dark" ? "☀️ Switch to light" : "🌙 Switch to dark"}
                  </button>
                </div>
                <div className="list-item"><span>Favourites</span><b>{favourites.length}</b></div>
                <div className="list-item"><span>Saved projects</span><b>{projects.length}</b></div>
                <div className="list-item"><span>Downloads</span><b>{downloads.length}</b></div>
                <div style={{ height: 12 }} />
                <button className="btn danger small" onClick={() => {
                  ["favourites", "projects", "recent", "downloads", "profile"]
                    .forEach((k) => save(k, k === "profile" ? { name: "" } : []));
                  setFavourites([]); setProjects([]); setRecent([]); setDownloads([]);
                  setProfile({ name: "" });
                  notify("Your local NEXORA data was cleared");
                }}>Clear my local data</button>
              </div>
            </div>

            <div className="panel">
              <h3 style={{ marginTop: 0 }}>❤️ Favourite Games & Tools</h3>
              {favourites.length === 0 && <p className="muted">Nothing yet. Tap 🤍 Favourite on any game, tool or software.</p>}
              {favourites.map((f) => (
                <div key={f.key} className="list-item">
                  <span>{f.name} <span className="pill">{f.kind}</span></span>
                  <span className="row">
                    <button className="btn small ghost" onClick={() => {
                      if (f.kind === "game") setPlaying(f.id);
                      if (f.kind === "tool") setToolId(f.id);
                      go(f.section, f.name);
                    }}>Open</button>
                    <button className="btn small ghost" onClick={() => toggleFav(f.kind, f.id, f.name, f.section)}>Remove</button>
                  </span>
                </div>
              ))}
            </div>

            <div className="panel">
              <h3 style={{ marginTop: 0 }}>📁 Saved AI Projects</h3>
              {projects.length === 0 && <p className="muted">No saved projects yet. Build a website or app and press Save project.</p>}
              {projects.map((p) => (
                <div key={p.id} className="list-item">
                  <span>{p.title}<br /><span className="muted small">{new Date(p.at).toLocaleString()}</span></span>
                  <span className="row">
                    <button className="btn small ghost" onClick={() => {
                      const isHtml = p.content.trim().startsWith("<!DOCTYPE") || p.content.trim().startsWith("<html");
                      const name = p.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase() + (isHtml ? ".html" : ".txt");
                      downloadFile(name, p.content, isHtml ? "text/html" : "text/plain");
                      recordDownload(name);
                    }}>Download</button>
                    <button className="btn small ghost" onClick={() => setProjects(projects.filter((x) => x.id !== p.id))}>Delete</button>
                  </span>
                </div>
              ))}
            </div>

            <div className="two">
              <div className="panel" style={{ margin: 0 }}>
                <h3 style={{ marginTop: 0 }}>🕘 Recently Used</h3>
                {recent.length === 0 && <p className="muted">Tools and games you open will appear here.</p>}
                {recent.map((r, i) => (
                  <div key={i} className="list-item">
                    <span>{r.label}</span>
                    <button className="btn small ghost" onClick={() => go(r.section)}>Open</button>
                  </div>
                ))}
              </div>
              <div className="panel" style={{ margin: 0 }}>
                <h3 style={{ marginTop: 0 }}>⬇️ Download History</h3>
                {downloads.length === 0 && <p className="muted">Files you download from NEXORA will be listed here.</p>}
                {downloads.map((d, i) => (
                  <div key={i} className="list-item">
                    <span>{d.name}</span>
                    <span className="muted small">{new Date(d.at).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ---------------- ADMIN ---------------- */}
        {section === "admin" && (
          <div className="fade">
            <h2 className="section-title">🛡️ Admin Dashboard</h2>
            <div className="notice">
              <b>Label:</b> this shows live statistics from this browser. In production,
              restrict this page to the site owner only after real authentication
              (Supabase) is connected — see <code>supabase/schema.sql</code> and the README.
            </div>
            <div className="grid">
              {[
                [GAMES.length, "Games in catalogue"],
                [TOOLS.length, "AI tools"],
                [SOFTWARE.length, "Software listings"],
                [favourites.length, "Favourites (this device)"],
                [projects.length, "Saved projects (this device)"],
                [downloads.length, "Downloads (this device)"],
                [recent.length, "Recent activities"],
              ].map(([n, label]) => (
                <div key={label} className="card" style={{ textAlign: "center" }}>
                  <div className="stat">{n}</div><p style={{ margin: 0 }}>{label}</p>
                </div>
              ))}
            </div>
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>Owner setup checklist</h3>
              {[
                "Deploy this project on Vercel (README has every step).",
                "Create a free Supabase project and run supabase/schema.sql.",
                "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel Environment Variables.",
                "Keep SUPABASE_SERVICE_ROLE_KEY secret — server only, never in browser code.",
                "Optional: add AI_API_KEY for real LLM chat, image and video generation.",
                "Optional: connect your own custom domain in Vercel Settings → Domains.",
                "Enable Row Level Security so each user sees only their own data.",
              ].map((item, i) => (
                <div key={i} className="list-item"><span>{i + 1}. {item}</span></div>
              ))}
            </div>
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>User management</h3>
              <p className="muted">
                No sign-in details are collected by this site. After the owner
                connects Supabase Auth, manage registered users from the Supabase
                dashboard (Authentication → Users) and the profiles table, and
                restrict this admin page to the owner account only.
              </p>
            </div>
          </div>
        )}

        <footer style={{ marginTop: 50, textAlign: "center" }} className="muted small">
          NEXORA – AI Super Universe · Games · AI Tools · Builders · Developer Zone ·
          Made for everyone to use for their own work.
        </footer>
      </main>

      {/* Mobile bottom navigation */}
      <nav className="mobile-nav">
        {SECTIONS.map((s) => (
          <button key={s.id} className={section === s.id ? "active" : ""} onClick={() => go(s.id)}>
            {s.icon}<br />{s.label.replace(" Hub", "").replace(" Zone", "")}
          </button>
        ))}
      </nav>

      {/* NEXORA AI assistant */}
      <button className="fab" onClick={() => setAssistantOpen(!assistantOpen)}>
        🤖 NEXORA AI
      </button>
      {assistantOpen && (
        <div className="assistant fade">
          <div className="row between">
            <b>🤖 NEXORA AI Assistant</b>
            <button className="btn small ghost" onClick={() => setAssistantOpen(false)}>✕</button>
          </div>
          <p className="muted small">Text or voice. I can guide you to games, tools and builders, and help with coding questions.</p>
          <ChatBox compact go={(id) => { go(id); setAssistantOpen(false); }} />
        </div>
      )}
    </div>
  );
}
