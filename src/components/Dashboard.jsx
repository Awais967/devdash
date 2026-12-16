import { useEffect, useMemo, useState } from "react";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import "./Dashboard.css";

const topics = [
  "html",
  "css",
  "javascript",
  "react",
  "node",
  "express",
  "mongodb",
  "mysql",
  "typescript",
  "tailwind",
  "git",
  "github",
  "nextjs",
  "firebase",
  "postman",
];

const topicNames = {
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

const topicIcons = {
  html: "🌐",
  css: "🎨",
  javascript: "⚡",
  react: "⚛️",
  node: "🟢",
  express: "🚀",
  mongodb: "🍃",
  mysql: "🗄️",
  typescript: "🔷",
  tailwind: "💨",
  git: "📦",
  github: "🐙",
  nextjs: "▲",
  firebase: "🔥",
  postman: "📮",
};

// Every technology gets its own color
const topicColors = {
  html: "#ff7a2f",
  css: "#3b9eff",
  javascript: "#ffcb2b",
  react: "#22d3ee",
  node: "#4ade80",
  express: "#a3a3b8",
  mongodb: "#34d399",
  mysql: "#60a5fa",
  typescript: "#4f8dff",
  tailwind: "#2dd4bf",
  git: "#ff6a4d",
  github: "#b79cff",
  nextjs: "#e5e7eb",
  firebase: "#ffb02e",
  postman: "#ff7a45",
};

// The four languages needed for the certificate (same as Certificate.jsx)
const CERT_LANGS = ["html", "css", "javascript", "react"];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "progress", label: "In progress" },
  { id: "done", label: "Completed" },
  { id: "new", label: "Not started" },
];

const readLocal = () => {
  const out = {};

  topics.forEach((topic) => {
    try {
      const data =
        JSON.parse(localStorage.getItem(`devdash-${topic}-learned`)) || [];

      if (Array.isArray(data) && data.length) {
        out[topic] = new Set(data);
      }
    } catch {
      out[topic] = new Set();
    }
  });

  return out;
};

const readTotals = () => {
  const out = {};

  topics.forEach((topic) => {
    const count = Number(localStorage.getItem(`dd-total-${topic}`));
    if (count > 0) out[topic] = count;
  });

  return out;
};

const nameOf = (topic = "") =>
  topicNames[topic] || topic.charAt(0).toUpperCase() + topic.slice(1);

const formatDate = (date) => {
  if (!date) return "Recently";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Recently";

  return parsed.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
  });
};

// Numbers count up from 0 when the dashboard opens
function useCountUp(target, duration = 900) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

function StatCard({ label, value, total, note, icon, color }) {
  const shown = useCountUp(value);

  return (
    <div className="dd-stat" style={{ "--c": color }}>
      <div className="dd-stat-top">
        <span>{label}</span>
        <div className="dd-stat-icon">{icon}</div>
      </div>
      <strong>
        {shown}
        {total !== undefined && <em> / {total}</em>}
      </strong>
      <small>{note}</small>
    </div>
  );
}

export default function Dashboard() {
  const { user, ready } = useAuth();

  const [map, setMap] = useState(readLocal);
  const [totals, setTotals] = useState(readTotals);
  const [recent, setRecent] = useState([]);
  const [serverItems, setServerItems] = useState([]);
  const [online, setOnline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [hoverDay, setHoverDay] = useState(null);

  const loadProgress = async () => {
    setMap(readLocal());
    setTotals(readTotals());

    try {
      const data = await api("/progress");
      const items = Array.isArray(data?.items) ? data.items : [];

      const merged = readLocal();

      items
        .filter((item) => item.lesson !== "guide")
        .forEach((item) => {
          const topic = item.topic?.toLowerCase();

          if (!topic) return;

          merged[topic] = merged[topic] || new Set();
          merged[topic].add(item.lesson);
        });

      setMap(merged);
      setServerItems(items.filter((i) => i.lesson !== "guide"));
      setRecent(
        items
          .filter((i) => i.lesson !== "guide")
          .sort((a, b) => new Date(b.done_at) - new Date(a.done_at))
          .slice(0, 6),
      );

      setOnline(true);
    } catch {
      setOnline(false);
      setServerItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    loadProgress();
  }, [user]);

  const rows = useMemo(() => {
    return topics.map((topic) => {
      const count = map[topic]?.size || 0;
      const total = totals[topic] || 0;

      const percent = total
        ? Math.min(100, Math.round((count / total) * 100))
        : 0;

      return {
        topic,
        count,
        total,
        percent,
        done: total > 0 && count >= total,
      };
    });
  }, [map, totals]);

  const learned = rows.reduce((sum, row) => sum + row.count, 0);
  const started = rows.filter((row) => row.count > 0).length;
  const completed = rows.filter((row) => row.done).length;

  const totalLessons = rows.reduce((sum, row) => sum + row.total, 0);

  const overallProgress = totalLessons
    ? Math.min(100, Math.round((learned / totalLessons) * 100))
    : 0;

  const overallShown = useCountUp(overallProgress, 1100);

  const filteredRows = rows.filter((row) => {
    const text = (row.topic + " " + nameOf(row.topic)).toLowerCase();
    if (!text.includes(search.toLowerCase())) return false;
    if (filter === "progress") return row.count > 0 && !row.done;
    if (filter === "done") return row.done;
    if (filter === "new") return row.count === 0;
    return true;
  });

  const continueTopic =
    rows.find((row) => row.count > 0 && !row.done) ||
    rows.find((row) => !row.done) ||
    rows[0];

  // Certificate progress (4 languages)
  const certRows = CERT_LANGS.map((id) => rows.find((r) => r.topic === id));
  const certDone = certRows.filter((r) => r && r.done).length;
  const certAll = certDone === CERT_LANGS.length;

  // Last 7 days activity from actual database records
  const weeklyActivity = useMemo(() => {
    const today = new Date();
    const days = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const nextDate = new Date(date);
      nextDate.setDate(date.getDate() + 1);

      const count = serverItems.filter((item) => {
        const created = new Date(item.done_at);

        return (
          !Number.isNaN(created.getTime()) &&
          created >= date &&
          created < nextDate
        );
      }).length;

      days.push({
        label: date.toLocaleDateString("en-US", { weekday: "short" }),
        full: date.toLocaleDateString("en-US", {
          weekday: "long",
          day: "numeric",
          month: "short",
        }),
        count,
        today: i === 0,
      });
    }

    return days;
  }, [serverItems]);

  const maxActivity = Math.max(1, ...weeklyActivity.map((day) => day.count));
  const weekTotal = weeklyActivity.reduce((sum, d) => sum + d.count, 0);
  const bestDay = weeklyActivity.reduce(
    (best, d) => (d.count > best.count ? d : best),
    weeklyActivity[0] || { count: 0, label: "-" },
  );

  const badges = [
    {
      icon: "🌱",
      title: "First Step",
      text: "Complete your first lesson",
      on: learned >= 1,
      color: "#4ade80",
    },
    {
      icon: "🔥",
      title: "Getting Started",
      text: "Complete 5 lessons",
      on: learned >= 5,
      color: "#ff7a2f",
    },
    {
      icon: "🧭",
      title: "Explorer",
      text: "Start 5 different topics",
      on: started >= 5,
      color: "#22d3ee",
    },
    {
      icon: "🏆",
      title: "Dedicated Learner",
      text: "Complete 25 lessons",
      on: learned >= 25,
      color: "#ffcb2b",
    },
    {
      icon: "👑",
      title: "Topic Master",
      text: "Complete an entire topic",
      on: completed >= 1,
      color: "#b79cff",
    },
    {
      icon: "🎓",
      title: "Certified",
      text: "Finish HTML, CSS, JavaScript and React",
      on: certAll,
      color: "#3b9eff",
    },
  ];
  const unlocked = badges.filter((b) => b.on).length;

  if (!ready) {
    return (
      <div className="dd-loading">
        <div className="dd-spinner" />
        <p>Preparing your dashboard...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="dd-login">
        <div className="dd-login-icon">🔐</div>
        <h2>Login Required</h2>
        <p>Please login to access your learning dashboard.</p>
        <a href="#/contact" className="dd-primary-btn">
          Login to DevDash
        </a>
      </div>
    );
  }

  const heroColor = topicColors[continueTopic?.topic] || "#ff9500";

  return (
    <main className="dd-dashboard">
      {/* TOP HEADER */}
      <div className="dd-topbar">
        <div>
          <span className="dd-eyebrow">YOUR PERSONAL SPACE</span>
          <h1>Learning Dashboard</h1>
          <p>Track your journey. Build your future.</p>
        </div>

        <button
          className="dd-refresh"
          onClick={loadProgress}
          disabled={loading}
          type="button"
        >
          <span className={loading ? "dd-spin" : ""}>↻</span>{" "}
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {/* WELCOME HERO */}
      <section className="dd-hero" style={{ "--c": heroColor }}>
        <div className="dd-hero-content">
          <span className="dd-gold-tag">✦ YOUR LEARNING JOURNEY</span>

          <h2>
            Welcome back,
            <br />
            <span>{user.name}</span>
          </h2>

          <p>
            Every lesson takes you one step closer to becoming a better
            developer. Keep learning and keep growing.
          </p>

          <div className="dd-hero-chips">
            <span>📘 {learned} lessons</span>
            <span>🧩 {started} topics started</span>
            <span>
              🏅 {unlocked} / {badges.length} badges
            </span>
          </div>

          <a
            href={`#/learn/${continueTopic?.topic || "html"}`}
            className="dd-primary-btn"
          >
            Continue {nameOf(continueTopic?.topic)} <span>→</span>
          </a>
        </div>

        <div className="dd-hero-visual">
          <div className="dd-orbit dd-orbit-one" />
          <div className="dd-orbit dd-orbit-two" />

          <div className="dd-hero-logo">
            <span>DD</span>
          </div>

          <div className="dd-hero-caption">
            <span>DEV DASH</span>
            <small>LEARN. BUILD. GROW.</small>
          </div>
        </div>
      </section>

      {/* CONNECTION STATUS */}
      {!online && (
        <div className="dd-status">
          <span>●</span>
          Database connection unavailable. Showing browser-saved progress.
        </div>
      )}

      {/* STATISTICS */}
      <section className="dd-section">
        <div className="dd-section-heading">
          <div>
            <span className="dd-eyebrow">YOUR PERFORMANCE</span>
            <h2>Learning Overview</h2>
          </div>
          <span className="dd-live">
            <i /> {online ? "Synced" : "Local data"}
          </span>
        </div>

        <div className="dd-stats-grid">
          <StatCard
            label="Total Lessons Learned"
            value={learned}
            note="Lessons completed"
            icon="📘"
            color="#ff9f0a"
          />
          <StatCard
            label="Topics Started"
            value={started}
            total={topics.length}
            note="Topics in progress"
            icon="🧩"
            color="#22d3ee"
          />
          <StatCard
            label="Topics Completed"
            value={completed}
            total={topics.length}
            note="Fully completed topics"
            icon="✅"
            color="#4ade80"
          />
          <StatCard
            label="Overall Progress"
            value={overallProgress}
            note={
              totalLessons
                ? "Across recorded lessons"
                : "Open guides to calculate"
            }
            icon="📈"
            color="#b79cff"
          />
        </div>
      </section>

      {/* ANALYTICS */}
      <section className="dd-analytics-grid">
        <div className="dd-panel">
          <div className="dd-panel-heading">
            <div>
              <span className="dd-eyebrow">ACTIVITY TRACKER</span>
              <h3>Weekly Learning Activity</h3>
            </div>
            <div className="dd-mini-stats">
              <span>
                <b>{weekTotal}</b> this week
              </span>
              <span>
                Best: <b>{bestDay.count ? bestDay.label : "-"}</b>
              </span>
            </div>
          </div>

          {online ? (
            <>
              <div className="dd-chart">
                {weeklyActivity.map((day, index) => (
                  <div
                    className={"dd-chart-column" + (day.today ? " today" : "")}
                    key={index}
                    onMouseEnter={() => setHoverDay(index)}
                    onMouseLeave={() => setHoverDay(null)}
                  >
                    {hoverDay === index && (
                      <div className="dd-tip">
                        <b>{day.full}</b>
                        <span>
                          {day.count} {day.count === 1 ? "lesson" : "lessons"}
                        </span>
                      </div>
                    )}

                    <div className="dd-chart-value">
                      {day.count > 0 ? day.count : ""}
                    </div>

                    <div className="dd-chart-track">
                      <div
                        className={
                          "dd-chart-bar" + (day.count ? " dd-chart-active" : "")
                        }
                        style={{
                          height: day.count
                            ? `${Math.max(12, (day.count / maxActivity) * 100)}%`
                            : "5px",
                        }}
                      />
                    </div>

                    <span>{day.today ? "Today" : day.label}</span>
                  </div>
                ))}
              </div>

              <p className="dd-chart-note">
                {weekTotal
                  ? "Your completed lessons over the last 7 days. Hover a bar for details."
                  : "No lessons this week yet. Finish one lesson and watch the chart grow!"}
              </p>
            </>
          ) : (
            <div className="dd-empty">
              <span>📊</span>
              <p>
                Weekly analytics will appear when database sync is available.
              </p>
            </div>
          )}
        </div>

        <div className="dd-panel dd-overall-panel">
          <div className="dd-panel-heading">
            <div>
              <span className="dd-eyebrow">YOUR ACHIEVEMENT</span>
              <h3>Overall Learning Progress</h3>
            </div>
          </div>

          <div
            className="dd-progress-circle"
            style={{ "--progress": `${overallProgress * 3.6}deg` }}
          >
            <div className="dd-circle-inner">
              <strong>{overallShown}%</strong>
              <span>COMPLETED</span>
            </div>
          </div>

          <p className="dd-circle-caption">
            {totalLessons
              ? `${learned} of ${totalLessons} recorded lessons learned`
              : "Start exploring your learning guides."}
          </p>
        </div>
      </section>

      {/* CERTIFICATE + CONTINUE */}
      <section className="dd-two-grid">
        <div className="dd-cert-card">
          <div className="dd-cert-head">
            <div className="dd-cert-icon">🎓</div>
            <div>
              <span className="dd-eyebrow">CERTIFICATE</span>
              <h3>Four Languages Certificate</h3>
            </div>
          </div>

          <div className="dd-cert-list">
            {certRows.map((r) => (
              <a
                href={`#/learn/${r.topic}`}
                key={r.topic}
                className="dd-cert-row"
                style={{ "--c": topicColors[r.topic] }}
              >
                <span className="dd-cert-name">
                  {r.done ? "✅" : topicIcons[r.topic]} {nameOf(r.topic)}
                </span>
                <div className="dd-cert-bar">
                  <span style={{ width: `${r.percent}%` }} />
                </div>
                <b>{r.total ? `${r.percent}%` : "-"}</b>
              </a>
            ))}
          </div>

          <a
            href="#/certificate"
            className={certAll ? "dd-primary-btn" : "dd-outline-btn"}
          >
            {certAll
              ? "Get your certificate →"
              : `${certDone} / ${CERT_LANGS.length} languages complete`}
          </a>
        </div>

        <div
          className="dd-continue-card"
          style={{ "--c": topicColors[continueTopic?.topic] || "#ff9500" }}
        >
          <span className="dd-eyebrow">PICK UP WHERE YOU LEFT OFF</span>

          <div className="dd-continue-main">
            <div className="dd-continue-icon">
              {topicIcons[continueTopic?.topic] || "💻"}
            </div>

            <div className="dd-continue-info">
              <small>RECOMMENDED NEXT TOPIC</small>
              <h3>{nameOf(continueTopic?.topic || "html")}</h3>
              <p>
                {continueTopic?.count || 0} lessons learned
                {continueTopic?.total ? ` out of ${continueTopic.total}` : ""}
              </p>
            </div>
          </div>

          <div className="dd-topic-bar">
            <span style={{ width: `${continueTopic?.percent || 0}%` }} />
          </div>

          <a
            href={`#/learn/${continueTopic?.topic || "html"}`}
            className="dd-outline-btn"
          >
            Start Learning <span>→</span>
          </a>
        </div>
      </section>

      {/* ALL TOPICS */}
      <section className="dd-section">
        <div className="dd-section-heading dd-topic-heading">
          <div>
            <span className="dd-eyebrow">YOUR DEVELOPER ROADMAP</span>
            <h2>My Learning Topics</h2>
            <p>Explore and track your progress in every technology.</p>
          </div>

          <div className="dd-search">
            <span>🔍</span>
            <input
              type="search"
              placeholder="Search topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="dd-filters">
          {FILTERS.map((f) => (
            <button
              type="button"
              key={f.id}
              className={filter === f.id ? "on" : ""}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="dd-topics-grid">
          {filteredRows.map((row) => (
            <a
              href={`#/learn/${row.topic}`}
              className="dd-topic-card"
              key={row.topic}
              style={{ "--c": topicColors[row.topic] }}
            >
              <div className="dd-topic-top">
                <div className="dd-topic-icon">{topicIcons[row.topic]}</div>

                {row.done ? (
                  <span className="dd-completed-badge">✓ Completed</span>
                ) : (
                  <span className="dd-topic-arrow">↗</span>
                )}
              </div>

              <h3>{nameOf(row.topic)}</h3>

              <div className="dd-topic-meta">
                <span>{row.count} lessons learned</span>
                <strong>{row.total ? `${row.percent}%` : "-"}</strong>
              </div>

              <div className="dd-topic-bar">
                <span style={{ width: `${row.percent}%` }} />
              </div>

              <small>
                {row.total
                  ? `${row.count} / ${row.total} lessons`
                  : "Open guide to calculate progress"}
              </small>
            </a>
          ))}
        </div>

        {filteredRows.length === 0 && (
          <div className="dd-empty">
            <span>🔎</span>
            <p>No topics found. Try another search or filter.</p>
          </div>
        )}
      </section>

      {/* ACHIEVEMENTS */}
      <section className="dd-section">
        <div className="dd-section-heading">
          <div>
            <span className="dd-eyebrow">MILESTONES</span>
            <h2>Your Achievements</h2>
          </div>
          <span className="dd-live">
            <i /> {unlocked} / {badges.length} unlocked
          </span>
        </div>

        <div className="dd-achievements">
          {badges.map((b) => (
            <div
              key={b.title}
              className={"dd-achievement" + (b.on ? " unlocked" : "")}
              style={{ "--c": b.color }}
            >
              <span className="dd-badge-icon">{b.icon}</span>
              <div>
                <h4>{b.title}</h4>
                <p>{b.text}</p>
              </div>
              <b>{b.on ? "UNLOCKED" : "LOCKED"}</b>
            </div>
          ))}
        </div>
      </section>

      {/* RECENT ACTIVITY */}
      <section className="dd-section">
        <div className="dd-section-heading">
          <div>
            <span className="dd-eyebrow">YOUR LATEST WORK</span>
            <h2>Recent Learning Activity</h2>
          </div>
        </div>

        <div className="dd-panel dd-recent-panel">
          {recent.length > 0 ? (
            recent.map((item, index) => (
              <div
                className="dd-recent-item"
                key={item.topic + item.lesson + index}
                style={{
                  "--c": topicColors[item.topic?.toLowerCase()] || "#ff9500",
                }}
              >
                <div className="dd-recent-icon">✓</div>

                <div className="dd-recent-info">
                  <h4>{item.lesson}</h4>
                  <span>{nameOf(item.topic?.toLowerCase())}</span>
                </div>

                <time>{formatDate(item.done_at)}</time>
              </div>
            ))
          ) : (
            <div className="dd-empty">
              <span>✨</span>
              <p>Your completed lessons will appear here.</p>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="dd-footer">
        <div className="dd-footer-logo">
          <span>DD</span> DevDash
        </div>
        <p>Learn. Build. Grow. Your developer journey starts here.</p>
        <span>© {new Date().getFullYear()} DevDash</span>
      </footer>
    </main>
  );
}
