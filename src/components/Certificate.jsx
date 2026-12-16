import { useEffect, useRef, useState } from "react";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import "./Certificate.css";

/* Certificate in 4 languages ke complete hone par milega.
   "id" wahi hona chahiye jo us guide file mein id="..." likha hai. */
const LANGS = [
  { id: "html", name: "HTML" },
  { id: "css", name: "CSS" },
  { id: "javascript", name: "JavaScript" },
  { id: "react", name: "React" },
];

const readLocal = (id) => {
  try {
    return JSON.parse(localStorage.getItem(`devdash-${id}-learned`)) || [];
  } catch {
    return [];
  }
};
const readTotal = (id) => Number(localStorage.getItem(`dd-total-${id}`)) || 0;

function build(serverItems) {
  return LANGS.map((l) => {
    const set = new Set(readLocal(l.id));
    serverItems
      .filter((i) => i.topic === l.id)
      .forEach((i) => set.add(i.lesson));
    const total = readTotal(l.id);
    const done = set.size;
    return { ...l, done, total, complete: total > 0 && done >= total };
  });
}

// Progress ko server aur browser dono se parhta hai
function useCertProgress(user) {
  const [items, setItems] = useState([]);
  const [tick, setTick] = useState(0);

  // page badalne par dobara check karo
  useEffect(() => {
    const onHash = () => setTick((t) => t + 1);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!user) {
      setItems([]);
      return;
    }
    let cancelled = false;
    api("/progress")
      .then((d) => {
        if (!cancelled) setItems(d.items || []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user, tick]);

  const rows = build(items);
  const completed = rows.filter((r) => r.complete).length;
  return { rows, completed, all: completed === LANGS.length };
}

const nameOf = (user) =>
  user?.name ||
  user?.username ||
  (user?.email || "").split("@")[0] ||
  "Learner";

const hash = (s) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h.toString(36).toUpperCase().padStart(7, "0");
};

function drawCert(canvas, { name, date, code }) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  ctx.fillStyle = "#0b0e14";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "#ff9f0a";
  ctx.lineWidth = 8;
  ctx.strokeRect(30, 30, W - 60, H - 60);
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, W - 104, H - 104);

  ctx.textAlign = "center";

  ctx.fillStyle = "#ff9f0a";
  ctx.font = "bold 34px Arial";
  ctx.fillText("DEVDASH", W / 2, 135);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 64px Georgia";
  ctx.fillText("Certificate of Completion", W / 2, 255);

  ctx.fillStyle = "#9aa4b2";
  ctx.font = "26px Arial";
  ctx.fillText("This certificate is proudly presented to", W / 2, 335);

  // lamba naam ho to font chhota kar do
  let size = 72;
  ctx.fillStyle = "#ff9f0a";
  ctx.font = "italic bold " + size + "px Georgia";
  while (ctx.measureText(name).width > W - 300 && size > 28) {
    size -= 4;
    ctx.font = "italic bold " + size + "px Georgia";
  }
  ctx.fillText(name, W / 2, 435);

  ctx.strokeStyle = "#3a4050";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 300, 462);
  ctx.lineTo(W / 2 + 300, 462);
  ctx.stroke();

  ctx.fillStyle = "#cfd6e0";
  ctx.font = "26px Arial";
  ctx.fillText("for successfully completing all lessons in", W / 2, 525);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 40px Arial";
  ctx.fillText(LANGS.map((l) => l.name).join("   •   "), W / 2, 590);

  ctx.fillStyle = "#9aa4b2";
  ctx.font = "22px Arial";
  ctx.textAlign = "left";
  ctx.fillText("Date: " + date, 110, H - 105);
  ctx.textAlign = "right";
  ctx.fillText("Certificate ID: " + code, W - 110, H - 105);
}

/* ---------- Neeche daayen kone ka chhota button ---------- */
export function CertificateBadge() {
  const { user } = useAuth();
  const { completed, all } = useCertProgress(user);
  if (!user) return null;

  return (
    <a href="#/certificate" className={"cert-badge " + (all ? "ready" : "")}>
      🎓{" "}
      {all
        ? "Get your certificate"
        : `Certificate ${completed}/${LANGS.length}`}
    </a>
  );
}

/* ---------- Certificate page ---------- */
export default function CertificatePage() {
  const { user, ready } = useAuth();
  const { rows, completed, all } = useCertProgress(user);
  const canvasRef = useRef(null);

  const name = nameOf(user);
  const dateKey = "dd-cert-date-" + (user?.email || name);

  let date = "";
  if (all) {
    date = localStorage.getItem(dateKey);
    if (!date) {
      date = new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      try {
        localStorage.setItem(dateKey, date);
      } catch {}
    }
  }
  const code = "DD-" + hash((user?.email || name) + date);

  useEffect(() => {
    if (all && canvasRef.current) {
      drawCert(canvasRef.current, { name, date, code });
    }
  }, [all, name, date, code]);

  const download = () => {
    canvasRef.current.toBlob((blob) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "DevDash-Certificate.png";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  };

  if (!ready) return null;

  if (!user) {
    return (
      <section className="cert">
        <div className="container">
          <h1>Certificate</h1>
          <p className="cert-sub">
            Certificate lene ke liye pehle login karein.
          </p>
          <a className="cert-btn" href="#/contact">
            Login / Sign up
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="cert">
      <div className="container">
        <h1>Your Certificate</h1>
        <p className="cert-sub">
          {all
            ? "Congratulations! You completed all 4 languages."
            : `Complete all ${LANGS.length} languages to get your certificate. (${completed}/${LANGS.length} done)`}
        </p>

        {all ? (
          <>
            <canvas
              ref={canvasRef}
              width="1200"
              height="850"
              className="cert-canvas"
            />
            <button type="button" className="cert-btn" onClick={download}>
              ⬇ Download certificate (PNG)
            </button>
          </>
        ) : (
          <div className="cert-list">
            {rows.map((r) => {
              const pct = r.total ? Math.round((r.done / r.total) * 100) : 0;
              return (
                <a key={r.id} href={"#/learn/" + r.id} className="cert-row">
                  <div className="cert-row-top">
                    <span>
                      {r.complete ? "✅ " : ""}
                      {r.name}
                    </span>
                    <span>
                      {r.total
                        ? `${r.done} / ${r.total} lessons`
                        : "Guide kholein"}
                    </span>
                  </div>
                  <div className="cert-track">
                    <div
                      className={"cert-fill " + (r.complete ? "ok" : "")}
                      style={{ width: pct + "%" }}
                    />
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
