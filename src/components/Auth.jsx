import { useState, useRef, useEffect } from "react";
import "./Auth.css";
import "./Extras.css";
import { useAuth } from "../AuthContext";

const perks = [
  "Step-by-step roadmaps for every path",
  "Quick study notes for each technology",
  "Practice projects with build guides",
  "Track your learning progress",
];

const stats = [
  { num: 15, suffix: "", label: "Guides" },
  { num: 300, suffix: "+", label: "Lessons" },
  { num: 3240, suffix: "", label: "Learners" },
];

const chips = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

// Lines that the code window types by itself
const CODE_LINES = [
  "// Your journey starts here",
  'const student = "You";',
  'student.learn("HTML");',
  'student.build("Projects");',
  "student.earn(certificate); // ✓",
];

const guideNames = {
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  react: "React",
  node: "Node.js",
  express: "Express",
  mongodb: "MongoDB",
  mysql: "MySQL",
  typescript: "TypeScript",
  tailwind: "Tailwind CSS",
  git: "Git",
  github: "GitHub",
  nextjs: "Next.js",
  firebase: "Firebase",
  postman: "Postman",
};

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const strength = (p) => {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
};

const strengthLabels = ["Too weak", "Weak", "Okay", "Good", "Strong"];

const emptyForm = { name: "", email: "", password: "", confirm: "" };

const REMEMBER_KEY = "devdash-remember-email";

const readRemembered = () => {
  try {
    return localStorage.getItem(REMEMBER_KEY) || "";
  } catch {
    return "";
  }
};

// If the user came here by clicking a guide, return that guide's name
const readWantedGuide = () => {
  try {
    const next = sessionStorage.getItem("devdash-next") || "";
    const m = next.match(/#\/learn\/(\w+)/);
    return m ? guideNames[m[1]] || m[1] : "";
  } catch {
    return "";
  }
};

/* ---------- animated background ---------- */

const BG_COLORS = ["255,149,0", "59,158,255", "183,156,255"];
const BG_GLYPHS = [
  "</>",
  "{ }",
  "( )",
  "=>",
  "[ ]",
  ";",
  "#",
  "</p>",
  "fn()",
  "&&",
];

// A soft network of dots and lines that reacts to the mouse,
// with faint code symbols floating upward.
function AuthBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 0;
    let h = 0;
    let raf = 0;
    let nodes = [];
    let glyphs = [];
    const mouse = { x: -9999, y: -9999 };

    const pickColor = () =>
      Math.random() < 0.6
        ? BG_COLORS[0]
        : BG_COLORS[1 + Math.floor(Math.random() * 2)];

    const build = () => {
      const r = parent.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(24, Math.min(80, Math.round((w * h) / 20000)));

      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        c: pickColor(),
      }));

      glyphs = Array.from({ length: 12 }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vy: -(0.12 + Math.random() * 0.22),
        ph: Math.random() * 6,
        t: BG_GLYPHS[i % BG_GLYPHS.length],
        s: 12 + Math.random() * 10,
        a: 0.05 + Math.random() * 0.07,
        c: pickColor(),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      const LINK = w < 700 ? 90 : 125;
      const PULL = 150;

      // floating code symbols
      ctx.textAlign = "center";
      glyphs.forEach((g) => {
        if (!reduce) {
          g.y += g.vy;
          g.x += Math.sin(g.y * 0.01 + g.ph) * 0.15;
          if (g.y < -30) {
            g.y = h + 30;
            g.x = Math.random() * w;
          }
        }
        ctx.font = g.s + "px Consolas, monospace";
        ctx.fillStyle = "rgba(" + g.c + "," + g.a + ")";
        ctx.fillText(g.t, g.x, g.y);
      });

      // move the dots
      nodes.forEach((n) => {
        if (!reduce) {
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
        }
      });

      // lines between close dots
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = "rgba(" + a.c + "," + (1 - d / LINK) * 0.22 + ")";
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
          ctx.strokeStyle = "rgba(255,190,90," + (1 - dm / PULL) * 0.45 + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // the dots themselves, with a soft glow
      nodes.forEach((n) => {
        ctx.fillStyle = "rgba(" + n.c + ",0.85)";
        ctx.shadowColor = "rgba(" + n.c + ",0.8)";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      if (!reduce) raf = requestAnimationFrame(draw);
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

    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw();
    });
    ro.observe(parent);

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const gridMask =
    "radial-gradient(ellipse at center, #000 30%, transparent 78%)";

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        WebkitMaskImage: gridMask,
        maskImage: gridMask,
      }}
    />
  );
}

/* ---------- small hooks ---------- */

// Types the lines one character at a time, then starts again
function useTypewriter(lines, speed = 42, pause = 2200) {
  const [text, setText] = useState("");

  useEffect(() => {
    const full = lines.join("\n");
    let i = 0;
    let timer;

    const type = () => {
      i += 1;
      setText(full.slice(0, i));

      if (i < full.length) {
        timer = setTimeout(type, speed);
      } else {
        timer = setTimeout(() => {
          i = 0;
          setText("");
          timer = setTimeout(type, 500);
        }, pause);
      }
    };

    timer = setTimeout(type, 600);
    return () => clearTimeout(timer);
  }, [lines, speed, pause]);

  return text;
}

// Counts a number up from 0
function useCountUp(target, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

function StatBox({ num, suffix, label }) {
  const shown = useCountUp(num);
  return (
    <div className="auth-stat">
      <strong>
        {shown.toLocaleString()}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

/* ---------- tiny icons ---------- */
function Icon({ name }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (name === "mail")
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );

  if (name === "lock")
    return (
      <svg {...common}>
        <rect x="5" y="11" width="14" height="9" rx="3" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    );

  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-4 14.5-4 16 0" />
    </svg>
  );
}

function Auth() {
  const { user, setSession } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    email: readRemembered(),
  }));
  const [remember, setRemember] = useState(() => !!readRemembered());
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(null);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [shake, setShake] = useState(false);
  const [caps, setCaps] = useState(false);
  const [wanted] = useState(readWantedGuide);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const cardRef = useRef(null);

  const typed = useTypewriter(CODE_LINES);

  const isSignup = mode === "signup";
  const level = strength(form.password);

  const rules = [
    { id: "len", label: "8+ characters", ok: form.password.length >= 8 },
    { id: "up", label: "Capital letter", ok: /[A-Z]/.test(form.password) },
    { id: "num", label: "A number", ok: /[0-9]/.test(form.password) },
    { id: "sym", label: "A symbol", ok: /[^A-Za-z0-9]/.test(form.password) },
  ];

  const doShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const switchMode = (m) => {
    setMode(m);
    setErrors({});
    setServerError("");
    setShow(false);
    // focus the first field automatically
    setTimeout(() => {
      const el = m === "signup" ? nameRef.current : emailRef.current;
      if (el) el.focus({ preventScroll: true });
    }, 0);
  };

  // The orange spotlight follows the mouse inside the card
  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const checkCaps = (e) => {
    if (e.getModifierState) setCaps(e.getModifierState("CapsLock"));
  };

  const validate = () => {
    const err = {};
    if (isSignup && form.name.trim().length < 2)
      err.name = "Please enter your name";
    if (!emailOk(form.email)) err.email = "Enter a valid email address";
    if (isSignup) {
      if (form.password.length < 8) err.password = "Use at least 8 characters";
      if (form.confirm !== form.password)
        err.confirm = "Passwords do not match";
    } else if (!form.password) {
      err.password = "Enter your password";
    }
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    setServerError("");
    if (Object.keys(err).length) {
      doShake();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        isSignup ? "/api/auth/signup" : "/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            password: form.password,
          }),
        },
      );
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Something went wrong.");
        doShake();
        return;
      }

      // Remember only the email, never the password
      try {
        if (remember && !isSignup) {
          localStorage.setItem(REMEMBER_KEY, form.email);
        } else {
          localStorage.removeItem(REMEMBER_KEY);
        }
      } catch {}

      setSession(data.token, data.user);
      setDone({ mode, name: data.user.name });
      setForm(emptyForm);
    } catch {
      setServerError("Could not reach the server. Is the backend running?");
      doShake();
    } finally {
      setLoading(false);
    }
  };

  const eyeIcon = show ? (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.94 17.94A10.1 10.1 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <path d="M1 1l22 22" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  return (
    <section className="auth" id="contact">
      {/* animated network background */}
      <AuthBackground />

      {/* glowing background shapes */}
      <div className="auth-orb o1" />
      <div className="auth-orb o2" />
      <div className="auth-orb o3" />

      <div className="container auth-inner">
        {/* LEFT */}
        <div className="auth-left">
          <p className="section-tag">JOIN DEVDASH</p>
          <h2>
            Start Your Coding <br /> Journey <span className="hl">Today</span>
          </h2>
          <p className="auth-desc">
            Create your free account to follow the roadmaps, read quick notes
            and build practice projects at your own pace.
          </p>

          {/* live code window */}
          <div className="code-win" aria-hidden="true">
            <div className="code-bar">
              <i className="d1" />
              <i className="d2" />
              <i className="d3" />
              <span>app.js</span>
            </div>
            <pre className="code-body">
              {typed.split("\n").map((line, i) => (
                <div
                  key={i}
                  className={line.trim().startsWith("//") ? "cm" : ""}
                >
                  {line || "\u00A0"}
                </div>
              ))}
              <span className="caret" />
            </pre>
          </div>

          <ul className="perks">
            {perks.map((p, i) => (
              <li key={p} style={{ animationDelay: 0.15 * i + 0.3 + "s" }}>
                <span className="perk-check">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="auth-chips">
            {chips.map((c, i) => (
              <span key={c} style={{ animationDelay: i * 0.4 + "s" }}>
                {c}
              </span>
            ))}
          </div>

          <div className="auth-stats">
            {stats.map((s) => (
              <StatBox key={s.label} {...s} />
            ))}
          </div>
        </div>

        {/* RIGHT: CARD */}
        <div
          ref={cardRef}
          onMouseMove={handleMove}
          className={"auth-card" + (shake ? " shake" : "")}
        >
          {done || user ? (
            <div className="auth-done">
              <div className="done-icon">
                <svg viewBox="0 0 52 52" fill="none">
                  <circle className="done-ring" cx="26" cy="26" r="23" />
                  <path className="done-tick" d="M15 27l8 8 14-16" />
                </svg>
              </div>
              <h3>
                {done?.mode === "signup"
                  ? "Welcome to DevDash"
                  : "Welcome back"}
                , <span>{done?.name || user.name}</span>!
              </h3>
              <p>
                {done?.mode === "signup"
                  ? "Your account is ready. Pick a path and start learning."
                  : "You are logged in. Continue where you left off."}
              </p>
              <a
                href="#/dashboard"
                className="auth-submit"
                onClick={() => setDone(null)}
              >
                Open Dashboard
              </a>
            </div>
          ) : (
            <>
              {wanted && (
                <div className="auth-banner">
                  🔒 Please login to open the <b>{wanted}</b> guide.
                </div>
              )}

              <div className={"auth-tabs" + (isSignup ? " right" : "")}>
                <span className="tab-pill" />
                <button
                  type="button"
                  className={!isSignup ? "on" : ""}
                  onClick={() => switchMode("login")}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={isSignup ? "on" : ""}
                  onClick={() => switchMode("signup")}
                >
                  Sign Up
                </button>
              </div>

              <h3 className="auth-title" key={mode + "-t"}>
                {isSignup ? "Create your account" : "Welcome back"}
              </h3>
              <p className="auth-sub">
                {isSignup
                  ? "Join DevDash and start learning today."
                  : "Log in to continue your learning."}
              </p>

              <form onSubmit={handleSubmit} noValidate key={mode}>
                {isSignup && (
                  <div className={`field ${errors.name ? "err" : ""}`}>
                    <label htmlFor="a-name">Full Name</label>
                    <div className="inp">
                      <span className="inp-icon">
                        <Icon name="user" />
                      </span>
                      <input
                        id="a-name"
                        ref={nameRef}
                        type="text"
                        name="name"
                        placeholder="Your name"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.name && <small>{errors.name}</small>}
                  </div>
                )}

                <div className={`field ${errors.email ? "err" : ""}`}>
                  <label htmlFor="a-email">Email</label>
                  <div className="inp">
                    <span className="inp-icon">
                      <Icon name="mail" />
                    </span>
                    <input
                      id="a-email"
                      ref={emailRef}
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.email && <small>{errors.email}</small>}
                </div>

                <div className={`field ${errors.password ? "err" : ""}`}>
                  <label htmlFor="a-pass">Password</label>
                  <div className="inp">
                    <span className="inp-icon">
                      <Icon name="lock" />
                    </span>
                    <input
                      id="a-pass"
                      type={show ? "text" : "password"}
                      name="password"
                      placeholder={
                        isSignup ? "At least 8 characters" : "Your password"
                      }
                      autoComplete={
                        isSignup ? "new-password" : "current-password"
                      }
                      value={form.password}
                      onChange={handleChange}
                      onKeyUp={checkCaps}
                      onKeyDown={checkCaps}
                      onBlur={() => setCaps(false)}
                    />
                    <button
                      type="button"
                      className="pw-toggle"
                      onClick={() => setShow(!show)}
                      aria-label={show ? "Hide password" : "Show password"}
                    >
                      {eyeIcon}
                    </button>
                  </div>
                  {caps && <small className="caps">⚠ Caps Lock is on</small>}
                  {errors.password && <small>{errors.password}</small>}

                  {isSignup && form.password && (
                    <>
                      <div className="strength" data-level={level}>
                        <span className="seg"></span>
                        <span className="seg"></span>
                        <span className="seg"></span>
                        <span className="seg"></span>
                        <em>{strengthLabels[level]}</em>
                      </div>

                      <ul className="rules">
                        {rules.map((r) => (
                          <li key={r.id} className={r.ok ? "ok" : ""}>
                            <i>{r.ok ? "✓" : "○"}</i> {r.label}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>

                {isSignup && (
                  <div className={`field ${errors.confirm ? "err" : ""}`}>
                    <label htmlFor="a-confirm">Confirm Password</label>
                    <div className="inp">
                      <span className="inp-icon">
                        <Icon name="lock" />
                      </span>
                      <input
                        id="a-confirm"
                        type={show ? "text" : "password"}
                        name="confirm"
                        placeholder="Type it again"
                        autoComplete="new-password"
                        value={form.confirm}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.confirm && <small>{errors.confirm}</small>}
                  </div>
                )}

                {!isSignup && (
                  <label className="remember">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                    />
                    <span className="box" />
                    Remember my email
                  </label>
                )}

                {serverError && <p className="server-error">{serverError}</p>}

                <button
                  type="submit"
                  className="auth-submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spin"></span>
                      Please wait...
                    </>
                  ) : isSignup ? (
                    "Create Account →"
                  ) : (
                    "Login →"
                  )}
                </button>
              </form>

              <p className="auth-switch">
                {isSignup ? "Already have an account?" : "New to DevDash?"}{" "}
                <button
                  type="button"
                  onClick={() => switchMode(isSignup ? "login" : "signup")}
                >
                  {isSignup ? "Login" : "Sign Up"}
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Auth;
