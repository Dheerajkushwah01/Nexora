"use client";
import { useEffect, useRef, useState } from "react";
import { load, save } from "./lib";

/* ---------------- Cyber Snake ---------------- */
export function Snake() {
  const ref = useRef(null);
  const state = useRef(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => load("best-snake", 0));
  const [running, setRunning] = useState(false);
  const [over, setOver] = useState(false);

  function reset() {
    state.current = {
      snake: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
      dir: { x: 1, y: 0 }, food: { x: 15, y: 8 }, score: 0,
    };
    setScore(0); setOver(false);
  }
  useEffect(() => { reset(); draw(); }, []);

  function draw() {
    const c = ref.current; if (!c || !state.current) return;
    const ctx = c.getContext("2d"); const cell = c.width / 20; const s = state.current;
    ctx.fillStyle = "#060b24"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "rgba(90,130,255,.12)";
    for (let i = 0; i <= 20; i++) {
      ctx.beginPath(); ctx.moveTo(i * cell, 0); ctx.lineTo(i * cell, c.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * cell); ctx.lineTo(c.width, i * cell); ctx.stroke();
    }
    ctx.fillStyle = "#ff4fd8";
    ctx.beginPath();
    ctx.arc(s.food.x * cell + cell / 2, s.food.y * cell + cell / 2, cell / 2.4, 0, 7);
    ctx.fill();
    s.snake.forEach((p, i) => {
      ctx.fillStyle = i === 0 ? "#2dffb3" : "#22c8ff";
      ctx.fillRect(p.x * cell + 2, p.y * cell + 2, cell - 4, cell - 4);
    });
  }

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const s = state.current;
      const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };
      if (head.x < 0 || head.y < 0 || head.x >= 20 || head.y >= 20 ||
          s.snake.some((p) => p.x === head.x && p.y === head.y)) {
        setRunning(false); setOver(true);
        if (s.score > best) { setBest(s.score); save("best-snake", s.score); }
        return;
      }
      s.snake.unshift(head);
      if (head.x === s.food.x && head.y === s.food.y) {
        s.score += 10; setScore(s.score);
        s.food = { x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 20) };
      } else s.snake.pop();
      draw();
    }, 130);
    return () => clearInterval(id);
  }, [running, best]);

  function turn(x, y) {
    const s = state.current;
    if (s.dir.x === -x && s.dir.y === -y) return;
    s.dir = { x, y };
  }
  useEffect(() => {
    const onKey = (e) => {
      const k = e.key.toLowerCase();
      if (k === "arrowup" || k === "w") turn(0, -1);
      if (k === "arrowdown" || k === "s") turn(0, 1);
      if (k === "arrowleft" || k === "a") turn(-1, 0);
      if (k === "arrowright" || k === "d") turn(1, 0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <div className="row between"><b>Score: {score}</b><span className="muted">Best: {best}</span></div>
      <canvas ref={ref} className="game" width={420} height={420} />
      {over && <div className="notice">Game over! Final score {score}. Press Start to play again.</div>}
      <div className="row" style={{ justifyContent: "center" }}>
        <button className="btn" onClick={() => { if (over) reset(); setRunning(!running); draw(); }}>
          {running ? "Pause" : "Start"}
        </button>
        <button className="btn ghost" onClick={() => { reset(); setRunning(false); draw(); }}>Reset</button>
      </div>
      <div className="pad">
        <span /><button onClick={() => turn(0, -1)}>↑</button><span />
        <button onClick={() => turn(-1, 0)}>←</button>
        <button onClick={() => turn(0, 1)}>↓</button>
        <button onClick={() => turn(1, 0)}>→</button>
      </div>
      <p className="muted small" style={{ textAlign: "center" }}>Use arrow keys, WASD, or the touch pad.</p>
    </div>
  );
}

/* ---------------- Neon Lane Racer ---------------- */
export function Racer() {
  const ref = useRef(null);
  const st = useRef({ lane: 1, cars: [], speed: 4, score: 0, tick: 0 });
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);
  const [over, setOver] = useState(false);

  function draw() {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); const s = st.current;
    const laneW = c.width / 3;
    ctx.fillStyle = "#070d2b"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "rgba(34,200,255,.5)"; ctx.lineWidth = 3;
    for (let i = 1; i < 3; i++) {
      ctx.setLineDash([26, 22]);
      ctx.beginPath(); ctx.moveTo(i * laneW, 0); ctx.lineTo(i * laneW, c.height); ctx.stroke();
    }
    ctx.setLineDash([]);
    const car = (lane, y, color) => {
      const x = lane * laneW + laneW / 2 - 30;
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.roundRect(x, y, 60, 96, 16); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.85)";
      ctx.fillRect(x + 10, y + 18, 40, 26);
      ctx.fillStyle = "#111";
      [[x - 6, y + 12], [x + 52, y + 12], [x - 6, y + 66], [x + 52, y + 66]]
        .forEach(([wx, wy]) => ctx.fillRect(wx, wy, 14, 22));
    };
    s.cars.forEach((o) => car(o.lane, o.y, "#ff4f6d"));
    car(s.lane, c.height - 120, "#22c8ff");
  }
  useEffect(() => { draw(); }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const s = st.current; const c = ref.current;
      s.tick++;
      if (s.tick % 46 === 0) s.cars.push({ lane: Math.floor(Math.random() * 3), y: -110 });
      s.cars.forEach((o) => (o.y += s.speed));
      s.cars = s.cars.filter((o) => o.y < c.height + 120);
      s.score += 1; setScore(s.score);
      if (s.tick % 300 === 0) s.speed += 1;
      const hit = s.cars.some((o) => o.lane === s.lane && o.y + 96 > c.height - 120 && o.y < c.height - 24);
      if (hit) { setRunning(false); setOver(true); }
      draw();
    }, 30);
    return () => clearInterval(id);
  }, [running]);

  function move(d) {
    st.current.lane = Math.max(0, Math.min(2, st.current.lane + d));
    draw();
  }
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") move(-1);
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") move(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <div className="row between"><b>Distance score: {score}</b><span className="muted">Dodge the red cars</span></div>
      <canvas ref={ref} className="game" width={420} height={520} style={{ aspectRatio: "420/520" }} />
      {over && <div className="notice">Crash! You scored {score}. Press Start to race again.</div>}
      <div className="row" style={{ justifyContent: "center" }}>
        <button className="btn ghost" onClick={() => move(-1)}>← Left</button>
        <button className="btn" onClick={() => {
          if (over) { st.current = { lane: 1, cars: [], speed: 4, score: 0, tick: 0 }; setScore(0); setOver(false); }
          setRunning(!running);
        }}>{running ? "Pause" : "Start race"}</button>
        <button className="btn ghost" onClick={() => move(1)}>Right →</button>
      </div>
    </div>
  );
}

/* ---------------- Memory Match ---------------- */
const FACES = ["🚀", "🌙", "⭐", "🪐", "👾", "🤖", "🎮", "💎"];
export function Memory() {
  const [cards, setCards] = useState([]);
  const [open, setOpen] = useState([]);
  const [done, setDone] = useState([]);
  const [moves, setMoves] = useState(0);

  function shuffle() {
    const deck = [...FACES, ...FACES]
      .map((f, i) => ({ id: i, face: f }))
      .sort(() => Math.random() - 0.5);
    setCards(deck); setOpen([]); setDone([]); setMoves(0);
  }
  useEffect(shuffle, []);

  function flip(i) {
    if (open.length === 2 || open.includes(i) || done.includes(i)) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length === 2) {
      setMoves(moves + 1);
      if (cards[next[0]].face === cards[next[1]].face) {
        setDone([...done, ...next]); setOpen([]);
      } else setTimeout(() => setOpen([]), 750);
    }
  }
  return (
    <div>
      <div className="row between"><b>Moves: {moves}</b><span className="muted">Pairs found: {done.length / 2} / 8</span></div>
      <div className="memory">
        {cards.map((c, i) => (
          <button key={c.id} onClick={() => flip(i)} aria-label="memory card">
            {open.includes(i) || done.includes(i) ? c.face : "✦"}
          </button>
        ))}
      </div>
      {done.length === 16 && <div className="notice ok">You won in {moves} moves. Excellent memory!</div>}
      <div style={{ textAlign: "center" }}><button className="btn" onClick={shuffle}>New game</button></div>
    </div>
  );
}

/* ---------------- Tic-Tac-Toe ---------------- */
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function winnerOf(b) {
  for (const [a, c, d] of LINES) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  return b.every(Boolean) ? "draw" : null;
}
export function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [msg, setMsg] = useState("You are X. Your move.");
  const [tally, setTally] = useState({ you: 0, cpu: 0, draw: 0 });

  function finish(b) {
    const w = winnerOf(b);
    if (!w) return false;
    if (w === "X") { setMsg("You win! 🎉"); setTally((t) => ({ ...t, you: t.you + 1 })); }
    if (w === "O") { setMsg("Computer wins. Try again!"); setTally((t) => ({ ...t, cpu: t.cpu + 1 })); }
    if (w === "draw") { setMsg("Draw game."); setTally((t) => ({ ...t, draw: t.draw + 1 })); }
    return true;
  }
  function play(i) {
    if (board[i] || winnerOf(board)) return;
    const b = [...board]; b[i] = "X";
    if (finish(b)) { setBoard(b); return; }
    // computer: win if possible, else block, else centre/corner/random
    const find = (mark) => {
      for (const line of LINES) {
        const vals = line.map((j) => b[j]);
        if (vals.filter((v) => v === mark).length === 2 && vals.includes(""))
          return line[vals.indexOf("")];
      }
      return -1;
    };
    let move = find("O");
    if (move < 0) move = find("X");
    if (move < 0 && !b[4]) move = 4;
    if (move < 0) {
      const empty = b.map((v, j) => (v ? -1 : j)).filter((j) => j >= 0);
      move = empty[Math.floor(Math.random() * empty.length)];
    }
    b[move] = "O";
    if (!finish(b)) setMsg("Your move.");
    setBoard(b);
  }
  return (
    <div>
      <div className="row between"><b>{msg}</b>
        <span className="muted">You {tally.you} · Computer {tally.cpu} · Draws {tally.draw}</span></div>
      <div className="board">
        {board.map((v, i) => (
          <button key={i} onClick={() => play(i)} style={{ color: v === "X" ? "var(--blue)" : "var(--pink)" }}>
            {v}
          </button>
        ))}
      </div>
      <div style={{ textAlign: "center" }}>
        <button className="btn" onClick={() => { setBoard(Array(9).fill("")); setMsg("You are X. Your move."); }}>
          New round
        </button>
      </div>
    </div>
  );
}

/* ---------------- Reaction Test ---------------- */
export function Reaction() {
  const [state, setState] = useState("idle"); // idle | waiting | ready | done | early
  const [ms, setMs] = useState(0);
  const [best, setBest] = useState(() => load("best-reaction", 0));
  const timer = useRef(null);
  const startAt = useRef(0);

  function begin() {
    setState("waiting");
    timer.current = setTimeout(() => { setState("ready"); startAt.current = Date.now(); },
      1200 + Math.random() * 2800);
  }
  function click() {
    if (state === "idle" || state === "done" || state === "early") return begin();
    if (state === "waiting") { clearTimeout(timer.current); setState("early"); }
    if (state === "ready") {
      const t = Date.now() - startAt.current;
      setMs(t); setState("done");
      if (!best || t < best) { setBest(t); save("best-reaction", t); }
    }
  }
  const bg = state === "ready" ? "#16c784" : state === "waiting" ? "#c0392b" : "var(--card2)";
  const text = {
    idle: "Click to start. Wait for green…",
    waiting: "Wait for green…",
    ready: "CLICK NOW!",
    done: `Your time: ${ms} ms. Click to try again.`,
    early: "Too early! Click to retry.",
  }[state];
  return (
    <div>
      <button onClick={click} style={{
        width: "100%", height: 280, borderRadius: 20, border: "1px solid var(--line)",
        background: bg, color: "#fff", fontSize: 26, fontWeight: 800, padding: 20,
      }}>{text}</button>
      <p className="muted" style={{ textAlign: "center" }}>
        {best ? `Your best: ${best} ms. Under 250 ms is very fast.` : "No best time yet."}
      </p>
    </div>
  );
}

/* ---------------- Word Scramble ---------------- */
const WORDS = [
  ["planet", "It orbits a star"], ["rocket", "It flies to space"], ["computer", "You are using one now"],
  ["galaxy", "A huge group of stars"], ["python", "A language and a snake"], ["internet", "The world wide web"],
  ["keyboard", "You type on it"], ["rainbow", "Colours after rain"], ["library", "A house of books"],
  ["elephant", "The largest land animal"],
];
export function WordScramble() {
  const [idx, setIdx] = useState(0);
  const [guess, setGuess] = useState("");
  const [msg, setMsg] = useState("");
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [word, hint] = WORDS[idx % WORDS.length];
  const scrambled = useRef("");
  if (!scrambled.current || scrambled.currentFor !== idx) {
    let s = word;
    while (s === word) s = word.split("").sort(() => Math.random() - 0.5).join("");
    scrambled.current = s; scrambled.currentFor = idx;
  }
  function check() {
    if (guess.trim().toLowerCase() === word) {
      setScore(score + 10); setMsg("Correct! +10 points 🎉");
      setTimeout(() => { setIdx(idx + 1); setGuess(""); setMsg(""); setShowHint(false); }, 900);
    } else setMsg("Not quite. Try again, or use the hint.");
  }
  return (
    <div>
      <div className="row between"><b>Score: {score}</b><span className="muted">Word {idx + 1}</span></div>
      <p style={{ fontSize: 40, letterSpacing: 8, textAlign: "center", fontWeight: 900 }}>
        {scrambled.current.toUpperCase()}
      </p>
      {showHint && <p className="muted" style={{ textAlign: "center" }}>Hint: {hint}</p>}
      <div className="row">
        <input value={guess} onChange={(e) => setGuess(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()} placeholder="Type the word…" style={{ flex: 1 }} />
        <button className="btn" onClick={check}>Check</button>
        <button className="btn ghost" onClick={() => setShowHint(true)}>Hint</button>
        <button className="btn ghost" onClick={() => { setIdx(idx + 1); setGuess(""); setMsg(""); setShowHint(false); }}>Skip</button>
      </div>
      {msg && <div className="notice">{msg}</div>}
    </div>
  );
}

/* ---------------- Quiz ---------------- */
const QUIZ = [
  ["Which planet is called the Red Planet?", ["Venus", "Mars", "Jupiter", "Mercury"], 1],
  ["What is 15 + 27?", ["32", "42", "52", "41"], 1],
  ["Which gas do plants absorb?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"], 2],
  ["How many continents are there on Earth?", ["5", "6", "7", "8"], 2],
  ["Which language runs in web browsers?", ["Python", "JavaScript", "C++", "Java"], 1],
  ["What is the largest ocean?", ["Atlantic", "Indian", "Arctic", "Pacific"], 3],
  ["H2O is the chemical formula of…", ["Salt", "Water", "Oxygen", "Hydrogen"], 1],
  ["Which animal is known as man's best friend?", ["Cat", "Horse", "Dog", "Parrot"], 2],
  ["How many minutes are in 2.5 hours?", ["120", "140", "150", "160"], 2],
  ["Which instrument measures temperature?", ["Barometer", "Thermometer", "Speedometer", "Altimeter"], 1],
];
export function Quiz() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(-1);
  const done = i >= QUIZ.length;
  function pick(j) {
    if (picked >= 0) return;
    setPicked(j);
    if (j === QUIZ[i][2]) setScore(score + 1);
    setTimeout(() => { setI(i + 1); setPicked(-1); }, 950);
  }
  if (done)
    return (
      <div style={{ textAlign: "center" }}>
        <p className="stat">{score} / {QUIZ.length}</p>
        <p>{score >= 8 ? "🏆 Galaxy badge earned. Brilliant!" : score >= 5 ? "Good effort. Play again to reach 8." : "Keep practising, you will get there."}</p>
        <button className="btn" onClick={() => { setI(0); setScore(0); }}>Play again</button>
      </div>
    );
  const [q, opts, ans] = QUIZ[i];
  return (
    <div>
      <div className="row between"><b>Question {i + 1} of {QUIZ.length}</b><span className="muted">Score {score}</span></div>
      <h3 style={{ fontSize: 22 }}>{q}</h3>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))" }}>
        {opts.map((o, j) => (
          <button key={j} className="btn ghost" onClick={() => pick(j)}
            style={picked >= 0 ? {
              background: j === ans ? "#16c784" : j === picked ? "#c0392b" : undefined,
              color: j === ans || j === picked ? "#fff" : undefined,
            } : undefined}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Number Hunter ---------------- */
export function NumberHunter() {
  const [secret, setSecret] = useState(() => 1 + Math.floor(Math.random() * 100));
  const [guess, setGuess] = useState("");
  const [tries, setTries] = useState(0);
  const [msg, setMsg] = useState("I picked a number between 1 and 100.");
  function check() {
    const g = parseInt(guess, 10);
    if (!g || g < 1 || g > 100) return setMsg("Enter a number between 1 and 100.");
    const t = tries + 1; setTries(t);
    if (g === secret) setMsg(`🎉 Correct! You found ${secret} in ${t} tries.`);
    else setMsg(g < secret ? "Too low — go higher ↑" : "Too high — go lower ↓");
    setGuess("");
  }
  return (
    <div>
      <p className="muted">Tries: {tries}</p>
      <div className="row">
        <input type="number" value={guess} onChange={(e) => setGuess(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()} placeholder="Your guess" style={{ flex: 1 }} />
        <button className="btn" onClick={check}>Guess</button>
        <button className="btn ghost" onClick={() => {
          setSecret(1 + Math.floor(Math.random() * 100)); setTries(0);
          setMsg("New number picked. Good luck!");
        }}>New game</button>
      </div>
      <div className="notice">{msg}</div>
    </div>
  );
}

export const GAME_COMPONENTS = {
  snake: Snake, racer: Racer, memory: Memory, tictactoe: TicTacToe,
  reaction: Reaction, word: WordScramble, quiz: Quiz, number: NumberHunter,
};
