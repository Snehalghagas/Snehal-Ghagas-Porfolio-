import { useState, useEffect, useRef } from "react";

/* ─── Palette ─────────────────────────────────── */
const P = {
  amaranth: "#933B5B",
  thulian:  "#B5728A",
  brook:    "#AABAAE",
  chalk:    "#E3D6BF",
  olive:    "#9F9679",
  bg:       "#180F14",
  bgMid:    "#231220",
  bgCard:   "#2C1A22",
  text:     "#EDE0CC",
  muted:    "#A8907A",
  gold:     "#D4A843",
  goldLight:"#FFE082",
  garden:   "#447A5F",
  gardenLight: "#6AAF8A",
  gardenDark:  "#2D5240",
};

const NAV = ["About","Experience","Projects","Skills","Contact"];

const EXPERIENCE = [
  { year:"Sep 2023", title:"KJSCE Insignia",           role:"Member",          period:"Sep 2023 – Mar 2024", icon:"✦" },
  { year:"Jun 2024", title:"Marin Robotics Team",       role:"Intern",          period:"Jun 2024 – Jul 2025", icon:"⚙" },
  { year:"Dec 2024", title:"Somaiya Debating Society",  role:"Creative Head",   period:"Dec 2024 – Sep 2025", icon:"❦" },
  { year:"Feb 2025", title:"Cyber Security Internship", role:"Security Intern", period:"Feb 2025 – Jul 2025", icon:"⚔" },
  { year:"Sep 2025", title:"Somaiya Debating Society",  role:"Council Head",    period:"Sep 2025 – Present",  icon:"♛" },
  { year:"Dec 2025", title:"Celeris Ventures",          role:"Web Developer",   period:"Dec 2025 – Present",  icon:"◈" },
];

const PROJECTS = [
  { title:"Phishing Detection & Malware Response", tag:"Cybersecurity · Blockchain", img:"https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=700&q=80", accent:"#B5728A", points:["AI-based URL detection via VirusTotal API","Proxy-integrated private blockchain (IPFS + PoA)","Automated malware-infected site cloning","Finalist — Union Bank Ideathon"] },
  { title:"Health Tracking App", tag:"Full Stack · React · MongoDB", img:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&q=80", accent:"#AABAAE", points:["BMI calculator with custom health insights","Daily activity, sleep, water & food logging","Responsive real-time dashboard","Secure REST APIs — Node.js + MongoDB"] },
  { title:"Smart Farming Assistant", tag:"Full Stack · Gemini API · React", img:"https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=700&q=80", accent:"#9F9679", points:["Yield prediction for Odisha farmers","Google Weather Prediction Model","District-specific crop recommendations","Gemini API-powered AI chatbot"] },
  { title:"BookMyShow Clone", tag:"UI/UX · Figma", img:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=700&q=80", accent:"#E3D6BF", points:["Full booking-flow prototype in Figma","Movie discovery + seat-selection screens","Consistent visual hierarchy & typography","User-centric interaction patterns"] },
  { title:"Cyber Sec Awareness App", tag:"Full Stack · Security", img:"https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=700&q=80", accent:"#933B5B", points:["Real-time phishing URL detection tool","Community experience-sharing feed","Threat flagging & user notifications","Awareness hub for cyber best practices"] },
];

const SKILLS = [
  {
    cat: "Frontend",
    icon: "◈",
    items: ["HTML5", "CSS3", "JavaScript", "React.js"],
  },
  {
    cat: "Backend",
    icon: "⚙",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
  },
  {
    cat: "Databases",
    icon: "❋",
    items: ["PostgreSQL", "MongoDB"],
  },
  {
    cat: "Cloud & Deployment",
    icon: "✦",
    items: ["Vercel", "Netlify", "AWS", "Firebase", "Supabase"],
  },
  {
    cat: "AI / ML",
    icon: "✧",
    items: ["TensorFlow", "Scikit-learn", "OpenCV", "Pandas", "NumPy", "NLP", "Streamlit"],
  },
  {
    cat: "Data & Analytics",
    icon: "◉",
    items: ["Data Preprocessing", "Matplotlib", "Power BI"],
  },
  {
    cat: "UI / UX",
    icon: "❦",
    items: ["Figma", "Canva", "Sketch", "InVision"],
  },
  {
    cat: "Cybersecurity",
    icon: "⚔",
    items: ["Kali Linux", "Metasploit", "Wireshark", "Nmap", "Burp Suite", "John the Ripper"],
  },
];

function useInView(thr = 0.15) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: thr });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, vis];
}

/* ─── Fixed Flower ───────────────────────────── */
function Flower({ size = 20, petalColor = "#B5728A", centerColor = "#FFE082", glow = false }) {
  const cx = size / 2;
  const cy = size / 2;
  const petalLen = size * 0.38;
  const petalW = size * 0.14;
  const petalH = size * 0.22;
  const centerR = size * 0.16;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ filter: glow ? `drop-shadow(0 0 6px ${petalColor})` : "none", transition: "filter 0.3s", flexShrink: 0 }}>
      {[0,72,144,216,288].map(a => {
        const rad = a * Math.PI / 180;
        const px = cx + Math.cos(rad) * petalLen;
        const py = cy + Math.sin(rad) * petalLen;
        return <ellipse key={a} cx={px} cy={py} rx={petalW} ry={petalH} fill={petalColor} opacity="0.92" transform={`rotate(${a},${px},${py})`} />;
      })}
      <circle cx={cx} cy={cy} r={centerR} fill={centerColor} />
    </svg>
  );
}

/* ─── Street Lamp ───────────────────────────── */
function StreetLamp({ flip = false }) {
  const s = flip ? { transform: "scaleX(-1)" } : {};
  return (
    <div style={{ ...s, display: "inline-block" }}>
      <svg width="80" height="240" viewBox="0 0 80 240" fill="none">
        <rect x="37" y="72" width="7" height="165" rx="3.5" fill="#3D2010" />
        <rect x="38" y="72" width="2.5" height="165" rx="1.5" fill="#5E3522" opacity="0.45" />
        <rect x="35" y="140" width="11" height="4" rx="2" fill="#4A2A14" />
        <rect x="35" y="170" width="11" height="4" rx="2" fill="#4A2A14" />
        <path d="M40 78 Q40 46 18 40" stroke="#3D2010" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M40 78 Q40 46 18 40" stroke="#6B3C1A" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
        <ellipse cx="16" cy="40" rx="13" ry="5.5" fill="#3D2010" />
        <path d="M7 40 Q9 54 16 56 Q23 54 25 40 Z" fill="#2E1A0E" />
        <path d="M9 40 Q11 52 16 54 Q21 52 23 40 Z" fill="#4A2A14" opacity="0.5" />
        <ellipse cx="16" cy="54" rx="7" ry="3.5" fill="#FFE082" opacity="0.9" />
        <ellipse cx="16" cy="54" rx="4" ry="2" fill="#FFFDE7" opacity="0.7" />
        <defs>
          <radialGradient id="lc1" cx="50%" cy="10%" r="90%">
            <stop offset="0%" stopColor="#FFE082" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F9A825" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="16" cy="60" rx="34" ry="52" fill="url(#lc1)" />
        <rect x="33" y="231" width="15" height="7" rx="3" fill="#3D2010" />
        <rect x="29" y="235" width="23" height="5" rx="2.5" fill="#2C1A22" />
      </svg>
    </div>
  );
}

/* ─── Fairy Tree ─────────────────────────────── */
function FairyTree() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, raf;
    const resize = () => { W = canvas.width = canvas.offsetWidth || 700; H = canvas.height = canvas.offsetHeight || 520; };
    resize();
    const mkPetal = (init = false) => ({ x: W * 0.42 + (-100 + Math.random() * 200), y: init ? Math.random() * H : -12, r: 3 + Math.random() * 5, vx: -0.5 + Math.random(), vy: 0.45 + Math.random() * 0.8, rot: Math.random() * Math.PI * 2, vr: -0.025 + Math.random() * 0.05, op: 0.5 + Math.random() * 0.45, hue: Math.random() < 0.5 ? "#E899B5" : "#C46090", sway: 0.018 + Math.random() * 0.015, st: Math.random() * 100 });
    const mkLeaf = (init = false) => ({ x: W * 0.42 + (-130 + Math.random() * 260), y: init ? Math.random() * H : -12, w: 8 + Math.random() * 9, h: 5 + Math.random() * 5, vx: -0.4 + Math.random() * 0.8, vy: 0.5 + Math.random() * 0.7, rot: Math.random() * Math.PI * 2, vr: -0.02 + Math.random() * 0.04, op: 0.45 + Math.random() * 0.4 });
    const petals = Array.from({ length: 45 }, () => mkPetal(true));
    const leaves = Array.from({ length: 22 }, () => mkLeaf(true));

    function drawTree() {
      const tx = W * 0.42;
      const tg = ctx.createLinearGradient(tx, H, tx, H * 0.28);
      tg.addColorStop(0, "#3D2010"); tg.addColorStop(1, "#5E3522");
      ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(tx - 14, H);
      ctx.bezierCurveTo(tx - 16, H * 0.68, tx - 13, H * 0.50, tx - 10, H * 0.34);
      ctx.bezierCurveTo(tx - 6, H * 0.18, tx - 2, H * 0.12, tx, H * 0.06);
      ctx.bezierCurveTo(tx + 2, H * 0.12, tx + 6, H * 0.18, tx + 10, H * 0.34);
      ctx.bezierCurveTo(tx + 13, H * 0.50, tx + 16, H * 0.68, tx + 14, H);
      ctx.closePath(); ctx.fill();
      [[tx-8,H*0.40,tx-W*0.20,H*0.24],[tx+8,H*0.34,tx+W*0.20,H*0.18],[tx-6,H*0.28,tx-W*0.14,H*0.10],[tx+6,H*0.25,tx+W*0.16,H*0.08],[tx-4,H*0.20,tx-W*0.08,H*0.02]].forEach(([sx,sy,ex,ey]) => { ctx.strokeStyle = "#4A2A14"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ex) / 2 + (-15 + Math.random() * 30), (sy + ey) / 2, ex, ey); ctx.stroke(); });
      [{ x: tx - W * 0.18, y: H * 0.24, r: 72, c: "#7A2850" }, { x: tx + W * 0.16, y: H * 0.16, r: 80, c: "#8C3060" }, { x: tx - W * 0.07, y: H * 0.10, r: 82, c: "#B5728A" }, { x: tx + W * 0.07, y: H * 0.22, r: 68, c: "#7A2850" }, { x: tx - W * 0.12, y: H * 0.04, r: 58, c: "#D47098" }, { x: tx + W * 0.18, y: H * 0.30, r: 55, c: "#933B5B" }, { x: tx, y: H * 0.00, r: 52, c: "#C46090" }].forEach(b => { ctx.save(); ctx.globalAlpha = 0.82; ctx.fillStyle = b.c; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
      [[tx-W*0.19,H*0.19],[tx+W*0.17,H*0.11],[tx-W*0.07,H*0.05],[tx+W*0.07,H*0.17],[tx-W*0.13,H*0.30],[tx+W*0.19,H*0.26],[tx,H*0.18],[tx-W*0.05,H*0.24],[tx+W*0.10,H*0.04]].forEach(([fx, fy]) => { for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; ctx.save(); ctx.globalAlpha = 0.92; ctx.fillStyle = i % 2 === 0 ? "#F4B8CE" : "#FFDCE8"; ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 9, fy + Math.sin(a) * 9, 4.5, 7.5, a, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } ctx.fillStyle = "#FFE082"; ctx.beginPath(); ctx.arc(fx, fy, 4, 0, Math.PI * 2); ctx.fill(); });
      [[tx-W*0.14,H*0.28],[tx+W*0.12,H*0.22],[tx-W*0.03,H*0.32]].forEach(([fx, fy]) => { ctx.fillStyle = "#C0392B"; ctx.beginPath(); ctx.arc(fx, fy, 7, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#8B1A0E"; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = "#2D5016"; ctx.fillRect(fx - 1, fy - 12, 2, 8); });
      [[W*0.04,H*0.96],[W*0.70,H*0.94],[W*0.80,H*0.97],[W*0.88,H*0.95]].forEach(([gx, gy]) => { for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; ctx.save(); ctx.globalAlpha = 0.65; ctx.fillStyle = "#E8A0B8"; ctx.beginPath(); ctx.ellipse(gx + Math.cos(a) * 7, gy + Math.sin(a) * 7, 3.5, 6, a, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } ctx.fillStyle = "#FFEAA7"; ctx.beginPath(); ctx.arc(gx, gy, 3.5, 0, Math.PI * 2); ctx.fill(); });
    }

    function frame() {
      ctx.clearRect(0, 0, W, H); drawTree();
      petals.forEach(p => { p.st += p.sway; p.x += p.vx + Math.sin(p.st) * 0.6; p.y += p.vy; p.rot += p.vr; if (p.y > H + 20) Object.assign(p, mkPetal()); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.op; ctx.fillStyle = p.hue; ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 2.1, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
      leaves.forEach(l => { l.x += l.vx; l.y += l.vy; l.rot += l.vr; if (l.y > H + 20) Object.assign(l, mkLeaf()); ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(l.rot); ctx.globalAlpha = l.op; ctx.fillStyle = "#6E8B5A"; ctx.beginPath(); ctx.ellipse(0, 0, l.w / 2, l.h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
      raf = requestAnimationFrame(frame);
    }
    frame();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

/* ─── Garden Scene for Skills (canvas) ─────── */
function GardenScene() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, raf, t = 0;
    const resize = () => {
      W = canvas.width = canvas.offsetWidth || 1200;
      H = canvas.height = canvas.offsetHeight || 600;
    };
    resize();
    const groundY = () => H * 0.80;
    const butterflies = Array.from({ length: 5 }, (_, i) => {
      const cols = [
        { body:"#7A2850", wing1:"#E899B5", wing2:"#C46090", spot:"#FFD6E8" },
        { body:"#5E3522", wing1:"#D4A843", wing2:"#A0742A", spot:"#FFF3B0" },
        { body:"#1A2D1E", wing1:"#B5728A", wing2:"#933B5B", spot:"#FFDCE8" },
        { body:"#2C1A22", wing1:"#AABAAE", wing2:"#6E8B7A", spot:"#E8F0EC" },
        { body:"#3D2010", wing1:"#E3D6BF", wing2:"#B5A888", spot:"#FFF8EC" },
      ][i];
      return { cx: W * (0.12 + i * 0.19), cy: 60 + Math.random() * (H * 0.38), ax: 60 + Math.random() * 80, ay: 30 + Math.random() * 50, fx: 0.0007 + Math.random() * 0.0005, fy: 0.0013 + Math.random() * 0.0006, phaseX: Math.random() * Math.PI * 2, phaseY: Math.random() * Math.PI * 2, driftX: (Math.random() - 0.5) * 0.12, flapSpeed: 0.18 + Math.random() * 0.08, flapPhase: Math.random() * Math.PI * 2, size: 14 + Math.random() * 8, ...cols };
    });
    const makeRabbit = (startX, dir) => ({ x: startX, dir, speed: 0.9 + Math.random() * 0.6, hopT: Math.random() * Math.PI * 2, legT: Math.random() * Math.PI * 2, pauseFor: 0, pauseTimer: 0 });
    const rabbits = [makeRabbit(W * 0.05, 1), makeRabbit(W * 0.92, -1)];

    function drawTree(tx, ty, h) {
      ctx.fillStyle = "#3D2010"; ctx.beginPath(); ctx.roundRect(tx - 6, ty - h * 0.55, 12, h * 0.58, 4); ctx.fill();
      ctx.fillStyle = "#5E3522"; ctx.fillRect(tx - 2, ty - h * 0.5, 3, h * 0.5);
      [{ r: h * 0.52, yo: 0, c: "#253B2A" }, { r: h * 0.42, yo: -h * 0.2, c: "#2F4834" }, { r: h * 0.32, yo: -h * 0.36, c: "#3A5840" }].forEach(({ r, yo, c }) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(tx, ty - h * 0.48 + yo, r, 0, Math.PI * 2); ctx.fill(); });
      ctx.strokeStyle = "#4A6B52"; ctx.lineWidth = 1; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.arc(tx - h * 0.1, ty - h * 0.7, h * 0.3, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.globalAlpha = 1;
    }

    function drawBush(bx, by, r) {
      [{ ox: -r * 0.55, oy: 0, br: r * 0.68, c: "#2C1A22" }, { ox: r * 0.55, oy: 0, br: r * 0.68, c: "#2C1A22" }, { ox: 0, oy: -r * 0.3, br: r * 0.75, c: "#3A1E2A" }, { ox: -r * 0.3, oy: -r * 0.5, br: r * 0.5, c: "#4A2233" }, { ox: r * 0.3, oy: -r * 0.5, br: r * 0.5, c: "#4A2233" }].forEach(({ ox, oy, br, c }) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(bx + ox, by + oy, br, 0, Math.PI * 2); ctx.fill(); });
      ctx.globalAlpha = 0.1; ctx.strokeStyle = "#B5728A"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(bx - r * 0.15, by - r * 0.55, r * 0.6, Math.PI * 1.1, Math.PI * 1.85); ctx.stroke(); ctx.globalAlpha = 1;
      const flowerColors = ["#E899B5","#B5728A","#FFD700","#933B5B","#FFDCE8"];
      [[bx - r * 0.3, by - r * 0.62], [bx + r * 0.25, by - r * 0.55], [bx, by - r * 0.78]].forEach(([fx, fy], fi) => {
        const fc = flowerColors[fi % flowerColors.length];
        for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2; ctx.fillStyle = fc; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 4, fy + Math.sin(a) * 4, 2.5, 4.5, a, 0, Math.PI * 2); ctx.fill(); }
        ctx.globalAlpha = 1; ctx.fillStyle = "#FFE082"; ctx.beginPath(); ctx.arc(fx, fy, 2.5, 0, Math.PI * 2); ctx.fill();
      });
    }

    function drawGroundFlowers(gx, gy) {
      const palette = ["#E899B5", "#FFDCE8", "#B5728A", "#FFD700", "#933B5B", "#F9C8D8"];
      for (let i = 0; i < 6; i++) {
        const fx = gx + (i - 2.5) * 16; const c = palette[i % palette.length]; const stemH = 18 + (i % 3) * 6;
        ctx.strokeStyle = "#7A5C3A"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(fx, gy); ctx.lineTo(fx, gy - stemH); ctx.stroke();
        for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2; ctx.fillStyle = c; ctx.globalAlpha = 0.92; ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 5, gy - stemH + Math.sin(a) * 5, 3, 6, a, 0, Math.PI * 2); ctx.fill(); }
        ctx.globalAlpha = 1; ctx.fillStyle = "#FFE082"; ctx.beginPath(); ctx.arc(fx, gy - stemH, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawRabbit(rb) {
      const GY = groundY(); const hop = Math.max(0, -Math.sin(rb.hopT) * 18); const legSwing = Math.sin(rb.legT); const s = rb.dir; const x = rb.x; const y = GY - hop;
      ctx.save(); ctx.translate(x, y); ctx.scale(s, 1);
      const fur = "#D8CABB", furShade = "#B8A898", innerEar = "#E899B5", eyeCol = "#1A0A10", noseCol = "#E899B5";
      ctx.globalAlpha = 0.18; ctx.fillStyle = "#000"; ctx.beginPath(); ctx.ellipse(0, 2 + hop * 0.4, 26 - hop * 0.3, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      const hindSwing = legSwing * 12;
      ctx.fillStyle = furShade; ctx.beginPath(); ctx.ellipse(-14 + hindSwing * 0.3, 6, 9, 6, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-8 + hindSwing * 0.5, 10, 11, 4, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(0, 0, 22, 15, -0.12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#EDE4D6"; ctx.beginPath(); ctx.ellipse(4, 2, 12, 9, 0, 0, Math.PI * 2); ctx.fill();
      const frontSwing = -legSwing * 10;
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(14 + frontSwing * 0.4, 7, 7, 4, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(18 + frontSwing * 0.6, 11, 9, 3.5, 0.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(18, -9, 11, 10, 0.15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(13, -24, 4, 13, -0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = innerEar; ctx.beginPath(); ctx.ellipse(13, -24, 2, 9, -0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(19, -25, 4, 13, 0.18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = innerEar; ctx.beginPath(); ctx.ellipse(19, -25, 2, 9, 0.18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = eyeCol; ctx.beginPath(); ctx.arc(24, -11, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(25, -12, 1.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = noseCol; ctx.beginPath(); ctx.arc(28, -7, 2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = furShade; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(28, -5); ctx.quadraticCurveTo(26, -3, 25, -3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(28, -5); ctx.quadraticCurveTo(30, -3, 31, -3); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-21, -3, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#EDE4D6"; ctx.beginPath(); ctx.arc(-20, -4, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawButterfly(b, time) {
      const flapRaw = Math.sin(time * b.flapSpeed + b.flapPhase); const flapOpen = (flapRaw + 1) / 2; const wingSpread = flapOpen * 1.0;
      ctx.save(); ctx.translate(b.x, b.y); const tilt = b.driftX > 0 ? 0.15 : -0.15; ctx.rotate(tilt);
      for (let side = -1; side <= 1; side += 2) {
        ctx.save(); ctx.scale(side * wingSpread, 1);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(b.size * 0.5, -b.size * 1.1, b.size * 1.4, -b.size * 0.8, b.size * 1.3, b.size * 0.15); ctx.bezierCurveTo(b.size * 1.1, b.size * 0.5, b.size * 0.3, b.size * 0.3, 0, 0);
        ctx.fillStyle = b.wing1; ctx.globalAlpha = 0.88; ctx.fill();
        ctx.strokeStyle = b.body; ctx.lineWidth = 0.8; ctx.globalAlpha = 0.35;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(b.size * 0.4, -b.size * 0.5, b.size * 0.9, -b.size * 0.3, b.size * 1.2, b.size * 0.1); ctx.stroke();
        ctx.globalAlpha = 0.55; ctx.fillStyle = b.spot; ctx.beginPath(); ctx.arc(b.size * 0.65, -b.size * 0.45, b.size * 0.18, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.78; ctx.fillStyle = b.wing2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(b.size * 0.4, b.size * 0.5, b.size * 1.1, b.size * 0.9, b.size * 0.9, b.size * 1.3); ctx.bezierCurveTo(b.size * 0.5, b.size * 1.5, b.size * 0.1, b.size * 0.9, 0, 0); ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1; ctx.fillStyle = b.body; ctx.beginPath(); ctx.ellipse(0, 0, 2.2, b.size * 0.55, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = b.body; ctx.lineWidth = 1.2; ctx.globalAlpha = 0.9;
      for (let s = -1; s <= 1; s += 2) { ctx.beginPath(); ctx.moveTo(s * 1.5, -b.size * 0.5); ctx.quadraticCurveTo(s * (b.size * 0.5), -b.size * 1.0, s * (b.size * 0.55), -b.size * 1.15); ctx.stroke(); ctx.fillStyle = b.wing1; ctx.beginPath(); ctx.arc(s * (b.size * 0.55), -b.size * 1.15, 2.5, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }

    function drawGrass(time) {
      const GY = groundY();
      for (let gx = 0; gx < W; gx += 14) {
        const sway = Math.sin(gx * 0.04 + time * 0.012) * 5; const h2 = 16 + (gx % 7) * 2;
        ctx.strokeStyle = "#5C4A38"; ctx.lineWidth = 1.2; ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.moveTo(gx, GY + 2); ctx.quadraticCurveTo(gx + sway, GY - h2 * 0.6, gx + sway * 1.4, GY - h2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function frame() {
      t++;
      ctx.clearRect(0, 0, W, H);
      const GY = groundY();
      const grd = ctx.createLinearGradient(0, GY - 10, 0, H);
      grd.addColorStop(0, "#180F14");
      grd.addColorStop(0.35, "#180F14");
      grd.addColorStop(1, "#180F14");
      ctx.fillStyle = grd; ctx.fillRect(0, GY - 10, W, H - GY + 10);
      drawTree(W * 0.04, GY, H * 0.42); drawTree(W * 0.96, GY, H * 0.40); drawTree(W * 0.16, GY, H * 0.30); drawTree(W * 0.84, GY, H * 0.28);
      drawBush(W * 0.10, GY, 36); drawBush(W * 0.90, GY, 40); drawBush(W * 0.28, GY, 26); drawBush(W * 0.72, GY, 28);
      drawGroundFlowers(W * 0.20, GY); drawGroundFlowers(W * 0.50, GY); drawGroundFlowers(W * 0.80, GY);
      drawGrass(t);
      rabbits.forEach(rb => {
        if (rb.pauseTimer > 0) { rb.pauseTimer--; } else { rb.x += rb.dir * rb.speed; rb.hopT += 0.09; rb.legT += 0.14; if (Math.random() < 0.002) rb.pauseTimer = 40 + Math.floor(Math.random() * 60); if (rb.x > W + 80) rb.x = -80; if (rb.x < -80) rb.x = W + 80; }
        drawRabbit(rb);
      });
      butterflies.forEach(b => {
        b.cx += b.driftX; if (b.cx > W + 100) b.cx = -100; if (b.cx < -100) b.cx = W + 100;
        b.x = b.cx + Math.sin(t * b.fx + b.phaseX) * b.ax; b.y = b.cy + Math.sin(t * b.fy + b.phaseY) * b.ay;
        if (b.y > GY - 40) b.y = GY - 40; if (b.y < 20) b.y = 20;
        drawButterfly(b, t);
      });
      raf = requestAnimationFrame(frame);
    }
    frame();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

/* ─── Vertical Firefly Timeline ─────────────── */
function FireflyTimeline() {
  const containerRef = useRef(null);
  const fireflyRef   = useRef(null);
  const nodeRefs     = useRef([]);
  const [active, setActive]   = useState(0);
  const [fillH, setFillH]     = useState(0);

  useEffect(() => {
    const TRACK_LEFT = 44;
    const update = () => {
      if (!containerRef.current) return;
      const cRect = containerRef.current.getBoundingClientRect();
      const vMid  = window.innerHeight * 0.42;
      let best = 0, bestDist = Infinity;
      nodeRefs.current.forEach((node, i) => {
        if (!node) return;
        const r  = node.getBoundingClientRect();
        const cy = r.top + r.height / 2;
        const d  = Math.abs(cy - vMid);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      setActive(best);
      if (fireflyRef.current && nodeRefs.current[best]) {
        const nr = nodeRefs.current[best].getBoundingClientRect();
        const ny = nr.top + nr.height / 2 - cRect.top - 13;
        fireflyRef.current.style.transform = `translate(${TRACK_LEFT - 13}px, ${ny}px)`;
      }
      if (nodeRefs.current[best] && containerRef.current) {
        const nr = nodeRefs.current[best].getBoundingClientRect();
        const h  = nr.top + nr.height / 2 - cRect.top;
        setFillH(Math.max(0, h));
      }
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const t = setTimeout(update, 200);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); clearTimeout(t); };
  }, []);

  return (
    <div ref={containerRef} style={{ position: "relative", paddingLeft: "5rem" }}>
      <div style={{ position: "absolute", left: 44, top: 20, bottom: 20, width: 3, background: `${P.amaranth}25`, borderRadius: 4, zIndex: 0 }} />
      <div style={{ position: "absolute", left: 44, top: 20, width: 3, height: `${fillH}px`, background: `linear-gradient(180deg, ${P.amaranth}, ${P.thulian} 60%, #F9C8D8)`, borderRadius: 4, zIndex: 1, boxShadow: `0 0 18px ${P.thulian}88`, transition: "height 0.12s linear" }} />
      <div ref={fireflyRef} style={{ position: "absolute", top: 0, left: 0, zIndex: 20, pointerEvents: "none", transition: "transform 0.75s cubic-bezier(0.16,1,0.3,1)" }}>
        <div style={{ width: 26, height: 26, borderRadius: "50%", background: "radial-gradient(circle, #FFFDE7, #FFE082 50%, transparent)", boxShadow: "0 0 18px 10px #FFE08299, 0 0 50px 22px #F9A82544", position: "relative" }}>
          <div style={{ position: "absolute", inset: -8, borderRadius: "50%", border: "1px solid #FFE08244", animation: "glowRing 2s ease-in-out infinite" }} />
          <div style={{ position: "absolute", inset: -16, borderRadius: "50%", border: "1px solid #FFE08222", animation: "glowRing 2s ease-in-out infinite 0.5s" }} />
        </div>
        <div style={{ width: 3, height: 36, background: "linear-gradient(to bottom, #FFE08255, transparent)", margin: "0 auto", borderRadius: 2 }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "3.2rem", paddingTop: 8, paddingBottom: 8 }}>
        {EXPERIENCE.map((exp, i) => {
          const isActive = active === i;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "1.8rem", position: "relative", zIndex: 2 }}>
              <div ref={el => nodeRefs.current[i] = el} style={{ position: "absolute", left: -3, top: "50%", transform: "translateY(-50%)", width: isActive ? 22 : 12, height: isActive ? 22 : 12, borderRadius: "50%", background: isActive ? `radial-gradient(circle, #FFE082, ${P.thulian})` : P.bgCard, border: `2px solid ${isActive ? P.goldLight : P.amaranth}66`, boxShadow: isActive ? `0 0 16px 6px ${P.thulian}88` : "none", transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)", zIndex: 3 }} />
              <div style={{ flexShrink: 0, width: isActive ? 56 : 38, height: isActive ? 56 : 38, position: "relative", filter: isActive ? `drop-shadow(0 0 10px ${P.thulian}) drop-shadow(0 0 22px #F9C8D866)` : "drop-shadow(0 0 2px #93225533)", transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={isActive ? 56 : 38} height={isActive ? 56 : 38} viewBox="0 0 56 56" style={{ position: "absolute", top: 0, left: 0 }}>
                  {[0,72,144,216,288].map(a => {
                    const rad = a * Math.PI / 180; const orbitR = isActive ? 16 : 11; const pw = isActive ? 10 : 7; const ph = isActive ? 16 : 11;
                    const px = 28 + Math.cos(rad) * orbitR; const py = 28 + Math.sin(rad) * orbitR;
                    return <ellipse key={a} cx={px} cy={py} rx={pw} ry={ph} fill={isActive ? "url(#petalGrad)" : `${P.amaranth}66`} transform={`rotate(${a + 90},${px},${py})`} style={{ transition: "all 0.5s" }} />;
                  })}
                  <defs><radialGradient id="petalGrad" cx="50%" cy="30%" r="70%"><stop offset="0%" stopColor="#FFDCE8" /><stop offset="100%" stopColor={P.thulian} /></radialGradient></defs>
                  <circle cx="28" cy="28" r={isActive ? 9 : 6} fill={isActive ? "#FFE082" : "#C49040"} style={{ filter: isActive ? "drop-shadow(0 0 6px #FFE082)" : "none", transition: "all 0.45s" }} />
                </svg>
              </div>
              <div style={{ flex: 1, background: isActive ? `linear-gradient(140deg, ${P.bgCard} 0%, ${P.bgMid} 100%)` : `${P.bgCard}55`, border: `1px solid ${isActive ? P.thulian + "55" : P.amaranth + "18"}`, borderRadius: 14, padding: "1rem 1.4rem", transition: "all 0.45s", boxShadow: isActive ? `0 8px 34px ${P.amaranth}22, 0 0 0 1px ${P.thulian}22` : "none" }}>
                <div style={{ fontFamily: "serif", fontSize: "1rem", color: P.gold, marginBottom: "0.25rem", opacity: 0.75 }}>{exp.icon}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.52rem", letterSpacing: "3px", textTransform: "uppercase", color: isActive ? P.thulian : `${P.muted}88`, marginBottom: "0.2rem" }}>{exp.year}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: isActive ? "1.25rem" : "1.05rem", color: isActive ? "#fff" : `${P.chalk}cc`, lineHeight: 1.2, marginBottom: "0.18rem", letterSpacing: "-0.3px" }}>{exp.role}</div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontStyle: "italic", fontSize: "0.88rem", color: isActive ? `${P.thulian}cc` : `${P.muted}66`, marginBottom: "0.25rem" }}>{exp.title}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.5rem", color: isActive ? `${P.chalk}55` : `${P.muted}33`, letterSpacing: "0.5px" }}>{exp.period}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProjectRow({ project, index }) {
  const [ref, inView] = useInView(0.12);
  const [hov, setHov] = useState(false);
  const even = index % 2 === 0;
  return (
    <div ref={ref} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ display: "flex", flexDirection: even ? "row" : "row-reverse", alignItems: "center", gap: "3.5rem", marginBottom: "4.5rem", opacity: inView ? 1 : 0, transform: inView ? "none" : `translateX(${even ? -55 : 55}px)`, transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${index * 0.08}s` }}>
      <div style={{ flex: "0 0 46%", borderRadius: 18, overflow: "hidden", boxShadow: hov ? `0 24px 60px ${project.accent}44` : "none", transition: "box-shadow 0.4s" }}>
        <div style={{ position: "relative" }}>
          <img src={project.img} alt={project.title} style={{ width: "100%", height: 290, objectFit: "cover", display: "block", filter: "brightness(0.72) saturate(0.85)", transform: hov ? "scale(1.05)" : "scale(1)", transition: "transform 0.55s ease" }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(145deg,${P.bgCard}bb,transparent)` }} />
          <div style={{ position: "absolute", bottom: 14, left: 16, fontSize: "0.6rem", letterSpacing: "2.5px", textTransform: "uppercase", color: P.chalk, fontFamily: "'Space Mono',monospace", background: `${P.bg}99`, backdropFilter: "blur(8px)", padding: "5px 14px", borderRadius: 100, border: `1px solid ${project.accent}44` }}>{project.tag}</div>
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.8rem", color: project.accent, opacity: 0.5, lineHeight: 1, marginBottom: "0.6rem" }}>❧</div>
        <h3 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: "1.45rem", color: "#fff", lineHeight: 1.2, marginBottom: "1.2rem" }}>{project.title}</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          {project.points.map((pt, j) => (
            <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem" }}>
              <Flower size={16} petalColor={project.accent} centerColor="#FFE082" />
              <span style={{ fontSize: "1rem", color: P.muted, lineHeight: 1.6, fontFamily: "'Crimson Text',serif" }}>{pt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Skill Card — redesigned with category icon ─── */
function SkillCard({ cat, icon, items, delay }) {
  const [ref, inView] = useInView(0.2);
  const [hoveredPill, setHoveredPill] = useState(null);

  return (
    <div ref={ref} style={{
      background: `linear-gradient(145deg, ${P.bgCard}CC 0%, ${P.bgMid}AA 60%, ${P.bgCard}88 100%)`,
      border: `1px solid ${P.amaranth}33`,
      borderRadius: 18,
      padding: "1.5rem 1.6rem",
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(26px)",
      transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      position: "relative",
      overflow: "hidden",
      backdropFilter: "blur(12px)",
      boxShadow: `0 4px 32px ${P.bg}99, inset 0 1px 0 ${P.thulian}11`,
    }}>
      {/* Decorative corner glow */}
      <div style={{ position: "absolute", top: -30, right: -30, width: 80, height: 80, borderRadius: "50%", background: `radial-gradient(circle, ${P.amaranth}18, transparent 70%)`, pointerEvents: "none" }} />

      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem", paddingBottom: "0.75rem", borderBottom: `1px solid ${P.amaranth}22` }}>
        <span style={{ fontSize: "1rem", color: P.thulian, opacity: 0.8 }}>{icon}</span>
        <span style={{ fontFamily: "'Playfair Display',serif", fontStyle: "italic", fontSize: "0.88rem", color: P.thulian, letterSpacing: "0.3px" }}>{cat}</span>
      </div>

      {/* Pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {items.map((sk, idx) => (
          <span
            key={sk}
            onMouseEnter={() => setHoveredPill(idx)}
            onMouseLeave={() => setHoveredPill(null)}
            style={{
              padding: "4px 13px",
              background: hoveredPill === idx ? `${P.thulian}28` : `${P.bg}88`,
              borderRadius: 100,
              fontSize: "0.88rem",
              color: hoveredPill === idx ? P.chalk : `${P.chalk}99`,
              fontFamily: "'Crimson Text',serif",
              border: `1px solid ${hoveredPill === idx ? P.thulian + "66" : P.amaranth + "28"}`,
              transition: "all 0.22s ease",
              cursor: "default",
              backdropFilter: "blur(4px)",
            }}
          >
            {sk}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [prog, setProg]     = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => {
      const s = window.scrollY;
      const d = document.documentElement.scrollHeight - window.innerHeight;
      setProg(d > 0 ? s / d : 0);
      setScrolled(s > 60);
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&family=Space+Mono:wght@400;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');

        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { background:${P.bg}; color:${P.text}; font-family:'Crimson Text',serif; overflow-x:hidden; }
        ::selection { background:${P.amaranth}55; color:#fff; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:${P.bg}; }
        ::-webkit-scrollbar-thumb { background:${P.amaranth}; border-radius:2px; }

        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes gradShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes glowPulse { 0%,100%{box-shadow:0 0 22px ${P.amaranth}44} 50%{box-shadow:0 0 48px ${P.thulian}88,0 0 80px ${P.amaranth}44} }
        @keyframes glowRing { 0%,100%{opacity:0.5;transform:scale(1)} 50%{opacity:0.1;transform:scale(1.35)} }
        @keyframes lampFlicker { 0%,90%,100%{opacity:1} 92%{opacity:0.7} 94%{opacity:1} 96.5%{opacity:0.75} 97%{opacity:1} }
        @keyframes twinkle { 0%,100%{opacity:0.12} 50%{opacity:0.7} }
        @keyframes vineGrow { from{stroke-dashoffset:500} to{stroke-dashoffset:0} }
      `}</style>

      {/* Progress bar */}
      <div style={{ position: "fixed", top: 0, left: 0, height: 3, width: `${prog * 100}%`, background: `linear-gradient(90deg,${P.amaranth},${P.thulian},#F9C8D8)`, zIndex: 9999, boxShadow: `0 0 10px ${P.thulian}` }} />

      {/* Stars */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        {[...Array(70)].map((_, i) => (
          <div key={i} style={{ position: "absolute", left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: Math.random() < 0.7 ? 1 : 2, height: Math.random() < 0.7 ? 1 : 2, borderRadius: "50%", background: "#fff", opacity: 0.1 + Math.random() * 0.4, animation: `twinkle ${1.5 + Math.random() * 4}s ease-in-out infinite`, animationDelay: `${Math.random() * 5}s` }} />
        ))}
      </div>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "1rem 4rem", display: "flex", justifyContent: "space-between", alignItems: "center", background: scrolled ? `${P.bg}ee` : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? `1px solid ${P.amaranth}33` : "none", transition: "all 0.4s ease" }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontStyle: "italic", fontSize: "1.6rem", color: P.thulian, letterSpacing: "2px", textShadow: `0 0 20px ${P.thulian}55` }}>SG</div>
        <div style={{ display: "flex", gap: "2.5rem" }}>
          {NAV.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ color: P.muted, textDecoration: "none", fontSize: "0.95rem", fontFamily: "'Crimson Text',serif", fontStyle: "italic", letterSpacing: "0.5px", transition: "color 0.3s" }} onMouseEnter={e => e.target.style.color = P.thulian} onMouseLeave={e => e.target.style.color = P.muted}>{l}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", position: "relative", overflow: "hidden", padding: "6rem 2rem 4rem" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}><FairyTree /></div>
        <div style={{ position: "absolute", top: "5%", left: "-5%", width: 420, height: 420, borderRadius: "50%", background: `radial-gradient(circle,${P.amaranth}16,transparent 70%)`, animation: "float 10s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "5%", right: "-5%", width: 360, height: 360, borderRadius: "50%", background: `radial-gradient(circle,${P.brook}10,transparent 70%)`, animation: "float 13s ease-in-out infinite reverse", pointerEvents: "none" }} />
        <svg style={{ position: "absolute", top: 70, left: 0, pointerEvents: "none", opacity: 0.2 }} width="180" height="220" viewBox="0 0 180 220">
          <path d="M10 220 Q35 130 90 80 Q130 40 160 10" stroke={P.thulian} strokeWidth="1.5" fill="none" strokeDasharray="500" style={{ animation: "vineGrow 2.5s ease-out forwards" }} />
          <ellipse cx="48" cy="165" rx="9" ry="14" fill={P.thulian} transform="rotate(-30,48,165)" opacity="0.8" />
          <ellipse cx="95" cy="105" rx="8" ry="11" fill={P.amaranth} transform="rotate(20,95,105)" opacity="0.8" />
          <ellipse cx="130" cy="55" rx="7" ry="10" fill={P.thulian} transform="rotate(-45,130,55)" opacity="0.8" />
          <circle cx="48" cy="156" r="3.5" fill={P.goldLight} />
          <circle cx="95" cy="96" r="3" fill={P.goldLight} />
          <circle cx="130" cy="47" r="2.5" fill={P.goldLight} />
        </svg>
        <svg style={{ position: "absolute", top: 70, right: 0, pointerEvents: "none", opacity: 0.2, transform: "scaleX(-1)" }} width="180" height="220" viewBox="0 0 180 220">
          <path d="M10 220 Q35 130 90 80 Q130 40 160 10" stroke={P.thulian} strokeWidth="1.5" fill="none" />
          <ellipse cx="48" cy="165" rx="9" ry="14" fill={P.thulian} transform="rotate(-30,48,165)" opacity="0.8" />
          <ellipse cx="95" cy="105" rx="8" ry="11" fill={P.amaranth} transform="rotate(20,95,105)" opacity="0.8" />
          <circle cx="48" cy="156" r="3.5" fill={P.goldLight} />
        </svg>
        <div style={{ position: "relative", textAlign: "center", maxWidth: 840, zIndex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1.6rem", animation: "fadeUp 1s ease both" }}>
            <div style={{ height: 1, width: 60, background: `linear-gradient(to right,transparent,${P.amaranth})` }} />
            <Flower size={22} petalColor={P.thulian} centerColor="#FFE082" glow />
            <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "0.85rem", color: P.olive, opacity: 0.6, letterSpacing: "4px" }}>· · ·</span>
            <Flower size={22} petalColor={P.thulian} centerColor="#FFE082" glow />
            <div style={{ height: 1, width: 60, background: `linear-gradient(to left,transparent,${P.amaranth})` }} />
          </div>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.58rem", letterSpacing: "5px", color: P.thulian, textTransform: "uppercase", marginBottom: "1.2rem", animation: "fadeUp 1s ease 0.1s both" }}>
            B-Tech IT · KJ Somaiya College of Engineering · 2023–2027
          </div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: "clamp(3.5rem,10vw,7.5rem)", lineHeight: 0.92, letterSpacing: "-2px", animation: "fadeUp 1s ease 0.2s both" }}>
            <span style={{ display: "block", color: "#fff", textShadow: `0 0 80px ${P.amaranth}33` }}>SNEHAL</span>
            <span style={{ display: "block", background: `linear-gradient(90deg,${P.thulian},${P.amaranth},#F9C8D8,${P.thulian})`, backgroundSize: "300% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "gradShift 5s ease infinite" }}>GHAGAS</span>
          </h1>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", fontStyle: "italic", color: P.chalk, maxWidth: 520, margin: "1.8rem auto 0", lineHeight: 1.75, animation: "fadeUp 1s ease 0.4s both" }}>
            Full-Stack Developer · Cybersecurity Researcher · UI/UX Designer
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.8rem", margin: "1.4rem auto 0", animation: "fadeUp 1s ease 0.5s both", opacity: 0.4, maxWidth: 300 }}>
            <div style={{ flex: 1, height: 1, background: P.muted }} />
            <svg width="50" height="18" viewBox="0 0 50 18"><path d="M0 9 Q12.5 2 25 9 Q37.5 16 50 9" stroke={P.thulian} strokeWidth="1" fill="none" /><circle cx="25" cy="9" r="2" fill={P.gold} /></svg>
            <div style={{ flex: 1, height: 1, background: P.muted }} />
          </div>
          <div style={{ marginTop: "2.4rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 1s ease 0.6s both" }}>
            {[{ l: "GitHub", h: "https://github.com/Snehalghagas" }, { l: "LinkedIn", h: "https://linkedin.com/in/snehal-ghagas" }, { l: "Email", h: "mailto:snehal.ghagas18@gmail.com" }].map(({ l, h }) => (
              <a key={l} href={h} target="_blank" rel="noopener noreferrer" style={{ padding: "0.7rem 1.7rem", border: `1px solid ${P.amaranth}55`, borderRadius: 100, color: P.muted, textDecoration: "none", fontSize: "0.95rem", fontFamily: "'Crimson Text',serif", fontStyle: "italic", transition: "all 0.3s", background: `${P.bgCard}88`, backdropFilter: "blur(8px)" }}
                onMouseEnter={e => { e.currentTarget.style.color = P.chalk; e.currentTarget.style.borderColor = P.thulian; e.currentTarget.style.boxShadow = `0 0 20px ${P.amaranth}44`; }}
                onMouseLeave={e => { e.currentTarget.style.color = P.muted; e.currentTarget.style.borderColor = `${P.amaranth}55`; e.currentTarget.style.boxShadow = "none"; }}
              >{l}</a>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", bottom: "2.2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", animation: "float 2.5s ease-in-out infinite" }}>
          <div style={{ width: 1, height: 48, background: `linear-gradient(to bottom,transparent,${P.thulian})` }} />
          <span style={{ fontSize: "0.75rem", fontFamily: "'Crimson Text',serif", fontStyle: "italic", color: P.olive }}>scroll</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ overflow: "hidden", borderTop: `1px solid ${P.amaranth}22`, borderBottom: `1px solid ${P.amaranth}22`, padding: "0.8rem 0", background: `${P.bgMid}77` }}>
        <div style={{ display: "flex", whiteSpace: "nowrap", animation: "marquee 24s linear infinite" }}>
          {[...Array(2)].map((_, i) => (
            <span key={i} style={{ display: "flex", gap: "2.5rem", padding: "0 1.5rem" }}>
              {["JavaScript","React","Node.js","MongoDB","Figma","Cybersecurity","Blockchain","Python","Kali Linux","UI/UX","TensorFlow","PostgreSQL","Vercel","Express.js"].map(s => (
                <span key={s} style={{ fontSize: "0.8rem", fontFamily: "'Crimson Text',serif", fontStyle: "italic", letterSpacing: "2px", color: P.olive }}>
                  {s} <span style={{ color: P.amaranth, margin: "0 0.4rem" }}>✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: "7rem 4rem", position: "relative" }}>
        <svg style={{ position: "absolute", right: 10, top: 0, height: "100%", pointerEvents: "none", opacity: 0.07 }} width="70" preserveAspectRatio="none" viewBox="0 0 70 1000">
          <path d="M35 0 Q55 120 35 240 Q15 360 35 480 Q55 600 35 720 Q15 840 35 1000" stroke={P.thulian} strokeWidth="2.5" fill="none" />
          {[120, 240, 360, 480, 600, 720, 840].map((y, j) => (
            <ellipse key={y} cx={j % 2 === 0 ? 52 : 18} cy={y} rx="13" ry="20" fill={P.thulian} transform={`rotate(${j % 2 === 0 ? 30 : -30},${j % 2 === 0 ? 52 : 18},${y})`} opacity="0.7" />
          ))}
        </svg>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.58rem", letterSpacing: "5px", color: P.thulian, textTransform: "uppercase", marginBottom: "0.8rem" }}>Journey</div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontStyle: "italic", fontSize: "clamp(2.2rem,4.5vw,3.5rem)", letterSpacing: "-1px", color: "#fff" }}>Experience</h2>
            <p style={{ color: P.muted, fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", fontStyle: "italic", marginTop: "0.5rem" }}>A path through petals and code</p>
          </div>
          <FireflyTimeline />
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "7rem 4rem", background: `${P.bgMid}55` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "5rem" }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.58rem", letterSpacing: "5px", color: P.thulian, textTransform: "uppercase", marginBottom: "0.8rem" }}>Selected Work</div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontStyle: "italic", fontSize: "clamp(2.2rem,4.5vw,3.5rem)", letterSpacing: "-1px", color: "#fff" }}>Projects</h2>
          </div>
          {PROJECTS.map((p, i) => <ProjectRow key={i} project={p} index={i} />)}
        </div>
      </section>

      {/* ─── SKILLS — blended background ─── */}
      <section id="skills" style={{
        padding: "7rem 4rem 0",
        position: "relative",
        overflow: "hidden",
        /* Blends seamlessly: starts from P.bg, dips slightly, returns to P.bg */
        background: `linear-gradient(180deg, ${P.bg} 0%, ${P.bgMid}88 30%, ${P.bgMid}55 55%, ${P.bg}BB 80%, ${P.bg} 100%)`,
      }}>
        {/* Garden canvas — fully transparent bg so section bg shows through */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}><GardenScene /></div>

        {/* Subtle top fade to merge with previous section */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 120, background: `linear-gradient(to bottom, ${P.bg}, transparent)`, zIndex: 1, pointerEvents: "none" }} />

        <div style={{ maxWidth: 1040, margin: "0 auto", position: "relative", zIndex: 2 }}>
          {/* Section header */}
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.58rem", letterSpacing: "5px", color: P.thulian, textTransform: "uppercase", marginBottom: "0.8rem" }}>Toolbox</div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontStyle: "italic", fontSize: "clamp(2.2rem,4.5vw,3.5rem)", letterSpacing: "-1px", color: "#fff" }}>Skills &amp; Tools</h2>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.8rem", marginTop: "1rem", opacity: 0.5 }}>
              <div style={{ height: 1, width: 60, background: `linear-gradient(to right,transparent,${P.amaranth})` }} />
              <svg width="32" height="20" viewBox="0 0 32 20">
                <ellipse cx="8" cy="14" rx="7" ry="5" fill={P.thulian} transform="rotate(-30,8,14)" />
                <ellipse cx="24" cy="14" rx="7" ry="5" fill={P.thulian} transform="rotate(30,24,14)" />
                <ellipse cx="16" cy="8" rx="6" ry="4" fill={P.amaranth} transform="rotate(0,16,8)" />
                <line x1="16" y1="20" x2="16" y2="4" stroke={P.thulian} strokeWidth="1.5" />
              </svg>
              <div style={{ height: 1, width: 60, background: `linear-gradient(to left,transparent,${P.amaranth})` }} />
            </div>
          </div>

          {/* Skills grid — 4-col on wide, 2-col on medium */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "1rem", paddingBottom: "2rem" }}>
            {SKILLS.map(({ cat, icon, items }, i) => (
              <SkillCard key={cat} cat={cat} icon={icon} items={items} delay={i * 0.07} />
            ))}
          </div>
        </div>

        {/* Garden ground buffer */}
        <div style={{ height: 200, position: "relative", zIndex: 1 }} />

        {/* Bottom fade — blends into next section */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 100, background: `linear-gradient(to top, ${P.bg}, transparent)`, zIndex: 3, pointerEvents: "none" }} />
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "7rem 4rem", textAlign: "center", position: "relative", overflow: "hidden", minHeight: "80vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at center,${P.amaranth}14 0%,transparent 65%)`, pointerEvents: "none" }} />
        {[...Array(10)].map((_, i) => (
          <div key={i} style={{ position: "absolute", left: `${6 + i * 10}%`, top: `${-5 + i * 5}%`, width: 8 + (i % 3) * 4, height: 13 + (i % 3) * 5, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: i % 2 === 0 ? `${P.thulian}55` : `${P.amaranth}44`, transform: `rotate(${i * 37}deg)`, animation: `float ${4 + i * 0.6}s ease-in-out infinite`, animationDelay: `${i * 0.25}s`, pointerEvents: "none" }} />
        ))}
        <div style={{ position: "absolute", left: "4%", bottom: 0, zIndex: 4, animation: "lampFlicker 9s ease-in-out infinite" }}><StreetLamp /></div>
        <div style={{ position: "absolute", right: "4%", bottom: 0, zIndex: 4, animation: "lampFlicker 13s ease-in-out infinite 2s" }}><StreetLamp flip /></div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 90, background: `linear-gradient(to top,${P.bgMid}cc,transparent)`, pointerEvents: "none", zIndex: 3 }} />
        {[["8%", P.thulian], ["12%", P.amaranth], ["88%", P.thulian], ["84%", P.amaranth]].map(([l, c], i) => (
          <div key={i} style={{ position: "absolute", bottom: 18, left: l, zIndex: 5 }}>
            <Flower size={16} petalColor={c} centerColor={P.goldLight} />
          </div>
        ))}
        <div style={{ position: "relative", maxWidth: 680, margin: "0 auto", zIndex: 6 }}>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.58rem", letterSpacing: "5px", color: P.thulian, textTransform: "uppercase", marginBottom: "1.2rem" }}>Get In Touch</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.8rem", marginBottom: "1.4rem", opacity: 0.45 }}>
            <Flower size={14} petalColor={P.thulian} centerColor={P.gold} />
            <div style={{ height: 1, width: 55, background: P.thulian }} />
            <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", color: P.thulian }}>✦</span>
            <div style={{ height: 1, width: 55, background: P.thulian }} />
            <Flower size={14} petalColor={P.thulian} centerColor={P.gold} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontStyle: "italic", fontSize: "clamp(2.8rem,6.5vw,5.5rem)", letterSpacing: "-2px", lineHeight: 0.9, marginBottom: "1.6rem" }}>
            Let's Build<br />
            <span style={{ background: `linear-gradient(90deg,${P.thulian},${P.amaranth},#F9C8D8)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Something.</span>
          </h2>
          <p style={{ color: P.muted, fontFamily: "'Cormorant Garamond',serif", fontSize: "1.15rem", fontStyle: "italic", lineHeight: 1.8, marginBottom: "3rem" }}>
            Open to internships, collaborations, and freelance projects in web development, cybersecurity, and UI design.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:snehal.ghagas18@gmail.com" style={{ padding: "0.9rem 2rem", background: `linear-gradient(135deg,${P.amaranth},${P.bgCard})`, borderRadius: 100, color: "#fff", textDecoration: "none", fontFamily: "'Crimson Text',serif", fontSize: "1rem", fontStyle: "italic", border: `1px solid ${P.thulian}55`, transition: "transform 0.3s", animation: "glowPulse 3s ease-in-out infinite" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >snehal.ghagas18@gmail.com</a>
            <a href="tel:7666971571" style={{ padding: "0.9rem 2rem", border: `1px solid ${P.amaranth}55`, borderRadius: 100, color: P.muted, textDecoration: "none", fontFamily: "'Crimson Text',serif", fontSize: "1rem", fontStyle: "italic", transition: "all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = P.thulian; e.currentTarget.style.color = P.chalk; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = `${P.amaranth}55`; e.currentTarget.style.color = P.muted; }}
            >+91 76669 71571</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "1.8rem 4rem", borderTop: `1px solid ${P.amaranth}22`, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontStyle: "italic", fontSize: "1.2rem", color: P.thulian }}>Snehal Ghagas</span>
        <span style={{ fontFamily: "'Crimson Text',serif", fontStyle: "italic", fontSize: "0.95rem", color: P.olive }}>Mumbai · Maharashtra</span>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {[{ l: "GitHub", h: "https://github.com/Snehalghagas" }, { l: "LinkedIn", h: "https://linkedin.com/in/snehal-ghagas" }].map(({ l, h }) => (
            <a key={l} href={h} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Crimson Text',serif", fontStyle: "italic", fontSize: "0.95rem", color: P.olive, textDecoration: "none", transition: "color 0.3s" }} onMouseEnter={e => e.target.style.color = P.thulian} onMouseLeave={e => e.target.style.color = P.olive}>{l}</a>
          ))}
        </div>
      </footer>
    </>
  );
}