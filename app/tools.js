"use client";
import { useEffect, useRef, useState } from "react";
import { assistantReply, downloadFile, speak, titleCase } from "./lib";

/* ---------- shared chat ---------- */
export function ChatBox({ compact, go }) {
  const [msgs, setMsgs] = useState([
    { from: "ai", text: "Hello! I am NEXORA AI. Ask me about games, tools, coding, or building a website or app." },
  ]);
  const [input, setInput] = useState("");
  const [voiceOut, setVoiceOut] = useState(false);
  const [listening, setListening] = useState(false);

  function send(text) {
    const q = (text ?? input).trim();
    if (!q) return;
    const r = assistantReply(q);
    setMsgs((m) => [...m, { from: "user", text: q }, { from: "ai", text: r.text, route: r.route }]);
    setInput("");
    if (voiceOut) speak(r.text);
  }
  function listen() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Voice input is not supported in this browser. Try Chrome."); return; }
    const rec = new SR();
    rec.lang = "en-IN";
    rec.onresult = (e) => send(e.results[0][0].transcript);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    setListening(true);
    rec.start();
  }
  return (
    <div>
      <div className="chat-box" style={compact ? { maxHeight: 300 } : undefined}>
        {msgs.map((m, i) => (
          <div key={i} className={"msg " + m.from}>
            {m.text}
            {m.route && go && (
              <div style={{ marginTop: 8 }}>
                <button className="btn small" onClick={() => go(m.route)}>Open it →</button>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="row" style={{ marginTop: 10 }}>
        <input value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask NEXORA AI…" style={{ flex: 1 }} />
        <button className="btn ghost" onClick={listen} title="Voice input">
          {listening ? "🎙️ Listening…" : "🎤"}
        </button>
        <button className="btn" onClick={() => send()}>Send</button>
      </div>
      <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input type="checkbox" style={{ width: "auto" }} checked={voiceOut}
          onChange={(e) => setVoiceOut(e.target.checked)} />
        Speak replies aloud
      </label>
    </div>
  );
}

/* ---------- image generator (canvas art) ---------- */
function hashCode(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}
export function ImageTool({ recordDownload }) {
  const ref = useRef(null);
  const [prompt, setPrompt] = useState("a neon city under a purple galaxy sky");
  function draw() {
    const c = ref.current; const ctx = c.getContext("2d");
    const seed = hashCode(prompt || "nexora");
    let rnd = seed;
    const rand = () => { rnd = (rnd * 1103515245 + 12345) % 2147483648; return rnd / 2147483648; };
    const hue = seed % 360;
    const sky = ctx.createLinearGradient(0, 0, 0, c.height);
    sky.addColorStop(0, `hsl(${hue},80%,10%)`);
    sky.addColorStop(0.6, `hsl(${(hue + 60) % 360},75%,24%)`);
    sky.addColorStop(1, `hsl(${(hue + 120) % 360},85%,38%)`);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < 180; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.3 + rand() * 0.7})`;
      ctx.beginPath(); ctx.arc(rand() * c.width, rand() * c.height * 0.7, rand() * 2 + 0.4, 0, 7); ctx.fill();
    }
    // glowing planet / moon
    const px = c.width * (0.2 + rand() * 0.6), py = c.height * (0.22 + rand() * 0.25), pr = 46 + rand() * 60;
    const glow = ctx.createRadialGradient(px, py, pr * 0.2, px, py, pr * 2.4);
    glow.addColorStop(0, `hsla(${(hue + 40) % 360},95%,72%,.95)`);
    glow.addColorStop(0.45, `hsla(${(hue + 40) % 360},95%,60%,.35)`);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = `hsl(${(hue + 40) % 360},90%,78%)`;
    ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.fill();
    // mountains / skyline
    for (let layer = 0; layer < 3; layer++) {
      ctx.fillStyle = `hsla(${hue},70%,${8 + layer * 6}%,.92)`;
      ctx.beginPath(); ctx.moveTo(0, c.height);
      let y = c.height * (0.62 + layer * 0.11);
      for (let x = 0; x <= c.width; x += 40) {
        y += (rand() - 0.5) * 90;
        y = Math.max(c.height * 0.45, Math.min(c.height * 0.95, y));
        ctx.lineTo(x, y);
      }
      ctx.lineTo(c.width, c.height); ctx.closePath(); ctx.fill();
    }
    // neon windows / lights
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `hsla(${(hue + 160) % 360},100%,72%,${0.5 + rand() * 0.5})`;
      ctx.fillRect(rand() * c.width, c.height * 0.68 + rand() * c.height * 0.3, 4, 6);
    }
    ctx.fillStyle = "rgba(255,255,255,.92)";
    ctx.font = "700 26px system-ui";
    ctx.fillText(titleCase(prompt).slice(0, 44), 28, c.height - 28);
  }
  useEffect(draw, []);
  function download() {
    ref.current.toBlob((blob) => {
      downloadFile("nexora-art.png", blob);
      recordDownload && recordDownload("nexora-art.png");
    });
  }
  return (
    <div>
      <label>Describe your image</label>
      <div className="row">
        <input value={prompt} onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && draw()} style={{ flex: 1 }} />
        <button className="btn" onClick={draw}>Generate</button>
        <button className="btn ghost" onClick={download}>Download PNG</button>
      </div>
      <div style={{ height: 14 }} />
      <canvas ref={ref} className="art" width={960} height={600} />
      <p className="muted small">Artwork is painted instantly in your browser from your prompt. A photo-real AI image model needs an image API key.</p>
    </div>
  );
}

/* ---------- video storyboard ---------- */
export function VideoTool({ recordDownload, saveProject }) {
  const [idea, setIdea] = useState("A small robot learns to dance and makes everyone smile");
  const [scenes, setScenes] = useState([]);
  function generate() {
    const topic = idea.trim() || "A new adventure";
    const beats = [
      ["Opening hook", `Wide shot. ${topic}. Bright colours, happy music starts.`, "Wait… something amazing is about to happen!"],
      ["Meet the hero", "Close-up of the main character. Friendly expression, simple background.", "Hi! Today is my big day."],
      ["The problem", "Something goes wrong. Camera shakes a little, music slows down.", "Oh no… what do I do now?"],
      ["The idea", "Hero thinks, a light bulb moment. Sparkles and a zoom-in.", "I have an idea!"],
      ["The action", "Fast, fun action scene. Character moves, jumps and celebrates.", "Yes! It is working!"],
      ["Happy ending", "Everyone smiles together. Text on screen with the moral.", "Never give up. Keep trying!"],
    ];
    setScenes(beats.map(([t, visual, voice], i) => ({ n: i + 1, t, visual, voice })));
  }
  const text = scenes.map((s) => `Scene ${s.n}: ${s.t}\nVisual: ${s.visual}\nVoice: "${s.voice}"`).join("\n\n");
  return (
    <div>
      <label>Your video idea</label>
      <div className="row">
        <input value={idea} onChange={(e) => setIdea(e.target.value)} style={{ flex: 1 }} />
        <button className="btn" onClick={generate}>Create storyboard</button>
      </div>
      <div className="notice"><b>Label:</b> this creates the full script and storyboard. Rendering a real video file needs an external video-generation API key.</div>
      {scenes.map((s) => (
        <div key={s.n} className="card" style={{ margin: "10px 0" }}>
          <h3>Scene {s.n}: {s.t}</h3>
          <p><b>Visual:</b> {s.visual}</p>
          <p><b>Voice line:</b> “{s.voice}”</p>
          <button className="btn small ghost" onClick={() => speak(s.voice)}>🔊 Hear voice line</button>
        </div>
      ))}
      {scenes.length > 0 && (
        <div className="row">
          <button className="btn ghost" onClick={() => { downloadFile("nexora-storyboard.txt", text, "text/plain"); recordDownload && recordDownload("nexora-storyboard.txt"); }}>
            Download storyboard
          </button>
          <button className="btn ghost" onClick={() => saveProject && saveProject("Video storyboard", text)}>
            Save project
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- music generator ---------- */
export function MusicTool({ recordDownload }) {
  const [topic, setTopic] = useState("dreams and flying high");
  const [mood, setMood] = useState("Happy");
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);

  const lyrics =
    `🎵 "${titleCase(topic)}" (${mood})\n\n` +
    `[Verse]\nI woke up with a light in my heart,\nA brand new day, a brand new start.\n` +
    `Every step is taking me near,\nTo ${topic}, loud and clear.\n\n` +
    `[Chorus]\nOh, ${topic}, here I come,\nShining bright like the morning sun.\n` +
    `Hand in hand, we will rise,\nChasing stars across the skies.\n\n` +
    `[Bridge]\nWhen the road feels long and slow,\nKeep your fire, let it glow.\n\n` +
    `[Chorus]\nOh, ${topic}, here I come,\nShining bright like the morning sun.`;

  function play() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return alert("WebAudio is not supported in this browser.");
    const ctx = audio.current || new AC();
    audio.current = ctx;
    const scales = {
      Happy: [523.25, 587.33, 659.25, 783.99, 880, 783.99, 659.25, 587.33],
      Calm: [392, 440, 493.88, 587.33, 493.88, 440, 392, 329.63],
      Energetic: [659.25, 783.99, 880, 1046.5, 880, 783.99, 987.77, 1046.5],
      Emotional: [440, 523.25, 493.88, 392, 440, 349.23, 392, 440],
    };
    const notes = scales[mood];
    setPlaying(true);
    notes.concat(notes).forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.32;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.22, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t); osc.stop(t + 0.32);
    });
    setTimeout(() => setPlaying(false), notes.length * 2 * 320 + 200);
  }
  return (
    <div>
      <label>Song topic</label>
      <input value={topic} onChange={(e) => setTopic(e.target.value)} />
      <label>Mood</label>
      <select value={mood} onChange={(e) => setMood(e.target.value)}>
        {["Happy", "Calm", "Energetic", "Emotional"].map((m) => <option key={m}>{m}</option>)}
      </select>
      <div className="row" style={{ margin: "14px 0" }}>
        <button className="btn" onClick={play} disabled={playing}>{playing ? "Playing…" : "▶ Play melody"}</button>
        <button className="btn ghost" onClick={() => speak(lyrics.replace(/[🎵\[\]]/g, ""))}>🔊 Read lyrics</button>
        <button className="btn ghost" onClick={() => { downloadFile("nexora-lyrics.txt", lyrics, "text/plain"); recordDownload && recordDownload("nexora-lyrics.txt"); }}>
          Download lyrics
        </button>
      </div>
      <textarea readOnly value={lyrics} rows={14} />
    </div>
  );
}

/* ---------- voice generator ---------- */
export function VoiceTool() {
  const [text, setText] = useState("Welcome to NEXORA, the AI Super Universe. Anyone can use this platform and do their own work.");
  const [rate, setRate] = useState(1);
  const [voices, setVoices] = useState([]);
  const [voiceIdx, setVoiceIdx] = useState(0);
  useEffect(() => {
    const loadVoices = () => setVoices(window.speechSynthesis ? speechSynthesis.getVoices() : []);
    loadVoices();
    if (window.speechSynthesis) speechSynthesis.onvoiceschanged = loadVoices;
  }, []);
  function play() {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rate;
    if (voices[voiceIdx]) u.voice = voices[voiceIdx];
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  return (
    <div>
      <label>Text to speak</label>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} />
      <label>Voice</label>
      <select value={voiceIdx} onChange={(e) => setVoiceIdx(Number(e.target.value))}>
        {voices.length === 0 && <option value={0}>Default browser voice</option>}
        {voices.map((v, i) => <option key={i} value={i}>{v.name} ({v.lang})</option>)}
      </select>
      <label>Speed: {rate}x</label>
      <input type="range" min="0.5" max="1.8" step="0.1" value={rate}
        onChange={(e) => setRate(Number(e.target.value))} />
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn" onClick={play}>▶ Speak</button>
        <button className="btn ghost" onClick={() => speechSynthesis.cancel()}>Stop</button>
      </div>
    </div>
  );
}

/* ---------- coding assistant ---------- */
const CODE_TEMPLATES = {
  "Hello World (Python)": 'print("Hello, NEXORA!")',
  "Calculator (Python)": "a = float(input('First number: '))\nb = float(input('Second number: '))\nprint('Sum =', a + b)\nprint('Difference =', a - b)\nprint('Product =', a * b)\nprint('Division =', a / b if b != 0 else 'Cannot divide by zero')",
  "Loop (C++)": "#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 1; i <= 10; i++) {\n        cout << i << \" \";\n    }\n    return 0;\n}",
  "Class and Object (C++)": "#include <iostream>\nusing namespace std;\nclass Student {\npublic:\n    string name;\n    int marks;\n    void show() { cout << name << \" scored \" << marks << endl; }\n};\nint main() {\n    Student s;\n    s.name = \"Alex\";\n    s.marks = 92;\n    s.show();\n    return 0;\n}",
  "Button Click (JavaScript)": "<button onclick=\"greet()\">Click me</button>\n<script>\nfunction greet() {\n  alert('Hello from NEXORA!');\n}\n</script>",
  "Fetch API (JavaScript)": "async function loadData() {\n  const res = await fetch('https://api.github.com/search/repositories?q=react');\n  const data = await res.json();\n  console.log(data.items[0].full_name);\n}\nloadData();",
  "Web Page (HTML)": "<!DOCTYPE html>\n<html>\n<head><title>My Page</title></head>\n<body>\n  <h1>Hello World</h1>\n  <p>This is my first web page.</p>\n</body>\n</html>",
};
export function CodingTool({ recordDownload }) {
  const names = Object.keys(CODE_TEMPLATES);
  const [sel, setSel] = useState(names[0]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  function ask() {
    const q = question.toLowerCase();
    let a = "Tip: break the problem into small steps, write one step, run it, then add the next. ";
    if (q.includes("loop")) a += "A loop repeats code. Use for when you know how many times, while when you do not.";
    else if (q.includes("class") || q.includes("object")) a += "A class is a blueprint; an object is a real thing made from it. The class holds data (variables) and actions (functions).";
    else if (q.includes("array") || q.includes("list")) a += "An array/list stores many values in order. Indexing starts at 0 in most languages.";
    else if (q.includes("function")) a += "A function is a reusable block: give it inputs (parameters), it does work and can return an output.";
    else if (q.includes("error") || q.includes("bug")) a += "Read the first error line, check that exact line number, and look for a missing semicolon, bracket or spelling mistake.";
    else a += "Pick a starter template below, run it in Developer Zone, then change values one by one to learn how it works.";
    setAnswer(a);
  }
  return (
    <div>
      <label>Ask a coding question</label>
      <div className="row">
        <input value={question} onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ask()}
          placeholder="Example: What is a class and object?" style={{ flex: 1 }} />
        <button className="btn" onClick={ask}>Ask</button>
      </div>
      {answer && <div className="notice ok">{answer}</div>}
      <label>Starter code templates</label>
      <div className="chips">
        {names.map((n) => (
          <button key={n} className={"chip" + (sel === n ? " active" : "")} onClick={() => setSel(n)}>{n}</button>
        ))}
      </div>
      <textarea readOnly value={CODE_TEMPLATES[sel]} rows={10} style={{ fontFamily: "monospace" }} />
      <div className="row" style={{ marginTop: 10 }}>
        <button className="btn ghost" onClick={() => navigator.clipboard && navigator.clipboard.writeText(CODE_TEMPLATES[sel])}>Copy code</button>
        <button className="btn ghost" onClick={() => { downloadFile("nexora-code.txt", CODE_TEMPLATES[sel], "text/plain"); recordDownload && recordDownload("nexora-code.txt"); }}>
          Download
        </button>
      </div>
    </div>
  );
}

/* ---------- presentation maker ---------- */
export function PresentationTool({ recordDownload, saveProject }) {
  const [topic, setTopic] = useState("The Future of Artificial Intelligence");
  const [slides, setSlides] = useState([]);
  function generate() {
    const t = titleCase(topic) || "My Topic";
    setSlides([
      [t, "Title slide — your name, class or team, and date."],
      ["Introduction", `What is ${t}? One simple definition and why it matters today.`],
      ["Key Points", "Three to five main ideas, one short line each."],
      ["How It Works", "Explain the process step by step with a simple diagram."],
      ["Real Examples", "Two or three examples people see in daily life."],
      ["Advantages", "Benefits for students, businesses and society."],
      ["Challenges", "Problems, risks and how to solve them."],
      ["Future Scope", `Where ${t} is going in the next five years.`],
      ["Conclusion", "Summary in two lines and one strong closing sentence."],
      ["Thank You", "Questions are welcome."],
    ]);
  }
  const text = slides.map(([t, b], i) => `Slide ${i + 1}: ${t}\n${b}`).join("\n\n");
  return (
    <div>
      <label>Presentation topic</label>
      <div className="row">
        <input value={topic} onChange={(e) => setTopic(e.target.value)} style={{ flex: 1 }} />
        <button className="btn" onClick={generate}>Create outline</button>
      </div>
      <div className="grid">
        {slides.map(([t, b], i) => (
          <div key={i} className="card">
            <span className="pill">Slide {i + 1}</span>
            <h3>{t}</h3><p>{b}</p>
          </div>
        ))}
      </div>
      {slides.length > 0 && (
        <div className="row">
          <button className="btn ghost" onClick={() => { downloadFile("nexora-presentation.txt", text, "text/plain"); recordDownload && recordDownload("nexora-presentation.txt"); }}>
            Download outline
          </button>
          <button className="btn ghost" onClick={() => saveProject && saveProject("Presentation: " + topic, text)}>Save project</button>
          <button className="btn ghost" onClick={() => speak(slides.map(([t]) => t).join(". "))}>🔊 Hear slide titles</button>
        </div>
      )}
    </div>
  );
}

/* ---------- reader ---------- */
export function ReaderTool() {
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  function onFile(e) {
    const f = e.target.files[0];
    if (!f) return;
    setName(f.name);
    if (f.name.toLowerCase().endsWith(".pdf")) {
      setText("");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setText(String(reader.result || ""));
    reader.readAsText(f);
  }
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
  const summary = sentences.slice(0, 3).join(". ") + (sentences.length > 3 ? "." : "");
  return (
    <div>
      <label>Upload a .txt file (notes, article, chapter)</label>
      <input type="file" accept=".txt,.md,.pdf" onChange={onFile} />
      <div className="notice"><b>Label:</b> text files are read fully in your browser. PDF files need a PDF parsing library or API to extract text — add one when you connect your backend.</div>
      {name && name.toLowerCase().endsWith(".pdf") && (
        <p className="muted">Selected PDF: <b>{name}</b>. Connect a PDF parser to extract its text here.</p>
      )}
      <label>Or paste text here</label>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8}
        placeholder="Paste your notes or article…" />
      {text && (
        <div>
          <div className="row" style={{ margin: "12px 0" }}>
            <span className="pill">{words} words</span>
            <span className="pill">{sentences.length} sentences</span>
            <span className="pill">Reading time ≈ {Math.max(1, Math.round(words / 180))} min</span>
            <button className="btn small ghost" onClick={() => speak(summary)}>🔊 Hear summary</button>
          </div>
          <div className="panel" style={{ margin: 0 }}>
            <h3 style={{ marginTop: 0 }}>Quick summary</h3>
            <p className="muted">{summary || "Add more text to summarise."}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- translator ---------- */
const DICT = {
  hello: "नमस्ते", thank: "धन्यवाद", thanks: "धन्यवाद", please: "कृपया", yes: "हाँ", no: "नहीं",
  good: "अच्छा", morning: "सुबह", night: "रात", friend: "दोस्त", water: "पानी", food: "खाना",
  house: "घर", school: "विद्यालय", book: "किताब", love: "प्यार", happy: "खुश", today: "आज",
  tomorrow: "कल", yesterday: "कल", name: "नाम", work: "काम", money: "पैसा", time: "समय",
  computer: "कंप्यूटर", mobile: "मोबाइल", game: "खेल", music: "संगीत", student: "छात्र",
  teacher: "शिक्षक", city: "शहर", village: "गाँव", road: "सड़क", market: "बाज़ार",
  welcome: "स्वागत है", congratulations: "बधाई हो", beautiful: "सुंदर", strong: "मज़बूत",
  learn: "सीखना", play: "खेलना", eat: "खाना", drink: "पीना", go: "जाना", come: "आना",
};
const REVERSE = Object.fromEntries(Object.entries(DICT).map(([k, v]) => [v, k]));
export function TranslatorTool() {
  const [input, setInput] = useState("hello friend good morning");
  const [dir, setDir] = useState("en-hi");
  function translate() {
    const map = dir === "en-hi" ? DICT : REVERSE;
    return input.trim().split(/\s+/).map((w) => {
      const clean = w.toLowerCase().replace(/[^a-z\u0900-\u097F]/g, "");
      return map[clean] || `[${w}]`;
    }).join(" ");
  }
  const out = input.trim() ? translate() : "";
  return (
    <div>
      <label>Direction</label>
      <select value={dir} onChange={(e) => setDir(e.target.value)}>
        <option value="en-hi">English → Hindi</option>
        <option value="hi-en">Hindi → English</option>
      </select>
      <label>Text</label>
      <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={3} />
      <label>Translation</label>
      <div className="panel" style={{ margin: 0, fontSize: 20 }}>{out || "…"}</div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn ghost" onClick={() => speak(out)}>🔊 Hear translation</button>
      </div>
      <p className="muted small">Built-in dictionary covers common words. Words in [brackets] are not in the dictionary yet. Full sentence translation in many languages needs a translation API key.</p>
    </div>
  );
}

/* ---------- writing assistant ---------- */
export function WritingTool({ recordDownload, saveProject }) {
  const [kind, setKind] = useState("Email");
  const [topic, setTopic] = useState("requesting leave for two days");
  const [name, setName] = useState("");
  const [output, setOutput] = useState("");
  function generate() {
    const t = topic.trim() || "an important topic";
    const who = name.trim() || "Your Name";
    if (kind === "Email")
      setOutput(
        `Subject: Regarding ${titleCase(t)}\n\nRespected Sir/Madam,\n\n` +
        `I am writing to you regarding ${t}. I kindly request you to look into this matter and grant me permission for the same.\n\n` +
        `I assure you that I will complete all my pending work on time and will not let this affect my responsibilities.\n\n` +
        `Thank you for your time and understanding.\n\nYours sincerely,\n${who}`
      );
    else if (kind === "Essay")
      setOutput(
        `${titleCase(t)}\n\nIntroduction: ${titleCase(t)} is an important topic in today's world. ` +
        `It affects our daily life in many ways and deserves our full attention.\n\n` +
        `Main points: First, it helps people learn and grow. Second, it brings positive change to society. ` +
        `Third, with the right effort, anyone can benefit from it.\n\n` +
        `Conclusion: In the end, ${t} teaches us that small, consistent effort creates big results. ` +
        `We should understand it, respect it, and use it wisely for a better future.`
      );
    else if (kind === "Caption")
      setOutput(
        `✨ ${titleCase(t)} ✨\nSmall steps every day lead to big dreams. 💪\n` +
        `Keep going, keep glowing! 🌟\n#motivation #success #dailyinspiration #nexora`
      );
    else
      setOutput(
        `Dear Friend,\n\nI hope you are well. I wanted to tell you about ${t}. ` +
        `It has been a wonderful experience and I learned a lot from it. ` +
        `Let us meet soon and talk more.\n\nWith best wishes,\n${who}`
      );
  }
  return (
    <div>
      <label>What do you want to write?</label>
      <div className="chips">
        {["Email", "Essay", "Caption", "Letter"].map((k) => (
          <button key={k} className={"chip" + (kind === k ? " active" : "")} onClick={() => setKind(k)}>{k}</button>
        ))}
      </div>
      <label>Topic</label>
      <input value={topic} onChange={(e) => setTopic(e.target.value)} />
      <label>Your name (optional, only used in your text)</label>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" />
      <div style={{ height: 12 }} />
      <button className="btn" onClick={generate}>Generate {kind.toLowerCase()}</button>
      {output && (
        <div>
          <label>Your {kind.toLowerCase()}</label>
          <textarea value={output} onChange={(e) => setOutput(e.target.value)} rows={12} />
          <div className="row" style={{ marginTop: 10 }}>
            <button className="btn ghost" onClick={() => navigator.clipboard && navigator.clipboard.writeText(output)}>Copy</button>
            <button className="btn ghost" onClick={() => { downloadFile("nexora-writing.txt", output, "text/plain"); recordDownload && recordDownload("nexora-writing.txt"); }}>
              Download
            </button>
            <button className="btn ghost" onClick={() => saveProject && saveProject(kind + ": " + topic, output)}>Save project</button>
          </div>
        </div>
      )}
    </div>
  );
}

export const TOOL_COMPONENTS = {
  chat: ChatBox, image: ImageTool, video: VideoTool, music: MusicTool,
  voice: VoiceTool, coding: CodingTool, presentation: PresentationTool,
  reader: ReaderTool, translator: TranslatorTool, writing: WritingTool,
};
