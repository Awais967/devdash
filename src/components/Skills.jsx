import { useEffect, useRef, useState } from "react";
import "./Skills.css";
import { useAuth } from "../AuthContext";

const base = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

// Login form Contact page par hai
const LOGIN_PAGE = "#/contact";

/* ============ PLATFORM KE SAMPLE NUMBERS (apne hisab se badal sakte hain) ============ */
const GOAL = 5000; // community ka target
const LEARNERS = 3240; // abhi tak kitne learners

// sab se zyada parhe jane wale guides
const popular = [
  {
    name: "HTML",
    count: 1240,
    page: "html",
    icon: `${base}/html5/html5-original.svg`,
  },
  {
    name: "CSS",
    count: 980,
    page: "css",
    icon: `${base}/css3/css3-original.svg`,
  },
  {
    name: "JavaScript",
    count: 860,
    page: "javascript",
    icon: `${base}/javascript/javascript-original.svg`,
  },
  {
    name: "React",
    count: 640,
    page: "react",
    icon: `${base}/react/react-original.svg`,
  },
  {
    name: "Node.js",
    count: 410,
    page: "node",
    icon: `${base}/nodejs/nodejs-original.svg`,
  },
  {
    name: "Git",
    count: 380,
    page: "git",
    icon: `${base}/git/git-original.svg`,
  },
];
const topCount = Math.max(...popular.map((p) => p.count));
const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n));

// Har technology ka apna poora guide page hai (#/learn/<page>).
const techs = [
  { name: "HTML", icon: `${base}/html5/html5-original.svg`, page: "html" },
  { name: "CSS", icon: `${base}/css3/css3-original.svg`, page: "css" },
  {
    name: "JavaScript",
    icon: `${base}/javascript/javascript-original.svg`,
    page: "javascript",
  },
  { name: "React", icon: `${base}/react/react-original.svg`, page: "react" },
  { name: "Node.js", icon: `${base}/nodejs/nodejs-original.svg`, page: "node" },
  {
    name: "Express",
    icon: `${base}/express/express-original.svg`,
    invert: true,
    page: "express",
  },
  {
    name: "MongoDB",
    icon: `${base}/mongodb/mongodb-original.svg`,
    page: "mongodb",
  },
  { name: "MySQL", icon: `${base}/mysql/mysql-original.svg`, page: "mysql" },
  {
    name: "TypeScript",
    icon: `${base}/typescript/typescript-original.svg`,
    page: "typescript",
  },
  {
    name: "Tailwind CSS",
    icon: `${base}/tailwindcss/tailwindcss-original.svg`,
    page: "tailwind",
  },
  { name: "Git", icon: `${base}/git/git-original.svg`, page: "git" },
  {
    name: "GitHub",
    icon: `${base}/github/github-original.svg`,
    invert: true,
    page: "github",
  },
  {
    name: "Next.js",
    icon: `${base}/nextjs/nextjs-original.svg`,
    invert: true,
    page: "nextjs",
  },
  {
    name: "Firebase",
    icon: `${base}/firebase/firebase-original.svg`,
    page: "firebase",
  },
  {
    name: "Postman",
    icon: `${base}/postman/postman-original.svg`,
    page: "postman",
  },
];

const R = 30; // ring ka radius
const C = 2 * Math.PI * R; // ring ki lambai
const goalPercent = Math.round((LEARNERS / GOAL) * 100);

/* ================= GROWTH CHART (pure SVG) ================= */
const TEAL = "#2dd4bf";
const ORANGE = "#ff9500";

// 12 hafton ka sample data
const learners = [120, 150, 140, 210, 200, 280, 260, 340, 330, 420, 410, 520];
const lessonsDone = [60, 90, 80, 130, 150, 140, 210, 200, 280, 270, 360, 410];

const N = learners.length;
const W = 440;
const H = 210;
const PL = 36; // left
const PR = 12; // right
const PT = 14; // top
const PB = 26; // bottom
const MAX = 600; // y axis ka maximum
const ticks = [0, 150, 300, 450, 600];

const sx = (i) => PL + (i * (W - PL - PR)) / (N - 1);
const sy = (v) => PT + (1 - v / MAX) * (H - PT - PB);

const line = (arr) =>
  arr.map((v, i) => `${i ? "L" : "M"}${sx(i)},${sy(v)}`).join(" ");
const area = (arr) =>
  `${line(arr)} L${sx(N - 1)},${H - PB} L${sx(0)},${H - PB} Z`;

function Growth() {
  const [on, setOn] = useState(false);
  const [hv, setHv] = useState(null);

  // tab khulte hi lines "draw" hon
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 60);
    return () => clearTimeout(t);
  }, []);

  const colW = (W - PL - PR) / (N - 1);
  const tipX = hv === null ? 0 : sx(hv) > W / 2 ? sx(hv) - 138 : sx(hv) + 10;

  const drawn = {
    strokeDasharray: 1,
    strokeDashoffset: on ? 0 : 1,
    transition: "stroke-dashoffset 1.8s cubic-bezier(0.3, 0.7, 0.2, 1)",
  };

  return (
    <div className="ld-chart">
      <div className="ld-chart-top">
        <div>
          <strong>{learners[N - 1]}</strong>
          <span> active learners this week</span>
          <em>▲ 24%</em>
        </div>
        <div className="ld-legend">
          <span>
            <i style={{ background: TEAL }}></i>Learners
          </span>
          <span>
            <i style={{ background: ORANGE }}></i>Lessons done
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="ld-svg"
        onMouseLeave={() => setHv(null)}
      >
        <defs>
          <linearGradient id="gTeal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={TEAL} stopOpacity="0.38" />
            <stop offset="1" stopColor={TEAL} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gOrange" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={ORANGE} stopOpacity="0.4" />
            <stop offset="1" stopColor={ORANGE} stopOpacity="0" />
          </linearGradient>
          <filter id="ldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
        </defs>

        {/* grid + y labels */}
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={PL}
              x2={W - PR}
              y1={sy(t)}
              y2={sy(t)}
              stroke="rgba(255,255,255,0.07)"
              strokeDasharray="3 5"
            />
            <text x={PL - 8} y={sy(t) + 4} textAnchor="end" className="ld-axis">
              {t}
            </text>
          </g>
        ))}

        {/* x labels */}
        {learners.map(
          (_, i) =>
            i % 2 === 0 && (
              <text
                key={i}
                x={sx(i)}
                y={H - 7}
                textAnchor="middle"
                className="ld-axis"
              >
                W{i + 1}
              </text>
            ),
        )}

        {/* fills */}
        <path
          d={area(learners)}
          fill="url(#gTeal)"
          style={{ opacity: on ? 1 : 0, transition: "opacity 1.4s 0.4s" }}
        />
        <path
          d={area(lessonsDone)}
          fill="url(#gOrange)"
          style={{ opacity: on ? 1 : 0, transition: "opacity 1.4s 0.6s" }}
        />

        {/* glow (blur wali copy) */}
        <path
          d={line(learners)}
          pathLength="1"
          fill="none"
          stroke={TEAL}
          strokeWidth="4"
          filter="url(#ldGlow)"
          opacity="0.7"
          style={drawn}
        />
        <path
          d={line(lessonsDone)}
          pathLength="1"
          fill="none"
          stroke={ORANGE}
          strokeWidth="4"
          filter="url(#ldGlow)"
          opacity="0.7"
          style={drawn}
        />

        {/* lines */}
        <path
          d={line(learners)}
          pathLength="1"
          fill="none"
          stroke={TEAL}
          strokeWidth="2"
          strokeLinejoin="round"
          style={drawn}
        />
        <path
          d={line(lessonsDone)}
          pathLength="1"
          fill="none"
          stroke={ORANGE}
          strokeWidth="2"
          strokeLinejoin="round"
          style={drawn}
        />

        {/* hover guide */}
        {hv !== null && (
          <g>
            <line
              x1={sx(hv)}
              x2={sx(hv)}
              y1={PT}
              y2={H - PB}
              stroke="rgba(255,255,255,0.25)"
              strokeDasharray="3 3"
            />
            <circle
              cx={sx(hv)}
              cy={sy(learners[hv])}
              r="4.5"
              fill="#0b0e14"
              stroke={TEAL}
              strokeWidth="2"
            />
            <circle
              cx={sx(hv)}
              cy={sy(lessonsDone[hv])}
              r="4.5"
              fill="#0b0e14"
              stroke={ORANGE}
              strokeWidth="2"
            />

            <g transform={`translate(${tipX}, ${PT + 4})`}>
              <rect
                width="128"
                height="54"
                rx="10"
                fill="#0b0e14"
                stroke="rgba(255,255,255,0.15)"
              />
              <text x="12" y="16" className="ld-tip-h">
                Week {hv + 1}
              </text>
              <circle cx="14" cy="29" r="3.5" fill={TEAL} />
              <text x="24" y="33" className="ld-tip">
                Learners: {learners[hv]}
              </text>
              <circle cx="14" cy="44" r="3.5" fill={ORANGE} />
              <text x="24" y="48" className="ld-tip">
                Lessons: {lessonsDone[hv]}
              </text>
            </g>
          </g>
        )}

        {/* hover areas (har hafte ke liye) */}
        {learners.map((_, i) => (
          <rect
            key={i}
            x={sx(i) - colW / 2}
            y={PT}
            width={colW}
            height={H - PT - PB}
            fill="transparent"
            onMouseEnter={() => setHv(i)}
          />
        ))}
      </svg>
    </div>
  );
}

/* ================= SKILLS SECTION ================= */
function Skills() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [tab, setTab] = useState("growth");
  const { user, ready } = useAuth();

  // jab section screen par aaye tab animation chale
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Pehle login check: login nahi hai to login page, warna seedha guide
  const go = (page) => {
    if (!ready) return;
    const target = "#/learn/" + page;
    if (!user) {
      try {
        sessionStorage.setItem("devdash-next", target);
      } catch {}
      window.location.hash = LOGIN_PAGE;
      return;
    }
    window.location.hash = target;
  };

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="container skills-inner">
        {/* LEFT: PLATFORM DASHBOARD */}
        <div className="skills-left">
          <p className="section-tag">PLATFORM GROWTH</p>
          <h2>DevDash in Numbers</h2>
          <p className="skills-sub">
            How our learning community is growing (sample statistics)
          </p>

          <div className="ld">
            <div className="ld-head">
              <div className="ld-ring">
                <svg viewBox="0 0 68 68">
                  <defs>
                    <linearGradient id="ldGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#ffc107" />
                      <stop offset="1" stopColor="#ff7a00" />
                    </linearGradient>
                  </defs>
                  <circle
                    className="ld-ring-bg"
                    cx="34"
                    cy="34"
                    r={R}
                    fill="none"
                    strokeWidth="7"
                  />
                  <circle
                    className="ld-ring-fg"
                    cx="34"
                    cy="34"
                    r={R}
                    fill="none"
                    strokeWidth="7"
                    strokeDasharray={C}
                    strokeDashoffset={visible ? C * (1 - goalPercent / 100) : C}
                  />
                </svg>
                <div className="ld-ring-num">{goalPercent}%</div>
              </div>

              <div className="ld-info">
                <span className="ld-eyebrow">COMMUNITY GOAL</span>
                <h4>
                  {LEARNERS.toLocaleString()} / {GOAL.toLocaleString()} learners
                </h4>
                <span className="ld-streak">
                  🚀 15 guides · 300+ lessons · growing daily
                </span>
              </div>
            </div>

            {/* TABS */}
            <div className="ld-tabs">
              <button
                type="button"
                className={tab === "growth" ? "on" : ""}
                onClick={() => setTab("growth")}
              >
                Growth
              </button>
              <button
                type="button"
                className={tab === "popular" ? "on" : ""}
                onClick={() => setTab("popular")}
              >
                Popular Guides
              </button>
            </div>

            {tab === "growth" ? (
              <Growth key="growth" />
            ) : (
              <div className="ld-rows">
                {popular.map((p) => (
                  <button
                    type="button"
                    className="ld-row"
                    key={p.name}
                    onClick={() => go(p.page)}
                    title={"Open " + p.name + " guide"}
                  >
                    <img src={p.icon} alt="" className="ld-icon" />
                    <div className="ld-main">
                      <div className="ld-line">
                        <span>{p.name}</span>
                        <span>{fmt(p.count)} learners</span>
                      </div>
                      <div className="ld-track">
                        <div
                          className="ld-fill"
                          style={{ width: `${(p.count / topCount) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: TECH GRID */}
        <div className="skills-right">
          {/* ROW 1 RIGHT: heading (left jaisa hi) */}
          <div className="skills-left sk-cell">
            <p className="section-tag">STUDY GUIDES</p>
            <h2>Technologies Covered</h2>
            <p className="skills-sub">
              Click any technology to open its full study guide
            </p>
          </div>

          <div className="tech-grid">
            {techs.map((t) => (
              <button
                type="button"
                className="tech-box"
                key={t.name}
                onClick={() => go(t.page)}
              >
                <img
                  src={t.icon}
                  alt={t.name}
                  className={t.invert ? "invert" : ""}
                />
                <span>{t.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
