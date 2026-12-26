"use client";
import { useState } from "react";
import { downloadFile } from "./lib";

const STARTERS = {
  Python: `# Python starter
name = input("Your name: ")
print("Hello,", name)

for i in range(1, 6):
    print(i, "x 5 =", i * 5)
`,
  "C++": `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, NEXORA!" << endl;
    for (int i = 1; i <= 5; i++) {
        cout << i << " x 5 = " << i * 5 << endl;
    }
    return 0;
}
`,
};

export default function DevZone({ recordDownload }) {
  const [tab, setTab] = useState("web");
  const [html, setHtml] = useState("<h1>Hello NEXORA 🚀</h1>\n<p>Edit the code and press Run.</p>\n<button onclick=\"greet()\">Click me</button>");
  const [css, setCss] = useState("body{font-family:system-ui;background:#0a1030;color:#fff;text-align:center;padding:40px}\nh1{color:#22c8ff}\nbutton{background:linear-gradient(120deg,#22c8ff,#9b5cff);color:#fff;border:0;padding:12px 26px;border-radius:999px;font-weight:800;cursor:pointer}");
  const [js, setJs] = useState("function greet(){\n  alert('Hello from JavaScript!');\n}\nconsole.log('NEXORA Developer Zone ready');");
  const [preview, setPreview] = useState("");
  const [lang, setLang] = useState("Python");
  const [code, setCode] = useState(STARTERS.Python);
  const [query, setQuery] = useState("react");
  const [repos, setRepos] = useState([]);
  const [ghMsg, setGhMsg] = useState("");

  function runWeb() {
    setPreview(
      "<!DOCTYPE html><html><head><meta charset='utf-8'><style>" + css +
      "</style></head><body>" + html + "<script>" + js + "<\/script></body></html>"
    );
  }

  async function searchGitHub() {
    setGhMsg("Searching GitHub…");
    setRepos([]);
    try {
      const res = await fetch(
        "https://api.github.com/search/repositories?per_page=8&q=" + encodeURIComponent(query)
      );
      if (!res.ok) throw new Error("GitHub returned " + res.status);
      const data = await res.json();
      setRepos(data.items || []);
      setGhMsg(data.items && data.items.length ? "" : "No repositories found. Try another search.");
    } catch (e) {
      setGhMsg("Could not reach GitHub right now (" + e.message + "). Check your internet and try again.");
    }
  }

  const editorStyle = { fontFamily: "monospace", minHeight: 170 };

  return (
    <div>
      <div className="chips">
        {[["web", "🌐 HTML / CSS / JS"], ["code", "🐍 Python & C++"], ["github", "🐙 GitHub Search"]].map(([id, label]) => (
          <button key={id} className={"chip" + (tab === id ? " active" : "")} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === "web" && (
        <div>
          <div className="grid wide">
            <div>
              <label>HTML editor</label>
              <textarea value={html} onChange={(e) => setHtml(e.target.value)} style={editorStyle} />
            </div>
            <div>
              <label>CSS editor</label>
              <textarea value={css} onChange={(e) => setCss(e.target.value)} style={editorStyle} />
            </div>
            <div>
              <label>JavaScript editor</label>
              <textarea value={js} onChange={(e) => setJs(e.target.value)} style={editorStyle} />
            </div>
          </div>
          <div className="row">
            <button className="btn" onClick={runWeb}>▶ Run preview</button>
            <button className="btn ghost" onClick={() => {
              const page = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>My Page</title><style>" +
                css + "</style></head><body>" + html + "<script>" + js + "<\/script></body></html>";
              downloadFile("my-page.html", page);
              recordDownload && recordDownload("my-page.html");
            }}>Download page</button>
          </div>
          <div style={{ height: 14 }} />
          {preview
            ? <iframe className="preview small" title="Code preview" srcDoc={preview} sandbox="allow-scripts allow-modals" />
            : <div className="panel" style={{ textAlign: "center" }}>
                <p className="muted">Press <b>Run preview</b> to see your website here.</p>
              </div>}
        </div>
      )}

      {tab === "code" && (
        <div>
          <div className="chips">
            {Object.keys(STARTERS).map((l) => (
              <button key={l} className={"chip" + (lang === l ? " active" : "")}
                onClick={() => { setLang(l); setCode(STARTERS[l]); }}>{l} editor</button>
            ))}
          </div>
          <textarea value={code} onChange={(e) => setCode(e.target.value)}
            style={{ fontFamily: "monospace", minHeight: 320 }} />
          <div className="notice">
            <b>Label:</b> Python and C++ cannot run inside a web page by themselves.
            Running them here needs a hosted compiler API. For now, download the file and run it
            with Python or a C++ compiler on your computer, or paste it into any online compiler.
          </div>
          <div className="row">
            <button className="btn ghost" onClick={() => navigator.clipboard && navigator.clipboard.writeText(code)}>Copy code</button>
            <button className="btn" onClick={() => {
              const name = lang === "Python" ? "main.py" : "main.cpp";
              downloadFile(name, code, "text/plain");
              recordDownload && recordDownload(name);
            }}>Download {lang === "Python" ? "main.py" : "main.cpp"}</button>
          </div>
        </div>
      )}

      {tab === "github" && (
        <div>
          <p className="muted">
            Search public GitHub repositories — no login needed. Opening a repository,
            starring it, or pushing your own code needs your own GitHub account.
          </p>
          <div className="row">
            <input value={query} onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchGitHub()}
              placeholder="Search repositories, e.g. machine learning" style={{ flex: 1 }} />
            <button className="btn" onClick={searchGitHub}>Search GitHub</button>
          </div>
          {ghMsg && <div className="notice">{ghMsg}</div>}
          <div className="grid wide">
            {repos.map((r) => (
              <div key={r.id} className="card">
                <h3>{r.full_name}</h3>
                <p>{r.description || "No description."}</p>
                <div>
                  <span className="tag">⭐ {r.stargazers_count}</span>
                  {r.language && <span className="tag">{r.language}</span>}
                </div>
                <a className="btn small" href={r.html_url} target="_blank" rel="noreferrer"
                  style={{ display: "inline-block", textDecoration: "none" }}>
                  Open on GitHub ↗
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
