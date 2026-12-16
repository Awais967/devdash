import { useEffect, useMemo, useState } from "react";
import "./HtmlGuide.css";
import "./RefGuide.css";
import notesData from "../Data/tagNotes";
import introData from "../Data/introContent";
import { api } from "../api";
import { useAuth } from "../AuthContext";

const load = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

/* ---------- Practice check ----------
   The lesson is marked as learned when the learner types the WHOLE code.
   Spaces, line breaks, letter case and quote style are ignored. */
const norm = (s) =>
  s
    .toLowerCase()
    .replace(/\.\.\./g, "")
    .replace(/\s+/g, "")
    .replace(/'/g, '"');

function matchPercent(input, target) {
  const a = norm(input);
  const b = norm(target);
  if (!b) return 0;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return Math.round((i / b.length) * 100);
}

const isCorrect = (input, target) => {
  const b = norm(target);
  return b.length > 0 && norm(input).includes(b);
};

// Element name used to find extra notes, e.g. "<h1> - <h6>" gives "h1"
const elName = (tag) => {
  const m = tag.match(/<!?\/?([a-z][a-z0-9]*)/i);
  return m ? m[1].toLowerCase() : tag.toLowerCase().trim();
};

const trimLines = (code, n = 20) => {
  const lines = (code || "").trimEnd().split("\n");
  return lines.slice(0, n).join("\n") + (lines.length > n ? "\n..." : "");
};

const langOf = (t) =>
  t.lang ||
  (t.react ? "React (JSX)" : t.run ? "JavaScript" : t.html ? "CSS" : "HTML");

/* ---------- Addresses ----------
   Guide list:   #/learn/html
   Overview:     #/learn/html/overview
   A tag page:   #/learn/html/3-title                                  */
const parseHash = (hash) => {
  const m = hash.match(/^(#\/learn\/[^/]+)(?:\/([\w-]+))?/);
  return { base: m ? m[1] : "#/learn", part: m && m[2] ? m[2] : "" };
};

const slugOf = (t, i) =>
  `${i + 1}-${
    t.tag
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item"
  }`;

function CopyBtn({ text }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="rg-btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setOk(true);
          setTimeout(() => setOk(false), 1500);
        } catch {}
      }}
    >
      {ok ? "Copied ✓" : "Copy"}
    </button>
  );
}

function CodeBlock({ lang, code }) {
  return (
    <div className="rg-code">
      <div className="rg-code-bar">
        <span>{lang}</span>
        <CopyBtn text={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* ---------- Try it Yourself: opens the editor page in a new tab ---------- */
function TryButton({ t, id }) {
  const open = () => {
    const payload = {
      id,
      tag: t.tag,
      title: t.name,
      lang: langOf(t),
      code: t.code,
      html: t.html || "",
      preview: t.preview || "",
      kind: t.tw
        ? "tw"
        : t.react
          ? "react"
          : t.run
            ? "js"
            : t.html
              ? "css"
              : "html",
      back: window.location.hash,
    };
    try {
      localStorage.setItem("devdash-try-payload", JSON.stringify(payload));
    } catch {}
    window.open("/try.html", "_blank");
  };
  return (
    <button type="button" className="rg-tryit" onClick={open}>
      Try it Yourself »
    </button>
  );
}

/* ---------- Practice: type the full code, the lesson is marked automatically ---------- */
function Practice({ code, learned, onPass, onReset }) {
  const [text, setText] = useState("");
  const ok = isCorrect(text, code);
  const percent = learned ? 100 : matchPercent(text, code);

  useEffect(() => {
    if (ok && !learned) onPass();
  }, [ok, learned]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`rg-pr ${learned ? "done" : ""}`}>
      <div className="rg-pr-bar">
        <span>Practice: type the full code yourself</span>
        {learned && (
          <button
            type="button"
            className="rg-btn"
            onClick={() => {
              setText("");
              onReset();
            }}
          >
            Reset
          </button>
        )}
      </div>
      <div className="rg-pr-body">
        <span>&gt;</span>
        <textarea
          value={text}
          spellCheck={false}
          placeholder="Type the code from the Example above..."
          onChange={(e) => setText(e.target.value)}
          onPaste={(e) => e.preventDefault()}
        />
      </div>
      <div className="rg-meter">
        <span style={{ width: percent + "%" }} />
      </div>
      <p className="rg-pr-msg">
        {learned
          ? "✓ Correct! This lesson is marked as learned."
          : `${percent}% matched. Type the complete code yourself (pasting is disabled). The lesson is marked as learned automatically.`}
      </p>
    </div>
  );
}

function MyNotes({ storeKey }) {
  const [text, setText] = useState(() => {
    try {
      return localStorage.getItem(storeKey) || "";
    } catch {
      return "";
    }
  });
  useEffect(() => {
    try {
      if (text) localStorage.setItem(storeKey, text);
      else localStorage.removeItem(storeKey);
    } catch {}
  }, [text, storeKey]);
  return (
    <div className="rg-mynotes">
      <h3 className="rg-h">My notes</h3>
      <textarea
        value={text}
        placeholder="Write your own notes here. They are saved in this browser."
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}

/* ---------- Overview page: everything about the language and a summary of every tag ---------- */
function IntroPage({
  id,
  title,
  unit,
  data,
  groups,
  learned,
  onOpen,
  starter,
  starterTitle,
  starterText,
  starterLang,
  extra,
  mistakes,
  practice,
  onStart,
}) {
  const single = unit.replace(/s$/, "");
  return (
    <>
      <div className="rg-panel rg-intro rg-wide">
        <h2>Overview</h2>
        {data?.lead && <p className="rg-ilead">{data.lead}</p>}

        {data?.sections.map((s, n) => (
          <section key={n} className="rg-isec">
            <h3>{s.heading}</h3>
            {(s.text || []).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {s.list && (
              <ul>
                {s.list.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            )}
            {s.steps && (
              <ol className="rg-steps">
                {s.steps.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ol>
            )}
            {s.code && (
              <>
                <CodeBlock lang={s.code.lang} code={s.code.text} />
                {s.code.try && (
                  <TryButton
                    id={id}
                    t={{
                      tag: "intro-" + n,
                      name: s.heading,
                      lang: s.code.lang,
                      code: s.code.text,
                    }}
                  />
                )}
              </>
            )}
            {s.table && (
              <table className="rg-attrs">
                <thead>
                  <tr>
                    {s.table.head.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r, i) => (
                    <tr key={i}>
                      {r.map((c, j) => (
                        <td key={j}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ))}

        {!data && starter && (
          <section className="rg-isec">
            <h3>{starterTitle}</h3>
            <p>{starterText}</p>
            <CodeBlock lang={starterLang} code={starter} />
          </section>
        )}

        {/* A summary of every tag in this guide */}
        <section className="rg-isec">
          <h3>
            All {title} {unit} at a glance
          </h3>
          <p>Click any {single} to open its full lesson.</p>
          {groups.map((g) => (
            <div key={g.id}>
              <h4 className="rg-sub">{g.title}</h4>
              <table className="rg-attrs">
                <thead>
                  <tr>
                    <th>{single[0].toUpperCase() + single.slice(1)}</th>
                    <th>Name</th>
                    <th>What it does</th>
                  </tr>
                </thead>
                <tbody>
                  {g.tags.map((t) => (
                    <tr key={t.tag}>
                      <td>
                        <button
                          type="button"
                          className="rg-link"
                          onClick={() => onOpen(t)}
                        >
                          {t.tag}
                        </button>
                        {learned.includes(t.tag) && (
                          <span className="rg-link-tick">✓</span>
                        )}
                      </td>
                      <td>{t.name}</td>
                      <td>{t.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </section>
      </div>

      <div className="rg-wide">{extra}</div>

      <div className="rg-panel rg-wide">
        <h2>Common mistakes</h2>
        <ul>
          {mistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
      <div className="rg-panel rg-wide">
        <h2>Practice tasks</h2>
        <ul>
          {practice.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      <div className="rg-wide">
        <button type="button" className="rg-tryit start" onClick={onStart}>
          Start learning →
        </button>
      </div>
    </>
  );
}

export default function RefGuide({
  id,
  title,
  accent,
  tag,
  lead,
  unit,
  starter,
  starterTitle,
  starterText,
  starterLang,
  extra,
  categories,
  mistakes,
  practice,
}) {
  const { user } = useAuth();
  const KEY = `devdash-${id}-learned`;
  const [learned, setLearned] = useState(() => load(KEY));
  const [query, setQuery] = useState("");
  const [hash, setHash] = useState(window.location.hash);

  // Every page has its own address, so the Back button works
  useEffect(() => {
    const onHash = () => {
      setHash(window.location.hash);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Keep a copy of the progress in this browser
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(learned));
    } catch {}
  }, [learned, KEY]);

  // After login: load progress from the database and upload any local progress
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    api("/progress")
      .then(async (d) => {
        const server = d.items
          .filter((i) => i.topic === id)
          .map((i) => i.lesson);
        const local = load(KEY);
        const missing = local.filter((x) => !server.includes(x));
        await Promise.all(
          missing.map((lesson) =>
            api("/progress", {
              method: "POST",
              body: { topic: id, lesson },
            }).catch(() => {}),
          ),
        );
        if (!cancelled) setLearned([...new Set([...server, ...local])]);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user, id, KEY]);

  const markLearned = (name) => {
    setLearned((l) => (l.includes(name) ? l : [...l, name]));
    if (user)
      api("/progress", {
        method: "POST",
        body: { topic: id, lesson: name },
      }).catch(() => {});
  };
  const resetLearned = (name) => {
    setLearned((l) => l.filter((x) => x !== name));
    if (user)
      api(`/progress?topic=${id}&lesson=${encodeURIComponent(name)}`, {
        method: "DELETE",
      }).catch(() => {});
  };

  const flat = useMemo(
    () =>
      categories
        .flatMap((c) => c.tags.map((t) => ({ ...t, _cat: c.title })))
        .map((t, i) => ({ ...t, _i: i })),
    [categories],
  );
  const indexOf = useMemo(
    () => new Map(flat.map((t) => [t.tag, t._i])),
    [flat],
  );

  // Categories with the position of every tag attached
  const groups = useMemo(
    () =>
      categories.map((c) => ({
        ...c,
        tags: c.tags.map((t) => ({ ...t, _i: indexOf.get(t.tag) })),
      })),
    [categories, indexOf],
  );

  const total = flat.length;
  const doneCount = flat.filter((t) => learned.includes(t.tag)).length;
  const percent = total ? Math.round((doneCount / total) * 100) : 0;

  // The Dashboard uses this to show real percentages
  useEffect(() => {
    try {
      localStorage.setItem(`dd-total-${id}`, String(total));
    } catch {}
  }, [id, total]);

  // Which page are we on?
  const { base, part } = parseHash(hash);
  const tagIdx = /^\d+-/.test(part) ? parseInt(part, 10) - 1 : -1;
  const current = tagIdx >= 0 ? flat[tagIdx] || null : null;
  const view = part === "overview" ? "overview" : current ? "tag" : "list";

  const go = (p) => {
    window.location.hash = p ? `${base}/${p}` : base;
  };
  const openTag = (t) => go(slugOf(t, t._i));

  const prev = current && current._i > 0 ? flat[current._i - 1] : null;
  const next =
    current && current._i < flat.length - 1 ? flat[current._i + 1] : null;
  const notes = current ? (notesData[id] || {})[elName(current.tag)] : null;
  const isDone = current ? learned.includes(current.tag) : false;

  const q = query.trim().toLowerCase();
  const shown = groups
    .map((c) => ({
      ...c,
      tags: c.tags.filter(
        (t) =>
          !q || (t.tag + " " + t.name + " " + t.what).toLowerCase().includes(q),
      ),
    }))
    .filter((c) => c.tags.length);

  /* ================= PAGE 1: the guide list (one line per tag) ================= */
  if (view === "list") {
    return (
      <section className="rg">
        <div className="container">
          <button
            type="button"
            className="rg-back"
            onClick={() => (window.location.hash = "#/learn")}
          >
            ← Back to Technologies
          </button>

          <div className="rg-hero">
            <div>
              <p className="section-tag">
                <span className="line"></span> {tag}{" "}
                <span className="line"></span>
              </p>
              <h1>
                {title} <span>{accent}</span>
              </h1>
              <p className="rg-lead">{lead}</p>
            </div>
            <div className="rg-progress">
              <div className="rg-progress-top">
                <strong>{percent}%</strong>
                <span>
                  {doneCount} / {total} {unit} learned
                </span>
              </div>
              <div className="rg-bar">
                <span style={{ width: percent + "%" }} />
              </div>
            </div>
          </div>

          <div className="rg-index">
            <input
              className="rg-search"
              placeholder={`Search ${unit}...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {!q && (
              <div className="rg-rows" style={{ marginBottom: 8 }}>
                <button
                  type="button"
                  className="rg-row intro"
                  onClick={() => go("overview")}
                >
                  <code>Start here</code>
                  <span className="nm">Overview</span>
                  <span className="wh">
                    Everything about {title} in one place: what it is, how it
                    works and a summary of every {unit.replace(/s$/, "")}.
                  </span>
                  <span className="st" />
                </button>
              </div>
            )}

            {shown.length === 0 && (
              <p style={{ opacity: 0.6 }}>Nothing found for "{query}".</p>
            )}

            {shown.map((c) => (
              <div key={c.id}>
                <h2 className="rg-cat">{c.title}</h2>
                <div className="rg-rows">
                  {c.tags.map((t) => (
                    <button
                      type="button"
                      key={t.tag}
                      className="rg-row"
                      onClick={() => openTag(t)}
                    >
                      <code>{t.tag}</code>
                      <span className="nm">{t.name}</span>
                      <span className="wh">{t.what}</span>
                      <span className="st">
                        {learned.includes(t.tag) ? "✓ Learned" : ""}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ================= PAGE 2: the Overview (full page) ================= */
  if (view === "overview") {
    return (
      <section className="rg">
        <div className="container">
          <div className="rg-topbar">
            <button type="button" className="rg-back" onClick={() => go("")}>
              ← {title} {accent}
            </button>
            <span className="rg-crumb">
              {title} › <b>Overview</b>
            </span>
            <div className="rg-topnav">
              {flat[0] && (
                <button
                  type="button"
                  className="rg-btn"
                  onClick={() => openTag(flat[0])}
                >
                  {flat[0].tag} →
                </button>
              )}
            </div>
          </div>

          <IntroPage
            id={id}
            title={title}
            unit={unit}
            data={introData[id]}
            groups={groups}
            learned={learned}
            onOpen={openTag}
            starter={starter}
            starterTitle={starterTitle}
            starterText={starterText}
            starterLang={starterLang}
            extra={extra}
            mistakes={mistakes}
            practice={practice}
            onStart={() => flat[0] && openTag(flat[0])}
          />
        </div>
      </section>
    );
  }

  /* ================= PAGE 3: one tag (full page) ================= */
  return (
    <section className="rg">
      <div className="container">
        <div className="rg-topbar">
          <button type="button" className="rg-back" onClick={() => go("")}>
            ← {title} {accent}
          </button>
          <span className="rg-crumb">
            {title} › {current._cat} › <b>{current.tag}</b>
          </span>
          <div className="rg-topnav">
            {prev && (
              <button
                type="button"
                className="rg-btn"
                onClick={() => openTag(prev)}
              >
                ← Previous
              </button>
            )}
            {next && (
              <button
                type="button"
                className="rg-btn"
                onClick={() => openTag(next)}
              >
                Next →
              </button>
            )}
          </div>
        </div>

        <article className="rg-panel rg-wide">
          <div className="rg-title">
            <code className="rg-tag">{current.tag}</code>
            <h2>{current.name}</h2>
            <span className={`rg-chip ${isDone ? "on" : ""}`}>
              {isDone ? "✓ Learned" : "Not learned yet"}
            </span>
          </div>

          <h3 className="rg-h">Definition and usage</h3>
          <p>{current.what}</p>
          {current.use && (
            <p>
              <strong>Used for:</strong> {current.use}
            </p>
          )}
          <p style={{ opacity: 0.6, fontSize: "0.85rem" }}>
            Category: {current._cat}
          </p>

          <h3 className="rg-h">Example</h3>
          <CodeBlock lang={langOf(current)} code={trimLines(current.code)} />
          {current.html && (
            <div style={{ marginTop: 12 }}>
              <CodeBlock lang="HTML" code={trimLines(current.html)} />
            </div>
          )}
          {!current.noPreview && <TryButton t={current} id={id} />}

          {current.noPreview && current.out && (
            <>
              <h3 className="rg-h">Terminal output</h3>
              <CodeBlock lang="Terminal" code={current.out} />
            </>
          )}

          {notes?.attrs && (
            <>
              <h3 className="rg-h">Attributes</h3>
              <table className="rg-attrs">
                <thead>
                  <tr>
                    <th>Attribute</th>
                    <th>What it does</th>
                  </tr>
                </thead>
                <tbody>
                  {notes.attrs.map(([a, d]) => (
                    <tr key={a}>
                      <td>{a}</td>
                      <td>{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {notes?.rules && (
            <>
              <h3 className="rg-h">Rules and notes</h3>
              <ul>
                {notes.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </>
          )}

          {notes?.mistake && (
            <>
              <h3 className="rg-h">Common mistake</h3>
              <p className="rg-warn">{notes.mistake}</p>
            </>
          )}

          {(notes?.remember || current.tip) && (
            <>
              <h3 className="rg-h">Remember</h3>
              <p className="rg-tip">💡 {notes?.remember || current.tip}</p>
            </>
          )}

          <Practice
            key={"p-" + current.tag}
            code={current.code}
            learned={isDone}
            onPass={() => markLearned(current.tag)}
            onReset={() => resetLearned(current.tag)}
          />

          <MyNotes
            key={"n-" + current.tag}
            storeKey={`devdash-note-${id}-${current.tag}`}
          />

          <div className="rg-nav">
            {prev ? (
              <button
                type="button"
                className="rg-btn"
                onClick={() => openTag(prev)}
              >
                ← {prev.tag}
              </button>
            ) : (
              <span />
            )}
            {next ? (
              <button
                type="button"
                className="rg-btn"
                onClick={() => openTag(next)}
              >
                {next.tag} →
              </button>
            ) : (
              <span />
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
