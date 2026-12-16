import { useEffect, useRef, useState, Fragment } from "react";
import "./About.css";

const stats = [
  { number: "10+", label: "Modules" },
  { number: "50+", label: "Lessons" },
  { number: "15+", label: "Mini Projects" },
  { number: "100%", label: "Beginner Friendly" },
];

const HEADING = "Learn Web Development\nThe Smart Way";

// Where Lahore sits on the map image (0 to 1 from the top-left corner).
// If the glowing dot is not exactly on Lahore, change these two numbers.
const PIN = { x: 0.7066, y: 0.325 };

// Cities that the signals travel to (also 0 to 1 on the map image)
const CITIES = [
  { x: 0.2, y: 0.3 },
  { x: 0.3, y: 0.64 },
  { x: 0.5, y: 0.24 },
  { x: 0.51, y: 0.52 },
  { x: 0.84, y: 0.34 },
  { x: 0.86, y: 0.74 },
];

const BG = ["255,149,0", "59,158,255", "183,156,255"];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const withBreaks = (s) =>
  s.split("\n").map((part, k) => (
    <Fragment key={k}>
      {k > 0 && <br />}
      {part}
    </Fragment>
  ));

/* ---------- hooks ---------- */

// Returns how many characters should be visible
function useTypewriter(text, speed = 55, delay = 500) {
  const [n, setN] = useState(() => (prefersReduced() ? text.length : 0));

  useEffect(() => {
    if (prefersReduced()) return undefined;
    let i = 0;
    let timer;

    const tick = () => {
      i += 1;
      setN(i);
      if (i < text.length) timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, delay);
    return () => clearTimeout(timer);
  }, [text, speed, delay]);

  return n;
}

// Becomes true once the element has appeared on the screen
function useInView(ref, threshold = 0.3) {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);

  return seen;
}

/* ---------- animated network background ---------- */
function AboutBackground() {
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

  return <canvas ref={ref} className="about-bg" aria-hidden="true" />;
}

/* ---------- signals travelling from Lahore across the map ---------- */
function MapSignals() {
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

    const sig = CITIES.map((c, i) => ({
      c,
      t: -Math.random() * 1.2,
      speed: 0.004 + Math.random() * 0.003,
      col: i % 2 ? "89,180,255" : "255,170,40",
    }));

    // a point on the curved path from Lahore to a city
    const curve = (s, t) => {
      const x0 = PIN.x * w;
      const y0 = PIN.y * h;
      const x2 = s.c.x * w;
      const y2 = s.c.y * h;
      const cx = (x0 + x2) / 2;
      const cy = (y0 + y2) / 2 - Math.hypot(x2 - x0, y2 - y0) * 0.3;
      const u = 1 - t;
      return {
        x: u * u * x0 + 2 * u * t * cx + t * t * x2,
        y: u * u * y0 + 2 * u * t * cy + t * t * y2,
        cx,
        cy,
      };
    };

    const build = () => {
      const r = parent.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      sig.forEach((s) => {
        const end = curve(s, 1);

        // faint dotted path
        ctx.setLineDash([3, 6]);
        ctx.strokeStyle = "rgba(" + s.col + ",0.13)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(PIN.x * w, PIN.y * h);
        ctx.quadraticCurveTo(end.cx, end.cy, s.c.x * w, s.c.y * h);
        ctx.stroke();
        ctx.setLineDash([]);

        // the city dot
        ctx.fillStyle = "rgba(" + s.col + ",0.75)";
        ctx.beginPath();
        ctx.arc(s.c.x * w, s.c.y * h, 2, 0, Math.PI * 2);
        ctx.fill();

        if (reduce) return;

        s.t += s.speed;

        if (s.t > 0 && s.t <= 1) {
          // glowing head with a fading trail
          for (let k = 0; k < 11; k++) {
            const tt = s.t - k * 0.014;
            if (tt < 0) break;
            const p = curve(s, tt);
            ctx.fillStyle = "rgba(" + s.col + "," + (1 - k / 11) * 0.85 + ")";
            ctx.shadowColor = "rgba(" + s.col + ",0.9)";
            ctx.shadowBlur = k === 0 ? 10 : 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.6 * (1 - k / 14), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.shadowBlur = 0;
        } else if (s.t > 1 && s.t < 1.3) {
          // a small ripple when the signal arrives
          const prog = (s.t - 1) / 0.3;
          ctx.strokeStyle = "rgba(" + s.col + "," + (1 - prog) * 0.6 + ")";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(s.c.x * w, s.c.y * h, 3 + prog * 14, 0, Math.PI * 2);
          ctx.stroke();
        } else if (s.t >= 1.3) {
          s.t = -Math.random() * 0.8;
          s.speed = 0.004 + Math.random() * 0.003;
        }
      });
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

    build();
    draw();
    start();

    const ro = new ResizeObserver(() => {
      build();
      draw();
    });
    ro.observe(parent);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(parent);

    document.addEventListener("visibilitychange", start);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={ref} className="map-signals" aria-hidden="true" />;
}

/* ---------- one stat box (counts up when it appears) ---------- */
function StatBox({ number, label, delay }) {
  const ref = useRef(null);
  const seen = useInView(ref, 0.4);
  const target = parseInt(number, 10);
  const suffix = number.replace(/[0-9]/g, "");
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!seen) return undefined;

    if (prefersReduced()) {
      setVal(target);
      return undefined;
    }

    let raf;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1400);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, target]);

  // the orange spotlight follows the mouse inside the box
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
  };

  return (
    <div
      ref={ref}
      className="stat-box reveal"
      style={{ "--d": delay + "s" }}
      onMouseMove={move}
    >
      <h3>
        {val}
        {suffix}
      </h3>
      <p>{label}</p>
    </div>
  );
}

function About() {
  const rootRef = useRef(null);
  const rightRef = useRef(null);
  const n = useTypewriter(HEADING);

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

  // the map tilts a little with the mouse
  const tilt = (e) => {
    const el = rightRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", px * 6 + "deg");
    el.style.setProperty("--rx", -py * 6 + "deg");
  };

  const untilt = () => {
    const el = rightRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <section className="about" id="about" ref={rootRef}>
      <AboutBackground />

      <div className="about-orb o1" />
      <div className="about-orb o2" />
      <div className="about-orb o3" />

      <div className="container about-inner">
        {/* LEFT */}
        <div className="about-left">
          <p className="section-tag reveal">
            <span className="line"></span> ABOUT DEVDASH{" "}
            <span className="line"></span>
          </p>

          <h2
            className="about-title"
            aria-label="Learn Web Development The Smart Way"
          >
            <span aria-hidden="true">
              {withBreaks(HEADING.slice(0, n))}
              <span className="type-caret" />
              {n < HEADING.length && (
                <span className="ghost">{withBreaks(HEADING.slice(n))}</span>
              )}
            </span>
          </h2>

          <p className="about-desc reveal" style={{ "--d": "0.15s" }}>
            DevDash breaks web development into small daily steps: HTML in 3
            days, CSS in 4 days, then JavaScript, React, Git and Node.js. Every
            topic comes with practice tasks and a mini project, so you learn by
            building, not just by watching.
          </p>

          <div className="stats">
            {stats.map((s, i) => (
              <StatBox
                key={s.label}
                number={s.number}
                label={s.label}
                delay={0.25 + i * 0.12}
              />
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div
          className="about-right reveal"
          style={{ "--d": "0.2s" }}
          ref={rightRef}
          onMouseMove={tilt}
          onMouseLeave={untilt}
        >
          <div className="map-wrap">
            <img src="/world-map.svg" alt="" className="world-map" />
            <MapSignals />

            <div
              className="map-pin"
              style={{ left: PIN.x * 100 + "%", top: PIN.y * 100 + "%" }}
            >
              <span className="pin-ring r1" />
              <span className="pin-ring r2" />
              <span className="pin-dot" />
              <div className="map-label">Built in Lahore, Pakistan</div>
            </div>
          </div>
        </div>

        <p className="signature">DevDash</p>
      </div>
    </section>
  );
}

export default About;
