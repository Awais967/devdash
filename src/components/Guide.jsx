import { useEffect, useRef, useState } from "react";
import "./HtmlGuide.css";
import "./Practice.css";
import { api } from "../api";
import { useAuth } from "../AuthContext";

// Dark theme for the content inside the Result box
const frameCSS =
  "<style>body{margin:0;padding:14px;font:15px/1.6 Inter,Arial,sans-serif;color:#e6e8ee;background:#0b0e14}a{color:#ff9500}table{border-collapse:collapse}td,th{border:1px solid #3a4050;padding:6px 10px}input,textarea,select,button{font:inherit;padding:6px 10px;margin:2px 0}button{cursor:pointer}.out{margin:0;color:#3ddc84;font:13px/1.7 Consolas,monospace;white-space:pre-wrap}.out:empty{display:none}</style>";

const load = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

/* ---------- Practice check ----------
   A lesson is marked as learned only when the learner types the WHOLE code
   shown in the card. Spaces, line breaks, letter case and quote style are
   ignored, so only real spelling mistakes or missing parts fail the check. */
const norm = (s) =>
  s
    .toLowerCase()
    .replace(/\.\.\./g, "")
    .replace(/\s+/g, "")
    .replace(/'/g, '"');

// How many characters (from the start) match, and the total length
function matchInfo(input, target) {
  const a = norm(input);
  const b = norm(target);
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return { matched: i, typed: a.length, total: b.length };
}

const isCorrect = (input, target) => {
  const b = norm(target);
  return b.length > 0 && norm(input).includes(b);
};

function Practice({ code, learned, onPass, onReset, output }) {
  const [text, setText] = useState("");
  const ok = isCorrect(text, code);

  const info = matchInfo(text, code);
  const percent =
    learned || ok
      ? 100
      : info.total
        ? Math.round((info.matched / info.total) * 100)
        : 0;
  const hasError = !learned && !ok && info.typed > info.matched;
  const state = learned || ok ? "done" : hasError ? "err" : "run";

  // Terminal style log
  const log = [
    "> Checking your code...",
    "> Match: " + percent + "%",
    learned || ok
      ? "> ✓ Perfect! Lesson learned."
      : hasError
        ? "> ✗ Mismatch after " +
          info.matched +
          " correct characters. Check the spelling."
        : info.typed === 0
          ? "> Waiting for you to type..."
          : "> Keep typing...",
  ];

  // Mark the lesson as learned automatically once the whole code is typed
  useEffect(() => {
    if (ok && !learned) onPass();
  }, [ok, learned]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`pr ${learned ? "pr-done" : ""}`}>
      <div className="pr-bar">
        <span>Practice: type the full code yourself</span>
        {learned && (
          <button
            type="button"
            onClick={() => {
              setText("");
              onReset();
            }}
          >
            Reset
          </button>
        )}
      </div>
      <div className="pr-body">
        <span className="pr-prompt">&gt;</span>
        <textarea
          value={text}
          spellCheck={false}
          placeholder="Type the code shown above here..."
          onChange={(e) => setText(e.target.value)}
          onPaste={(e) => e.preventDefault()}
          onDrop={(e) => e.preventDefault()}
        />
      </div>

      {/* Progress bar */}
      <div className="pr2-track">
        <div className={"pr2-fill " + state} style={{ width: percent + "%" }} />
      </div>

      {/* Terminal log */}
      <div className="pr2-term">
        {log.map((l, i) => (
          <div key={i} className={i === 2 ? "pr2-line " + state : "pr2-line"}>
            {l}
          </div>
        ))}
      </div>

      <p className="pr-msg">
        {learned
          ? "✓ Correct! This lesson is marked as learned."
          : `${percent}% matched. Type the complete code yourself (pasting is disabled). The lesson is marked as learned automatically.`}
      </p>

      {/* Output of the code, shown after the code is typed correctly */}
      {(learned || ok) && output && (
        <div className="pr2-out">
          <div className="pr2-out-title">$ Output of your code</div>
          {output}
        </div>
      )}
    </div>
  );
}

// JavaScript cards: run the code and show the console.log output
const jsDoc = (t) =>
  (t.html || "") +
  '<pre id="out" class="out"></pre>' +
  "<script>" +
  'var __o=document.getElementById("out");' +
  'var __f=function(a){try{return typeof a==="object"?JSON.stringify(a):String(a)}catch(e){return String(a)}};' +
  "console.log=function(){var s=[].slice.call(arguments).map(__f).join(' ');__o.textContent+=s+'\\n'};" +
  "var __r=function(){parent.postMessage({devdashHeight:document.documentElement.scrollHeight},'*')};" +
  "setTimeout(__r,80);setTimeout(__r,700);setTimeout(__r,1800);" +
  "document.addEventListener('click',function(){setTimeout(__r,60)});" +
  "document.addEventListener('input',function(){setTimeout(__r,60)});" +
  "try{\n" +
  t.code +
  "\n}catch(e){__o.textContent+='Error: '+e.message}" +
  "<\/script>";

// React cards: React and Babel load from a CDN and the code runs live
const reactDoc = (t) => {
  const code = t.code
    .replace(/^import .*$/gm, "")
    .replace(/^export default .*$/gm, "");
  return (
    '<div id="root"></div>' +
    '<script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.development.js"><\/script>' +
    '<script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.development.js"><\/script>' +
    '<script src="https://cdn.jsdelivr.net/npm/@babel/standalone@7.25.6/babel.min.js"><\/script>' +
    '<script>window.onerror=function(m){document.getElementById("root").textContent="Error: "+m};' +
    'var __r=function(){parent.postMessage({devdashHeight:document.documentElement.scrollHeight},"*")};' +
    'window.addEventListener("load",function(){setTimeout(__r,300)});' +
    "setTimeout(__r,1200);setTimeout(__r,2500);" +
    'document.addEventListener("click",function(){setTimeout(__r,80)});' +
    'document.addEventListener("input",function(){setTimeout(__r,80)});<\/script>' +
    '<script type="text/babel">' +
    "const { useState, useEffect, useRef, useMemo, useContext, createContext } = React;\n" +
    code +
    '\nReactDOM.createRoot(document.getElementById("root")).render(<App />);' +
    "<\/script>"
  );
};

// Tailwind cards: Tailwind loads from a CDN and the classes work live
const twDoc = (t) =>
  '<script src="https://cdn.tailwindcss.com"><\/script>' +
  t.code +
  '<script>var __r=function(){parent.postMessage({devdashHeight:document.documentElement.scrollHeight},"*")};' +
  'window.addEventListener("load",function(){setTimeout(__r,400)});setTimeout(__r,1200);<\/script>';

// The document shown in the Result box for HTML, CSS and JavaScript cards
const buildDoc = (t) => {
  if (t.tw) return twDoc(t);
  if (t.react) return reactDoc(t);
  if (t.run) return jsDoc(t);
  return t.html ? `<style>${t.code}</style>${t.html}` : t.preview || t.code;
};

function CopyBtn({ text }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setOk(true);
      setTimeout(() => setOk(false), 1500);
    } catch {}
  };
  return (
    <button type="button" className="hg-copy" onClick={copy}>
      {ok ? "Copied ✓" : "Copy"}
    </button>
  );
}

function Preview({ code, scripted }) {
  const [h, setH] = useState(90);
  const ref = useRef(null);

  // The height of scripted iframes arrives through postMessage
  useEffect(() => {
    if (!scripted) return;
    const onMsg = (e) => {
      if (
        e.source === ref.current?.contentWindow &&
        e.data &&
        e.data.devdashHeight
      ) {
        setH(Math.min(Math.max(e.data.devdashHeight, 60), 340));
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [scripted]);

  return (
    <iframe
      ref={ref}
      title="Result"
      className="hg-frame"
      sandbox={scripted ? "allow-scripts" : "allow-same-origin"}
      srcDoc={frameCSS + code}
      style={{ height: h }}
      onLoad={(e) => {
        if (scripted) return;
        const d = e.currentTarget.contentDocument;
        if (d)
          setH(Math.min(Math.max(d.documentElement.scrollHeight, 60), 340));
      }}
    />
  );
}

function Result({ doc, scripted }) {
  const [run, setRun] = useState(0);
  return (
    <div className="hg-result">
      <div className="hg-code-bar">
        <span>{scripted ? "Output" : "Result"}</span>
        {scripted && (
          <button
            type="button"
            className="hg-copy"
            onClick={() => setRun((r) => r + 1)}
          >
            ▶ Run again
          </button>
        )}
      </div>
      <Preview key={run} code={doc} scripted={scripted} />
    </div>
  );
}

function Guide({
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
  const [query, setQuery] = useState("");
  const [learned, setLearned] = useState(() => load(KEY));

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

  // Called automatically when the learner types the code correctly
  const markLearned = (name) => {
    setLearned((l) => (l.includes(name) ? l : [...l, name]));
    if (user) {
      api("/progress", {
        method: "POST",
        body: { topic: id, lesson: name },
      }).catch(() => {});
    }
  };

  const resetLearned = (name) => {
    setLearned((l) => l.filter((x) => x !== name));
    if (user) {
      api(`/progress?topic=${id}&lesson=${encodeURIComponent(name)}`, {
        method: "DELETE",
      }).catch(() => {});
    }
  };

  const total = categories.reduce((n, c) => n + c.tags.length, 0);
  const doneCount = categories.reduce(
    (n, c) => n + c.tags.filter((t) => learned.includes(t.tag)).length,
    0,
  );
  const percent = Math.round((doneCount / total) * 100);

  // Remember the total number of tags so the Dashboard can show real percentages
  useEffect(() => {
    try {
      localStorage.setItem(`dd-total-${id}`, String(total));
    } catch {}
  }, [id, total]);

  const q = query.trim().toLowerCase();
  const shown = categories
    .map((c) => ({
      ...c,
      tags: c.tags.filter(
        (t) =>
          !q || (t.tag + " " + t.name + " " + t.what).toLowerCase().includes(q),
      ),
    }))
    .filter((c) => c.tags.length);

  const goTo = (cid) =>
    document
      .getElementById("cat-" + cid)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  const back = () => {
    window.location.hash = "#/learn";
  };

  return (
    <section className="hg">
      <div className="container">
        <button type="button" className="hg-back" onClick={back}>
          ← Back to Technologies
        </button>

        {/* HERO */}
        <div className="hg-hero">
          <div>
            <p className="section-tag">
              <span className="line"></span> {tag}{" "}
              <span className="line"></span>
            </p>
            <h1>
              {title} <span>{accent}</span>
            </h1>
            <p className="hg-lead">{lead}</p>
          </div>

          <div className="hg-progress">
            <div className="hg-progress-top">
              <strong>{percent}%</strong>
              <span>
                {doneCount} / {total} {unit} learned
              </span>
            </div>
            <div className="hg-bar">
              <div
                className="hg-bar-fill"
                style={{ width: percent + "%" }}
              ></div>
            </div>
          </div>
        </div>

        <div className="hg-layout">
          {/* SIDEBAR */}
          <aside className="hg-side">
            <input
              type="text"
              className="hg-search"
              placeholder={`Search ${unit}...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="hg-cats">
              {categories.map((c) => {
                const d = c.tags.filter((t) => learned.includes(t.tag)).length;
                return (
                  <button type="button" key={c.id} onClick={() => goTo(c.id)}>
                    <span>{c.title}</span>
                    <em>
                      {d}/{c.tags.length}
                    </em>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* CONTENT */}
          <div className="hg-main">
            {!q && (
              <>
                {starter && (
                  <div className="hg-card">
                    <div className="hg-card-head">
                      <h3>{starterTitle}</h3>
                    </div>
                    <p className="hg-what">{starterText}</p>
                    <div className="hg-code">
                      <div className="hg-code-bar">
                        <span>{starterLang}</span>
                        <CopyBtn text={starter} />
                      </div>
                      <pre>
                        <code>{starter}</code>
                      </pre>
                    </div>
                  </div>
                )}

                {extra}
              </>
            )}

            {shown.length === 0 && (
              <p className="hg-empty">
                Nothing found for "{query}". Try another word.
              </p>
            )}

            {shown.map((c) => (
              <div key={c.id} id={"cat-" + c.id} className="hg-cat">
                <h2 className="hg-cat-title">{c.title}</h2>

                {c.tags.map((t) => {
                  const isDone = learned.includes(t.tag);
                  return (
                    <article
                      key={t.tag}
                      className={`hg-card ${isDone ? "done" : ""}`}
                    >
                      <div className="hg-card-head">
                        <code className="hg-tag">{t.tag}</code>
                        <span className="hg-name">{t.name}</span>
                        <span className={`hg-status ${isDone ? "on" : ""}`}>
                          {isDone ? "✓ Learned" : "Not learned yet"}
                        </span>
                      </div>

                      <p className="hg-what">{t.what}</p>
                      <p className="hg-use">
                        <strong>Used for:</strong> {t.use}
                      </p>

                      <div className={`hg-demo ${t.noPreview ? "single" : ""}`}>
                        <div className="hg-codes">
                          <div className="hg-code">
                            <div className="hg-code-bar">
                              <span>
                                {t.lang ||
                                  (t.react
                                    ? "React (JSX)"
                                    : t.run
                                      ? "JavaScript"
                                      : t.html
                                        ? "CSS"
                                        : "HTML")}
                              </span>
                              <CopyBtn text={t.code} />
                            </div>
                            <pre>
                              <code>{t.code}</code>
                            </pre>
                          </div>

                          {t.html && (
                            <div className="hg-code">
                              <div className="hg-code-bar">
                                <span>HTML</span>
                                <CopyBtn text={t.html} />
                              </div>
                              <pre>
                                <code>{t.html}</code>
                              </pre>
                            </div>
                          )}
                          {t.out && (
                            <div className="hg-code">
                              <div className="hg-code-bar">
                                <span>Terminal output</span>
                              </div>
                              <pre>
                                <code>{t.out}</code>
                              </pre>
                            </div>
                          )}
                        </div>

                        {!t.noPreview && (
                          <Result
                            doc={buildDoc(t)}
                            scripted={!!(t.run || t.react || t.tw)}
                          />
                        )}
                      </div>

                      {t.tip && <p className="hg-tip">💡 {t.tip}</p>}

                      <Practice
                        code={t.code}
                        learned={isDone}
                        onPass={() => markLearned(t.tag)}
                        onReset={() => resetLearned(t.tag)}
                        output={
                          t.noPreview ? (
                            t.out ? (
                              <pre className="pr2-pre">{t.out}</pre>
                            ) : null
                          ) : (
                            <Result
                              doc={buildDoc(t)}
                              scripted={!!(t.run || t.react || t.tw)}
                            />
                          )
                        }
                      />
                    </article>
                  );
                })}
              </div>
            ))}

            {!q && (
              <div className="hg-two hg-end">
                <div className="hg-card">
                  <div className="hg-card-head">
                    <h3>Common Mistakes</h3>
                  </div>
                  <ul className="hg-list">
                    {mistakes.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>

                <div className="hg-card">
                  <div className="hg-card-head">
                    <h3>Practice Tasks</h3>
                  </div>
                  <ol className="hg-list num">
                    {practice.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Guide;
