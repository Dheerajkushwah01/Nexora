// Shared helpers for NEXORA. Everything here runs in the visitor's browser.

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem("nexora:" + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem("nexora:" + key, JSON.stringify(value));
  } catch {}
}

export function downloadFile(name, content, type = "text/html") {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function esc(s) {
  return String(s || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function titleCase(s) {
  return String(s || "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function speak(text) {
  try {
    const u = new SpeechSynthesisUtterance(String(text).slice(0, 600));
    u.rate = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

// Built-in NEXORA AI brain. Real LLM answers need an AI_API_KEY on the server.
export function assistantReply(raw) {
  const t = String(raw || "").toLowerCase();
  const has = (...words) => words.some((w) => t.includes(w));

  if (!t.trim()) return { text: "Ask me anything — games, tools, coding, or building a website or app." };
  if (has("hello", "hi ", "hey", "namaste", "hii"))
    return { text: "Hello! I am NEXORA AI. I can open games and tools for you, help with coding, and take you to the Website Builder or Software Builder. What do you want to do today?" };
  if (has("website", "site banao", "landing page", "web page"))
    return { text: "Great choice. Open the AI Website Builder, write one line about your website, pick a type, and NEXORA will generate a complete page with live preview and download.", route: "webbuilder" };
  if (has("app", "software", "calculator", "management system", "android"))
    return { text: "Open the AI Software Builder. Describe your app in simple words and NEXORA will generate a working web app you can preview and download.", route: "softbuilder" };
  if (has("game", "play", "snake", "racing", "puzzle"))
    return { text: "The Games Hub has playable browser games: Snake, Lane Racer, Memory Match, Tic-Tac-Toe, Reaction Test, Word Puzzle and a Quiz. Pick one and play.", route: "games" };
  if (has("image", "photo", "picture", "draw"))
    return { text: "Open AI Tools and choose Image Generator. Type a prompt and NEXORA paints artwork on a canvas that you can download as PNG.", route: "tools" };
  if (has("music", "song", "lyrics"))
    return { text: "Open AI Tools and choose Music Generator. It plays a melody with WebAudio and writes a lyrics template from your topic.", route: "tools" };
  if (has("video", "reel", "short"))
    return { text: "Open AI Tools and choose Video Generator. It creates a scene-by-scene storyboard. Rendering a real video file needs an external video API key.", route: "tools" };
  if (has("translate", "hindi me", "english me", "meaning"))
    return { text: "Open AI Tools and choose Translator. It has a built-in English-Hindi dictionary; full sentence translation needs a translation API key.", route: "tools" };
  if (has("code", "coding", "python", "c++", "javascript", "html", "css", "program"))
    return { text: "Developer Zone has HTML, CSS and JavaScript editors with live preview, plus Python and C++ editors with starter code. Tip: start small, run often, and change one thing at a time.", route: "dev" };
  if (has("github", "repo"))
    return { text: "In Developer Zone you can search public GitHub repositories without any login. Pushing your own code needs your GitHub account.", route: "dev" };
  if (has("download software", "software hub", "windows", "android app"))
    return { text: "Software Hub lists trusted tools with links to their official websites, so you always download from the real source.", route: "software" };
  if (has("favourite", "favorite", "saved", "dashboard", "profile"))
    return { text: "Your Dashboard keeps your profile, favourites, saved projects, recent tools and download history on this device.", route: "dashboard" };
  if (has("price", "cost", "free", "paid", "charge"))
    return { text: "NEXORA itself is free to open and use. Hosting on Vercel has a free Hobby plan for personal projects. Real AI APIs and a custom domain are optional paid services." };
  if (has("who are you", "your name", "tum kaun"))
    return { text: "I am NEXORA AI, the assistant inside NEXORA – AI Super Universe. Anyone can use this platform for their own work: play, learn, build websites and apps." };
  if (has("study", "learn", "exam", "student"))
    return { text: "Good plan: use the Quiz game for practice, the Presentation Maker for class topics, the PDF/Text Reader for notes, and Developer Zone to practise coding daily." };
  if (has("business", "shop", "store", "customer"))
    return { text: "For a business, try the Website Builder with the Business or E-commerce type, and the Software Builder business tool for bills and records." };
  const math = t.match(/(-?\d+(?:\.\d+)?)\s*([+\-*/x])\s*(-?\d+(?:\.\d+)?)/);
  if (math) {
    const a = parseFloat(math[1]), b = parseFloat(math[3]), op = math[2];
    const r = op === "+" ? a + b : op === "-" ? a - b : op === "/" ? (b === 0 ? "cannot divide by zero" : a / b) : a * b;
    return { text: `${a} ${op} ${b} = ${r}` };
  }
  if (has("time", "date", "day"))
    return { text: "Right now it is " + new Date().toLocaleString() + " on your device." };
  return {
    text:
      "I understood: \"" + raw + "\". Here is how NEXORA can help:\n" +
      "• Build something: AI Website Builder or AI Software Builder\n" +
      "• Create: AI Tools (image, music, voice, writing, presentation)\n" +
      "• Learn and code: Developer Zone\n" +
      "• Relax: Games Hub\n" +
      "Tell me one of these, or ask a coding or general question. For open-ended AI chat, connect an AI_API_KEY on the server.",
  };
}
