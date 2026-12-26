// Public catalogues for NEXORA. No personal data anywhere: every visitor
// uses the same platform and adds their own work.

export const SECTIONS = [
  { id: "home", icon: "🏠", label: "Home" },
  { id: "games", icon: "🎮", label: "Games Hub" },
  { id: "tools", icon: "🤖", label: "AI Tools" },
  { id: "webbuilder", icon: "🌐", label: "Website Builder" },
  { id: "softbuilder", icon: "🛠️", label: "Software Builder" },
  { id: "software", icon: "💾", label: "Software Hub" },
  { id: "dev", icon: "💻", label: "Developer Zone" },
  { id: "dashboard", icon: "👤", label: "Dashboard" },
  { id: "admin", icon: "🛡️", label: "Admin" },
];

export const GAME_CATEGORIES = [
  "All", "Action", "Racing", "Adventure", "Puzzle", "Strategy",
  "Multiplayer", "2D", "3D", "Browser",
];

export const GAMES = [
  { id: "snake", icon: "🐍", name: "Cyber Snake", desc: "Eat the glowing orbs, grow longer, do not hit the wall or yourself. Keyboard and touch controls.", tags: ["Action", "2D", "Browser"] },
  { id: "racer", icon: "🏎️", name: "Neon Lane Racer", desc: "Dodge traffic across three neon lanes. Speed rises the longer you survive.", tags: ["Racing", "Action", "3D", "Browser"] },
  { id: "memory", icon: "🧠", name: "Memory Match", desc: "Flip cards and find every matching pair in the fewest moves.", tags: ["Puzzle", "Strategy", "2D", "Browser"] },
  { id: "tictactoe", icon: "❌", name: "Tic-Tac-Toe vs Computer", desc: "Classic X and O against a computer that blocks your winning moves.", tags: ["Strategy", "Multiplayer", "Puzzle", "Browser"] },
  { id: "reaction", icon: "⚡", name: "Reaction Test", desc: "Wait for green, then click as fast as you can. Your best time is saved.", tags: ["Action", "Browser"] },
  { id: "word", icon: "🔤", name: "Word Scramble", desc: "Unscramble the letters to find the hidden word. Hints included.", tags: ["Puzzle", "Adventure", "Browser"] },
  { id: "quiz", icon: "❓", name: "Galaxy Quiz", desc: "Ten general-knowledge questions. Score 8 or more to win the galaxy badge.", tags: ["Strategy", "Adventure", "Multiplayer", "Browser"] },
  { id: "number", icon: "🔢", name: "Number Hunter", desc: "Guess the secret number between 1 and 100 with higher/lower hints.", tags: ["Puzzle", "2D", "Browser"] },
];

export const TOOLS = [
  { id: "chat", icon: "💬", name: "AI Chat Assistant", desc: "Chat with NEXORA AI for help, ideas and directions inside the platform.", api: "Real LLM replies need an AI_API_KEY." },
  { id: "image", icon: "🎨", name: "AI Image Generator", desc: "Type a prompt and get canvas artwork you can download as PNG.", api: null },
  { id: "video", icon: "🎬", name: "AI Video Generator", desc: "Turn an idea into a scene-by-scene video storyboard with voice lines.", api: "Rendering a real video file needs a video API key." },
  { id: "music", icon: "🎵", name: "AI Music Generator", desc: "Play a generated melody and get a lyrics template for your topic.", api: null },
  { id: "voice", icon: "🗣️", name: "AI Voice Generator", desc: "Type text and hear it spoken aloud in your browser.", api: null },
  { id: "coding", icon: "⌨️", name: "AI Coding Assistant", desc: "Get starter code and explanations for common programming tasks.", api: null },
  { id: "presentation", icon: "📊", name: "AI Presentation Maker", desc: "Enter a topic and get a slide outline you can download.", api: null },
  { id: "reader", icon: "📄", name: "AI PDF / Text Reader", desc: "Upload a text file to read, summarise and count words. PDF text extraction is labelled.", api: "Full PDF parsing needs a PDF library or API." },
  { id: "translator", icon: "🌍", name: "AI Translator", desc: "Built-in English–Hindi dictionary for common words and phrases.", api: "Full sentence translation needs a translation API key." },
  { id: "writing", icon: "✍️", name: "AI Writing Assistant", desc: "Generate emails, essays and social captions from your inputs.", api: null },
];

export const SOFTWARE_CATEGORIES = [
  "All", "Windows", "Android", "Developer", "Photo", "Video", "Productivity", "Educational",
];

export const SOFTWARE = [
  { name: "Visual Studio Code", cat: "Developer", icon: "💻", desc: "Free code editor for every language.", url: "https://code.visualstudio.com" },
  { name: "GitHub", cat: "Developer", icon: "🐙", desc: "Host code, collaborate and publish projects.", url: "https://github.com" },
  { name: "Android Studio", cat: "Developer", icon: "🤖", desc: "Official IDE for building Android apps.", url: "https://developer.android.com/studio" },
  { name: "Python", cat: "Developer", icon: "🐍", desc: "Download Python for Windows, macOS and Linux.", url: "https://www.python.org/downloads" },
  { name: "Node.js", cat: "Developer", icon: "🟢", desc: "JavaScript runtime for servers and tools.", url: "https://nodejs.org" },
  { name: "Figma", cat: "Photo", icon: "🎨", desc: "Design interfaces and graphics in the browser.", url: "https://www.figma.com" },
  { name: "Canva", cat: "Photo", icon: "🖌️", desc: "Posters, thumbnails and social designs.", url: "https://www.canva.com" },
  { name: "GIMP", cat: "Photo", icon: "🦊", desc: "Free advanced photo editor.", url: "https://www.gimp.org" },
  { name: "Krita", cat: "Photo", icon: "🖼️", desc: "Free digital painting studio.", url: "https://krita.org" },
  { name: "OBS Studio", cat: "Video", icon: "🎥", desc: "Record and live-stream your screen free.", url: "https://obsproject.com" },
  { name: "DaVinci Resolve", cat: "Video", icon: "🎬", desc: "Professional video editing and colour.", url: "https://www.blackmagicdesign.com/products/davinciresolve" },
  { name: "VLC Media Player", cat: "Video", icon: "🔺", desc: "Plays almost every audio and video format.", url: "https://www.videolan.org/vlc" },
  { name: "Audacity", cat: "Video", icon: "🎧", desc: "Free audio recording and editing.", url: "https://www.audacityteam.org" },
  { name: "LibreOffice", cat: "Productivity", icon: "📑", desc: "Free documents, sheets and presentations.", url: "https://www.libreoffice.org" },
  { name: "Notion", cat: "Productivity", icon: "📝", desc: "Notes, tasks and team workspace.", url: "https://www.notion.so" },
  { name: "Google Drive", cat: "Productivity", icon: "☁️", desc: "Store and share files in the cloud.", url: "https://drive.google.com" },
  { name: "Zoom", cat: "Productivity", icon: "📹", desc: "Video meetings and online classes.", url: "https://zoom.us" },
  { name: "7-Zip", cat: "Windows", icon: "🗜️", desc: "Free file archiver for Windows.", url: "https://www.7-zip.org" },
  { name: "Firefox", cat: "Windows", icon: "🦊", desc: "Fast, private web browser.", url: "https://www.mozilla.org/firefox" },
  { name: "Google Chrome", cat: "Windows", icon: "🌐", desc: "Popular web browser by Google.", url: "https://www.google.com/chrome" },
  { name: "WhatsApp", cat: "Android", icon: "💬", desc: "Messaging and calls app.", url: "https://www.whatsapp.com" },
  { name: "Telegram", cat: "Android", icon: "✈️", desc: "Fast cloud messaging app.", url: "https://telegram.org" },
  { name: "Spotify", cat: "Android", icon: "🎵", desc: "Music and podcast streaming.", url: "https://www.spotify.com" },
  { name: "Khan Academy", cat: "Educational", icon: "🎓", desc: "Free lessons in maths, science and more.", url: "https://www.khanacademy.org" },
  { name: "Duolingo", cat: "Educational", icon: "🦉", desc: "Learn languages with daily practice.", url: "https://www.duolingo.com" },
  { name: "Scratch", cat: "Educational", icon: "🧩", desc: "Block coding for beginners and kids.", url: "https://scratch.mit.edu" },
];
