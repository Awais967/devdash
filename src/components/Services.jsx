import { useState, useEffect, useRef } from "react";
import "./Services.css";
import "./ServicesFx.css";
import { roadmaps } from "./roadmaps";

const services = [
  {
    title: "Web Development",
    desc: "Learn the complete path: HTML, CSS, JavaScript, React, Node.js and databases.",
    color: "#ff9500",
    chips: ["HTML", "CSS", "JavaScript", "React"],
    svg: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="8" width="40" height="32" rx="4" />
        <path d="M4 17h40" />
        <circle cx="10" cy="12.5" r="1" fill="currentColor" />
        <circle cx="15" cy="12.5" r="1" fill="currentColor" />
        <path d="m19 26-5 5 5 5" />
        <path d="m29 26 5 5-5 5" />
        <path d="m26 24-4 14" />
      </svg>
    ),
  },
  {
    title: "Frontend",
    desc: "Build responsive and interactive user interfaces with React and Tailwind CSS.",
    color: "#59b4ff",
    chips: ["React", "Tailwind", "UI"],
    svg: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="6" width="40" height="27" rx="3" />
        <path d="M17 42h14" />
        <path d="M24 33v9" />
        <path d="M4 26h40" />
      </svg>
    ),
  },
  {
    title: "Backend",
    desc: "Create APIs and server-side apps with Node.js, Express and authentication.",
    color: "#b79cff",
    chips: ["Node.js", "Express", "Auth"],
    svg: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="6" width="38" height="11" rx="2" />
        <rect x="5" y="19" width="38" height="11" rx="2" />
        <rect x="5" y="32" width="38" height="11" rx="2" />
        <circle cx="11" cy="11.5" r="1" fill="currentColor" />
        <circle cx="11" cy="24.5" r="1" fill="currentColor" />
        <circle cx="11" cy="37.5" r="1" fill="currentColor" />
        <path d="M30 11.5h8M30 24.5h8M30 37.5h8" />
      </svg>
    ),
  },
  {
    title: "Database",
    desc: "Design and manage data with SQL, MySQL and MongoDB for real applications.",
    color: "#4ade80",
    chips: ["SQL", "MySQL", "MongoDB"],
    svg: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="24" cy="11" rx="15" ry="6" />
        <path d="M9 11v13c0 3.3 6.7 6 15 6s15-2.7 15-6V11" />
        <path d="M9 24v13c0 3.3 6.7 6 15 6s15-2.7 15-6V24" />
      </svg>
    ),
  },
];

const BG = ["255,149,0", "59,158,255", "183,156,255"];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- animated network background ---------- */
function ServicesBackground() {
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

      const count = Math.max(26, Math.min(90, Math.round((w * h) / 20000)));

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
            ctx.strokeStyle = "rgba(" + a.c + "," + (1 - d / LINK) * 0.18 + ")";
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
        ctx.fillStyle = "rgba(" + n.c + ",0.8)";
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

  return <canvas ref={ref} className="svc-bg" aria-hidden="true" />;
}

function Services() {
  const [open, setOpen] = useState(null); // index of the opened card
  const rootRef = useRef(null);

  // Esc closes the popup and the page does not scroll behind it
  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // items with the "reveal" class fade in one by one while scrolling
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
      { threshold: 0.15 },
    );

    root.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // spotlight and 3D tilt follow the mouse inside a card
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
    el.style.setProperty("--ry", (px - 0.5) * 10 + "deg");
    el.style.setProperty("--rx", -(py - 0.5) * 10 + "deg");
  };

  const onLeave = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  const current = open !== null ? services[open] : null;

  return (
    <section className="services" id="services" ref={rootRef}>
      <ServicesBackground />

      <div className="svc-orb o1" />
      <div className="svc-orb o2" />
      <div className="svc-orb o3" />

      <div className="container">
        <div className="services-head reveal">
          <p className="section-tag center">WHAT YOU'LL LEARN</p>
          <h2>Choose Your Path</h2>
        </div>

        {/* road: a dot travels from step 1 to step 4 */}
        <div
          className="road reveal"
          aria-hidden="true"
          style={{ "--d": "0.1s" }}
        >
          <span className="road-dot" />
          {services.map((s, i) => (
            <div
              className="road-cell"
              key={s.title}
              style={{ "--c": s.color, "--n": i }}
            >
              <span className="road-node">{i + 1}</span>
            </div>
          ))}
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div
              className="service-card reveal"
              key={s.title}
              role="button"
              tabIndex={0}
              style={{ "--c": s.color, "--d": 0.15 + i * 0.12 + "s" }}
              onClick={() => setOpen(i)}
              onKeyDown={(e) => e.key === "Enter" && setOpen(i)}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
            >
              <span className="svc-glow" />
              <span className="svc-spot" />
              <span className="svc-line" />
              <span className="svc-num">0{i + 1}</span>

              <div className="service-icon">{s.svg}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>

              <div className="svc-chips">
                {s.chips.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>

              <span className="learn-more">
                VIEW ROADMAP <span>→</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ROADMAP POPUP */}
      {current && (
        <div className="rm-overlay" onClick={() => setOpen(null)}>
          <div className="rm-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="rm-close"
              onClick={() => setOpen(null)}
              aria-label="Close"
            >
              ×
            </button>

            <div className="rm-head">
              <div className="rm-icon">{current.svg}</div>
              <div>
                <p className="section-tag">LEARNING ROADMAP</p>
                <h3>{current.title}</h3>
              </div>
            </div>

            <p className="rm-desc">{current.desc}</p>

            <ol className="timeline">
              {roadmaps[current.title].map((step, i) => (
                <li key={step.title}>
                  <span className="tl-dot">{i + 1}</span>
                  <div className="tl-body">
                    <div className="tl-top">
                      <h4>{step.title}</h4>
                      <span className="tl-time">{step.time}</span>
                    </div>
                    <ul>
                      {step.topics.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>

            <a
              href="#contact"
              className="btn-primary rm-cta"
              onClick={() => setOpen(null)}
            >
              Start This Path →
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default Services;
