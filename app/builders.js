"use client";
import { useState } from "react";
import { downloadFile, esc, titleCase } from "./lib";

function pickTheme(prompt) {
  const p = prompt.toLowerCase();
  if (/(food|restaurant|bakery|cafe|pizza|kitchen)/.test(p)) return ["#ff8a3d", "#ff4f6d", "🍽️"];
  if (/(nature|garden|farm|plant|green|eco)/.test(p)) return ["#2dffb3", "#22c8ff", "🌿"];
  if (/(fashion|cloth|style|beauty|salon)/.test(p)) return ["#ff4fd8", "#9b5cff", "✨"];
  if (/(school|learn|course|education|class|study)/.test(p)) return ["#22c8ff", "#2dffb3", "🎓"];
  if (/(gym|fitness|sport|health)/.test(p)) return ["#ffc857", "#ff4f6d", "💪"];
  return ["#22c8ff", "#9b5cff", "🚀"];
}

function guessTitle(prompt, fallback) {
  const clean = prompt.replace(/^(make|create|build|a|an|the)\s+/gi, "").trim();
  const words = clean.split(/\s+/).slice(0, 5).join(" ");
  return titleCase(words) || fallback;
}

export function generateWebsite(prompt, type) {
  const title = guessTitle(prompt, "My Website");
  const [c1, c2, icon] = pickTheme(prompt + " " + type);
  const desc = esc(prompt.trim() || "Welcome to our website.");
  const cardsByType = {
    "Landing Page": [
      ["⚡ Fast and Simple", "Get started in minutes with a clean, friendly experience."],
      ["🎯 Made For You", "Everything is designed around what visitors actually need."],
      ["🤝 Trusted Support", "Real people ready to help you at every step."],
    ],
    Business: [
      ["🏢 Our Services", "Professional services delivered on time, every time."],
      ["⭐ Why Choose Us", "Quality work, honest pricing and happy customers."],
      ["📞 Contact Us", "Call or message us today for a free quote."],
    ],
    "E-commerce": [
      ["🛍️ Best Sellers", "Our most loved products, ready to order today."],
      ["🚚 Fast Delivery", "Quick and safe delivery to your doorstep."],
      ["💳 Easy Payment", "Pay by card, UPI or cash on delivery."],
    ],
    Educational: [
      ["📚 Courses", "Step-by-step lessons for every level, from beginner to advanced."],
      ["👩‍🏫 Expert Teachers", "Learn from friendly teachers who explain clearly."],
      ["🏆 Certificates", "Earn a certificate when you finish your course."],
    ],
    Custom: [
      ["🌟 Highlights", "The best things about this website, in one place."],
      ["🧭 Explore", "Browse sections and find exactly what you need."],
      ["💬 Get In Touch", "Questions? Send us a message any time."],
    ],
  };
  const cards = (cardsByType[type] || cardsByType.Custom)
    .map(([t, b]) => `<div class="card"><h3>${t}</h3><p>${b}</p></div>`)
    .join("");
  const shop = type === "E-commerce"
    ? `<section><h2>Featured Products</h2><div class="grid">
        ${[["Product One", "₹499"], ["Product Two", "₹799"], ["Product Three", "₹1,299"], ["Product Four", "₹999"]]
          .map(([n, p]) => `<div class="card"><div class="thumb">🛒</div><h3>${n}</h3><p class="price">${p}</p><button onclick="addCart('${n}')">Add to Cart</button></div>`)
          .join("")}
      </div><p id="cart">Cart: 0 items</p></section>
      <script>var cart=0;function addCart(n){cart++;document.getElementById('cart').textContent='Cart: '+cart+' items (last added: '+n+')';}</script>`
    : "";
  const courses = type === "Educational"
    ? `<section><h2>Popular Courses</h2><div class="grid">
        ${[["Beginner Course", "4 weeks"], ["Intermediate Course", "8 weeks"], ["Advanced Course", "12 weeks"]]
          .map(([n, d]) => `<div class="card"><h3>${n}</h3><p>Duration: ${d}</p><button onclick="alert('Enrolled in ${n}!')">Enrol Now</button></div>`)
          .join("")}
      </div></section>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
  *{box-sizing:border-box} body{margin:0;font-family:system-ui,sans-serif;background:#070b22;color:#eef2ff}
  header{display:flex;justify-content:space-between;align-items:center;padding:18px 6vw;position:sticky;top:0;background:rgba(7,11,34,.9)}
  .logo{font-weight:900;font-size:22px} nav a{color:#bcd0ff;margin-left:20px;text-decoration:none}
  .hero{text-align:center;padding:80px 6vw;background:linear-gradient(130deg,${c1}33,${c2}44)}
  .hero h1{font-size:clamp(36px,7vw,68px);margin:10px 0}
  .hero p{color:#bcd0ff;font-size:19px;max-width:680px;margin:0 auto 26px}
  button{background:linear-gradient(120deg,${c1},${c2});color:#fff;border:0;padding:13px 28px;border-radius:999px;font-weight:800;cursor:pointer}
  section{padding:56px 6vw} h2{font-size:32px;text-align:center}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;margin-top:26px}
  .card{background:#101842;border:1px solid #2a3a8f;border-radius:18px;padding:24px}
  .card p{color:#aebfff;line-height:1.6} .thumb{font-size:52px} .price{font-size:22px;font-weight:900;color:${c1}}
  form{max-width:520px;margin:24px auto;display:grid;gap:12px}
  input,textarea{padding:13px;border-radius:12px;border:1px solid #2a3a8f;background:#0a1030;color:#fff;font:inherit}
  footer{text-align:center;padding:30px;color:#8fa3e8;border-top:1px solid #22306e}
</style>
</head>
<body>
<header>
  <div class="logo">${icon} ${esc(title)}</div>
  <nav><a href="#home">Home</a><a href="#features">Features</a><a href="#contact">Contact</a></nav>
</header>
<div class="hero" id="home">
  <div style="font-size:64px">${icon}</div>
  <h1>${esc(title)}</h1>
  <p>${desc}</p>
  <button onclick="document.getElementById('contact').scrollIntoView({behavior:'smooth'})">Get Started</button>
</div>
<section id="features">
  <h2>Why People Love Us</h2>
  <div class="grid">${cards}</div>
</section>
${shop}
${courses}
<section id="contact">
  <h2>Contact Us</h2>
  <form onsubmit="event.preventDefault();alert('Thank you! Your message has been noted.');this.reset();">
    <input required placeholder="Your name">
    <input required type="email" placeholder="Your email">
    <textarea required placeholder="Your message" rows="4"></textarea>
    <button type="submit">Send Message</button>
  </form>
</section>
<footer>© ${new Date().getFullYear()} ${esc(title)} · Made with NEXORA Website Builder</footer>
</body>
</html>`;
}

const APP_STYLE = `
  *{box-sizing:border-box} body{margin:0;font-family:system-ui,sans-serif;background:#070b22;color:#eef2ff;padding:24px}
  h1{margin:0 0 6px} p{color:#aebfff}
  input,select{padding:11px;border-radius:11px;border:1px solid #2a3a8f;background:#0a1030;color:#fff;font:inherit}
  button{background:linear-gradient(120deg,#22c8ff,#9b5cff);color:#fff;border:0;padding:11px 20px;border-radius:999px;font-weight:800;cursor:pointer}
  .row{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}
  table{width:100%;border-collapse:collapse;margin-top:14px}
  th,td{border-bottom:1px solid #22306e;padding:10px;text-align:left}
  .card{background:#101842;border:1px solid #2a3a8f;border-radius:18px;padding:20px;margin:14px 0}
  .big{font-size:34px;font-weight:900}
`;

export function generateSoftware(prompt, type) {
  const title = guessTitle(prompt, type);
  if (type === "Calculator") {
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><style>${APP_STYLE}
.display{background:#0a1030;border:1px solid #2a3a8f;border-radius:16px;padding:20px;font-size:36px;text-align:right;min-height:84px;word-break:break-all}
.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px;max-width:420px}
.keys button{padding:18px;font-size:20px;border-radius:14px}
.wrap{max-width:460px;margin:0 auto}</style></head><body>
<div class="wrap"><h1>🧮 ${esc(title)}</h1><p>${esc(prompt)}</p>
<div class="display" id="d">0</div>
<div class="keys" id="keys"></div></div>
<script>
var expr='';
var labels=['C','(',')','/','7','8','9','*','4','5','6','-','1','2','3','+','0','.','⌫','='];
var box=document.getElementById('keys');
labels.forEach(function(l){
  var b=document.createElement('button'); b.textContent=l;
  b.onclick=function(){
    if(l==='C') expr='';
    else if(l==='⌫') expr=expr.slice(0,-1);
    else if(l==='='){ try{ expr=String(Function('return ('+expr+')')()); }catch(e){ expr='Error'; } }
    else expr+=l;
    document.getElementById('d').textContent=expr||'0';
  };
  box.appendChild(b);
});
</script></body></html>`;
  }
  if (type === "Student Management") {
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><style>${APP_STYLE}</style></head><body>
<h1>🎓 ${esc(title)}</h1><p>${esc(prompt)}</p>
<div class="row">
  <input id="name" placeholder="Student name">
  <input id="cls" placeholder="Class">
  <input id="marks" type="number" placeholder="Marks">
  <button onclick="add()">Add Student</button>
</div>
<div class="card"><span class="big" id="count">0</span> students · Average marks: <b id="avg">0</b></div>
<table><thead><tr><th>Name</th><th>Class</th><th>Marks</th><th></th></tr></thead><tbody id="rows"></tbody></table>
<script>
var students=[];
try{ students=JSON.parse(localStorage.getItem('students')||'[]'); }catch(e){}
function render(){
  var tb=document.getElementById('rows'); tb.innerHTML='';
  students.forEach(function(s,i){
    var tr=document.createElement('tr');
    tr.innerHTML='<td>'+s.name+'</td><td>'+s.cls+'</td><td>'+s.marks+'</td>';
    var td=document.createElement('td');
    var b=document.createElement('button'); b.textContent='Delete';
    b.onclick=function(){ students.splice(i,1); render(); };
    td.appendChild(b); tr.appendChild(td); tb.appendChild(tr);
  });
  document.getElementById('count').textContent=students.length;
  var avg=students.length?students.reduce(function(a,s){return a+Number(s.marks||0);},0)/students.length:0;
  document.getElementById('avg').textContent=avg.toFixed(1);
  try{ localStorage.setItem('students',JSON.stringify(students)); }catch(e){}
}
function add(){
  var n=document.getElementById('name').value.trim();
  if(!n){ alert('Enter a student name'); return; }
  students.push({name:n,cls:document.getElementById('cls').value,marks:document.getElementById('marks').value});
  document.getElementById('name').value='';document.getElementById('cls').value='';document.getElementById('marks').value='';
  render();
}
render();
</script></body></html>`;
  }
  if (type === "Business Tool") {
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><style>${APP_STYLE}</style></head><body>
<h1>🧾 ${esc(title)}</h1><p>${esc(prompt)}</p>
<div class="row">
  <input id="item" placeholder="Item name">
  <input id="qty" type="number" placeholder="Qty" value="1">
  <input id="price" type="number" placeholder="Price ₹">
  <button onclick="add()">Add Item</button>
</div>
<table><thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th><th></th></tr></thead><tbody id="rows"></tbody></table>
<div class="card">Subtotal: <b id="sub">₹0</b><br>GST (18%): <b id="gst">₹0</b><br><span class="big" id="total">₹0</span></div>
<button onclick="window.print()">Print Bill</button>
<script>
var items=[];
function render(){
  var tb=document.getElementById('rows'); tb.innerHTML=''; var sub=0;
  items.forEach(function(it,i){
    var amt=it.qty*it.price; sub+=amt;
    var tr=document.createElement('tr');
    tr.innerHTML='<td>'+it.item+'</td><td>'+it.qty+'</td><td>₹'+it.price+'</td><td>₹'+amt+'</td>';
    var td=document.createElement('td');
    var b=document.createElement('button'); b.textContent='Remove';
    b.onclick=function(){ items.splice(i,1); render(); };
    td.appendChild(b); tr.appendChild(td); tb.appendChild(tr);
  });
  document.getElementById('sub').textContent='₹'+sub.toFixed(2);
  document.getElementById('gst').textContent='₹'+(sub*0.18).toFixed(2);
  document.getElementById('total').textContent='₹'+(sub*1.18).toFixed(2);
}
function add(){
  var n=document.getElementById('item').value.trim();
  if(!n){ alert('Enter an item name'); return; }
  items.push({item:n,qty:Number(document.getElementById('qty').value||1),price:Number(document.getElementById('price').value||0)});
  document.getElementById('item').value='';document.getElementById('price').value='';
  render();
}
render();
</script></body></html>`;
  }
  // Custom web app: task manager named from the prompt
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><style>${APP_STYLE}
.done{text-decoration:line-through;opacity:.55}</style></head><body>
<h1>🛠️ ${esc(title)}</h1><p>${esc(prompt)}</p>
<div class="row">
  <input id="task" placeholder="Add a new task or note…" style="flex:1" onkeydown="if(event.key==='Enter')add()">
  <button onclick="add()">Add</button>
</div>
<div class="card"><span class="big" id="left">0</span> tasks remaining</div>
<div id="list"></div>
<script>
var tasks=[];
try{ tasks=JSON.parse(localStorage.getItem('tasks')||'[]'); }catch(e){}
function render(){
  var box=document.getElementById('list'); box.innerHTML='';
  tasks.forEach(function(t,i){
    var div=document.createElement('div'); div.className='card row';
    div.style.justifyContent='space-between';
    var span=document.createElement('span'); span.textContent=t.text;
    if(t.done) span.className='done';
    var btns=document.createElement('span');
    var done=document.createElement('button'); done.textContent=t.done?'Undo':'Done';
    done.onclick=function(){ t.done=!t.done; render(); };
    var del=document.createElement('button'); del.textContent='Delete'; del.style.marginLeft='8px';
    del.onclick=function(){ tasks.splice(i,1); render(); };
    btns.appendChild(done); btns.appendChild(del);
    div.appendChild(span); div.appendChild(btns); box.appendChild(div);
  });
  document.getElementById('left').textContent=tasks.filter(function(t){return !t.done;}).length;
  try{ localStorage.setItem('tasks',JSON.stringify(tasks)); }catch(e){}
}
function add(){
  var v=document.getElementById('task').value.trim();
  if(!v) return;
  tasks.push({text:v,done:false});
  document.getElementById('task').value='';
  render();
}
render();
</script></body></html>`;
}

export function WebsiteBuilder({ saveProject, recordDownload }) {
  const types = ["Landing Page", "Business", "E-commerce", "Educational", "Custom"];
  const [prompt, setPrompt] = useState("A bakery website with fresh cakes and online ordering");
  const [type, setType] = useState("Business");
  const [html, setHtml] = useState("");
  const [showCode, setShowCode] = useState(false);

  function generate() { setHtml(generateWebsite(prompt, type)); }
  return (
    <div>
      <div className="two">
        <div className="panel" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>Describe your website</h3>
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3}
            placeholder="Example: A coaching institute website with courses and admission form" />
          <label>Website type</label>
          <div className="chips">
            {types.map((t) => (
              <button key={t} className={"chip" + (type === t ? " active" : "")} onClick={() => setType(t)}>{t}</button>
            ))}
          </div>
          <button className="btn" onClick={generate}>✨ Generate website</button>
          {html && (
            <div className="row" style={{ marginTop: 14 }}>
              <button className="btn ghost" onClick={() => { downloadFile("nexora-website.html", html); recordDownload("nexora-website.html"); }}>
                Download .html
              </button>
              <button className="btn ghost" onClick={() => saveProject("Website: " + guessTitle(prompt, type), html)}>
                Save project
              </button>
              <button className="btn ghost" onClick={() => setShowCode(!showCode)}>
                {showCode ? "Hide code" : "View code"}
              </button>
            </div>
          )}
          <p className="muted small">
            The generated file is a complete standalone website. Open it in any browser,
            or upload it to GitHub Pages, Netlify or Vercel to publish it.
          </p>
        </div>
        <div>
          {html
            ? <iframe className="preview" title="Website preview" srcDoc={html} sandbox="allow-scripts allow-modals" />
            : <div className="panel" style={{ margin: 0, textAlign: "center", padding: 60 }}>
                <div style={{ fontSize: 54 }}>🌐</div>
                <p className="muted">Your live website preview will appear here.</p>
              </div>}
        </div>
      </div>
      {html && showCode && (
        <div className="panel">
          <h3 style={{ marginTop: 0 }}>Generated code</h3>
          <textarea readOnly value={html} rows={16} style={{ fontFamily: "monospace" }} />
        </div>
      )}
    </div>
  );
}

export function SoftwareBuilder({ saveProject, recordDownload }) {
  const types = ["Calculator", "Student Management", "Business Tool", "Custom Web App"];
  const [prompt, setPrompt] = useState("A bill maker for a small shop with GST");
  const [type, setType] = useState("Business Tool");
  const [html, setHtml] = useState("");
  const [showCode, setShowCode] = useState(false);

  function generate() { setHtml(generateSoftware(prompt, type)); }
  return (
    <div>
      <div className="two">
        <div className="panel" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>Describe your software</h3>
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3}
            placeholder="Example: Student marks manager for my class" />
          <label>Software type</label>
          <div className="chips">
            {types.map((t) => (
              <button key={t} className={"chip" + (type === t ? " active" : "")} onClick={() => setType(t)}>{t}</button>
            ))}
          </div>
          <button className="btn" onClick={generate}>✨ Generate app</button>
          {html && (
            <div className="row" style={{ marginTop: 14 }}>
              <button className="btn ghost" onClick={() => { downloadFile("nexora-app.html", html); recordDownload("nexora-app.html"); }}>
                Download app (.html)
              </button>
              <button className="btn ghost" onClick={() => saveProject("App: " + guessTitle(prompt, type), html)}>
                Save project
              </button>
              <button className="btn ghost" onClick={() => setShowCode(!showCode)}>
                {showCode ? "Hide code" : "View code"}
              </button>
            </div>
          )}
          <div className="notice">
            <b>Desktop / Android:</b> the generated web app runs anywhere in a browser.
            To package it as a Windows or Android app, wrap the same HTML with
            Electron (desktop) or Capacitor (Android) — both are free and open source.
          </div>
        </div>
        <div>
          {html
            ? <iframe className="preview" title="App preview" srcDoc={html} sandbox="allow-scripts allow-modals allow-same-origin" />
            : <div className="panel" style={{ margin: 0, textAlign: "center", padding: 60 }}>
                <div style={{ fontSize: 54 }}>🛠️</div>
                <p className="muted">Your working app preview will appear here. Try it live before downloading.</p>
              </div>}
        </div>
      </div>
      {html && showCode && (
        <div className="panel">
          <h3 style={{ marginTop: 0 }}>Generated code</h3>
          <textarea readOnly value={html} rows={16} style={{ fontFamily: "monospace" }} />
        </div>
      )}
    </div>
  );
}
