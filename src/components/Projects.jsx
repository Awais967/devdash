import { useState, useEffect, useRef } from "react";
import "./Projects.css";
import "./ProjectPage.css";
import "./ProjectsFx.css";
import projects from "../Data/projectsData";

/* ---------- colours: every project gets its own accent ---------- */
const COLORS = [
  "#ff9500",
  "#59b4ff",
  "#b79cff",
  "#4ade80",
  "#ff6a8a",
  "#22d3ee",
];

const SLUG_COLOR = {
  "personal-portfolio": "#22d3ee",
  "restaurant-website": "#ff9500",
  calculator: "#59b4ff",
  "todo-app": "#4ade80",
  "quiz-app": "#b79cff",
  "weather-app": "#59b4ff",
  "mern-ecommerce": "#ff9500",
  "chat-app": "#4ade80",
  "netflix-clone": "#ff4d5e",
  "admin-dashboard": "#b79cff",
  "mern-blog": "#22d3ee",
  "expense-tracker": "#4ade80",
};

const colorOf = (p, i) => SLUG_COLOR[p.slug] || COLORS[i % COLORS.length];

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"];

const BG = ["255,149,0", "59,158,255", "183,156,255"];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- mini mockup pictures ---------- */
const Ln = ({ w = 60, cls = "" }) => (
  <span className={"ln " + cls} style={{ width: w + "%" }} />
);

const ARTS = {
  rest: (
    <div className="a-rest">
      <div className="rs-hero">
        <Ln w={46} cls="t" />
        <Ln w={30} />
        <em className="pill" />
      </div>
      <div className="rs-menu">
        {[0, 1, 2].map((i) => (
          <div
            className="rs-dish"
            key={i}
            style={{ animationDelay: i * 0.6 + "s" }}
          >
            <span className="rs-pic" />
            <Ln w={80} />
            <b className="price" />
          </div>
        ))}
      </div>
    </div>
  ),

  calc: (
    <div className="a-calc">
      <div className="ca-screen">
        <b>1,248</b>
      </div>
      <div className="ca-keys">
        {Array.from({ length: 16 }).map((_, i) => (
          <i
            key={i}
            className={i % 4 === 3 ? "op" : ""}
            style={{ animationDelay: i * 0.28 + "s" }}
          />
        ))}
      </div>
    </div>
  ),

  shop: (
    <div className="a-shop">
      <div className="sh-top">
        <Ln w={34} cls="t" />
        <span className="sh-cart">
          <b>3</b>
        </span>
      </div>
      <div className="sh-grid">
        {[0, 1, 2].map((i) => (
          <div className="sh-card" key={i}>
            <span
              className="sh-img"
              style={{ animationDelay: i * 0.5 + "s" }}
            />
            <Ln w={70} />
            <div className="sh-row">
              <b className="price" />
              <em className="pill" />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  chat: (
    <div className="a-chat">
      <div className="ch-b l" style={{ "--k": 0 }}>
        <Ln w={90} />
        <Ln w={50} />
      </div>
      <div className="ch-b r" style={{ "--k": 1 }}>
        <Ln w={90} />
      </div>
      <div className="ch-b l" style={{ "--k": 2 }}>
        <Ln w={90} />
      </div>
      <div className="ch-typing">
        <i />
        <i />
        <i />
      </div>
      <div className="ch-input">
        <Ln w={60} />
        <em className="pill" />
      </div>
    </div>
  ),

  mov: (
    <div className="a-mov">
      <div className="mv-hero">
        <Ln w={40} cls="t" />
        <em className="pill" />
      </div>
      {[0, 1].map((r) => (
        <div className={"mv-row" + (r ? " r2" : "")} key={r}>
          <div className="mv-track">
            {Array.from({ length: 24 }).map((_, i) => (
              <i key={i} style={{ "--h": ((i % 12) * 47 + r * 120) % 360 }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  ),

  dash: (
    <div className="a-dash">
      <div className="ad-side">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} className={i === 0 ? "on" : ""} />
        ))}
      </div>
      <div className="ad-main">
        <div className="ad-stats">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <Ln w={50} />
              <b />
            </div>
          ))}
        </div>
        <div className="ad-chart">
          {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
            <i
              key={i}
              style={{ "--h": h + "%", animationDelay: i * 0.12 + "s" }}
            />
          ))}
        </div>
      </div>
    </div>
  ),

  blog: (
    <div className="a-blog">
      {[0, 1].map((i) => (
        <div className="bl-row" key={i} style={{ animationDelay: i * 2 + "s" }}>
          <span className="bl-thumb" />
          <div className="bl-text">
            <Ln w={80} cls="t" />
            <Ln w={95} />
            <div className="bl-meta">
              <span className="bl-av" />
              <em className="pill" />
            </div>
          </div>
        </div>
      ))}
    </div>
  ),

  exp: (
    <div className="a-exp">
      <div className="ex-donut" />
      <div className="ex-list">
        <b className="ex-bal" />
        {[0, 1, 2].map((i) => (
          <div className="ex-row" key={i}>
            <span className="dot" />
            <Ln w={55} />
            <b className={i === 1 ? "neg" : ""} />
          </div>
        ))}
      </div>
    </div>
  ),

  code: (
    <div className="a-code">
      <Ln w={40} cls="t" />
      <Ln w={75} />
      <Ln w={60} />
      <Ln w={85} />
      <Ln w={50} />
    </div>
  ),
};

const ART = {
  "restaurant-website": "rest",
  calculator: "calc",
  "mern-ecommerce": "shop",
  "chat-app": "chat",
  "netflix-clone": "mov",
  "admin-dashboard": "dash",
  "mern-blog": "blog",
  "expense-tracker": "exp",
};

function ProjectArt({ slug }) {
  return (
    <div className="pa" aria-hidden="true">
      <span className="pa-glow" />
      <div className="pa-win">
        <div className="pa-bar">
          <i />
          <i />
          <i />
          <b />
        </div>
        <div className="pa-body">{ARTS[ART[slug] || "code"]}</div>
      </div>
    </div>
  );
}

/* ---------- animated network background ---------- */
function ProjectsBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    const reduce = prefersReduced();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };

    const color = () =>
      Math.random() < 0.6 ? BG[0] : BG[1 + Math.floor(Math.random() * 2)];

    const build = () => {
      const r = parent.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(26, Math.min(90, Math.round((w * h) / 22000)));

      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.7,
        c: color(),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      const LINK = w < 700 ? 90 : 125;
      const PULL = 150;

      nodes.forEach((n) => {
        if (reduce) return;
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        // dots move away from the mouse
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 110 && d > 0) {
          n.x += (dx / d) * 1.4;
          n.y += (dy / d) * 1.4;
        }
      });

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = "rgba(" + a.c + "," + (1 - d / LINK) * 0.16 + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // lines from the mouse to nearby dots
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < PULL) {
          ctx.strokeStyle = "rgba(255,190,90," + (1 - dm / PULL) * 0.4 + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      nodes.forEach((n) => {
        ctx.fillStyle = "rgba(" + n.c + ",0.75)";
        ctx.shadowColor = "rgba(" + n.c + ",0.8)";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      draw();
      if (!reduce && visible && !document.hidden) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    const start = () => {
      if (reduce || raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const r = parent.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    build();
    draw();
    start();

    const ro = new ResizeObserver(() => {
      build();
      draw();
    });
    ro.observe(parent);

    // pause when the section is off screen or the tab is hidden
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(parent);

    document.addEventListener("visibilitychange", start);
    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", start);
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="pj-bg" aria-hidden="true" />;
}

/* ---------- video popup ---------- */
function VideoPlayer({ project, onClose }) {
  if (!project) return null;

  const id = project.videoId;
  const watchUrl = id
    ? "https://www.youtube.com/watch?v=" + id
    : "https://www.youtube.com/results?search_query=" +
      encodeURIComponent(project.title + " tutorial");

  return (
    <div className="preview-overlay" onClick={onClose}>
      <div className="preview-box" onClick={(e) => e.stopPropagation()}>
        <div className="preview-bar">
          <span>{project.title} - Video</span>
          <a href={watchUrl} target="_blank" rel="noopener noreferrer">
            Watch on YouTube ↗
          </a>
          <a href={"#/projects/" + project.slug} onClick={onClose}>
            Open project guide →
          </a>
          <button onClick={onClose}>✕</button>
        </div>

        {id ? (
          <iframe
            src={"https://www.youtube.com/embed/" + id + "?autoplay=1&rel=0"}
            title={project.title}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
          />
        ) : (
          <div className="no-video">
            <a
              className="yt-btn"
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              ▶ Watch tutorial on YouTube
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- section ---------- */
function Projects() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");
  const rootRef = useRef(null);

  const shown = projects.filter((p) => filter === "All" || p.level === filter);

  // cards fade in one by one while scrolling (also after a filter change)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    root.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  // spotlight and 3D tilt follow the mouse inside a card
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
    el.style.setProperty("--ry", (px - 0.5) * 8 + "deg");
    el.style.setProperty("--rx", -(py - 0.5) * 8 + "deg");
  };

  const onLeave = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <section className="projects" id="projects" ref={rootRef}>
      <ProjectsBackground />

      <div className="pj-orb o1" />
      <div className="pj-orb o2" />
      <div className="pj-orb o3" />

      <div className="container">
        <div className="projects-head reveal">
          <div>
            <p className="section-tag">PRACTICE PROJECTS</p>
            <h2>Build Real Projects</h2>
          </div>

          <a href="#/contact" className="view-all">
            START BUILDING <span>→</span>
          </a>
        </div>

        <div className="pj-filters reveal" style={{ "--d": "0.1s" }}>
          {LEVELS.map((l) => (
            <button
              type="button"
              key={l}
              className={filter === l ? "on" : ""}
              onClick={() => setFilter(l)}
            >
              {l}
              <b>
                {l === "All"
                  ? projects.length
                  : projects.filter((p) => p.level === l).length}
              </b>
            </button>
          ))}
          <span className="pj-count">
            Showing {shown.length} of {projects.length} projects
          </span>
        </div>

        <div className="projects-grid">
          {shown.map((p, i) => (
            <div
              className="project-card reveal"
              key={p.slug}
              onClick={() => setSelected(p)}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              style={{
                "--c": colorOf(p, i),
                "--d": Math.min(i, 8) * 0.08 + "s",
                cursor: "pointer",
              }}
            >
              <span className="pc-spot" />
              <span className="pc-line" />

              <div
                className={`project-img grad-${i % 3}${p.image ? "" : " has-art"}`}
              >
                <span className={`level-badge level-${p.level.toLowerCase()}`}>
                  {p.level}
                </span>

                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                ) : (
                  <ProjectArt slug={p.slug} />
                )}

                <span className="play-icon">▶</span>
              </div>

              <div className="project-body">
                <h3>{p.title}</h3>
                <p className="project-desc">{p.desc}</p>

                <div className="project-bottom">
                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <span className="project-time">⏱ {p.time}</span>
                </div>

                <a
                  className="live-btn"
                  href={"#/projects/" + p.slug}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    display: "block",
                    textAlign: "center",
                    textDecoration: "none",
                  }}
                >
                  View Guide
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <VideoPlayer project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

export default Projects;
