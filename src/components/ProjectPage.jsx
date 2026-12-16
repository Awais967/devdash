import { useState } from "react";
import projects from "../Data/projectsData";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import "./ProjectPage.css";

const KEY = "devdash-projects-built";

const load = () => {
    try {
        return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
        return [];
    }
};

export default function ProjectPage({ slug }) {
    const { user } = useAuth();
    const p = projects.find((x) => x.slug === slug);
    const [built, setBuilt] = useState(() => load().includes(slug));
    const [copied, setCopied] = useState(false);

    if (!p) {
        return (
            <section className="pp">
                <div className="container">
                    <a href="#/projects" className="pp-back">← Back to Projects</a>
                    <h1>Project not found</h1>
                </div>
            </section>
        );
    }

    const toggleBuilt = () => {
        const list = load();
        const next = built ? list.filter((s) => s !== slug) : [...list, slug];
        try {
            localStorage.setItem(KEY, JSON.stringify(next));
        } catch { }
        setBuilt(!built);
        // Also save to the database when the user is logged in
        if (user) {
            const req = built
                ? api(`/progress?topic=projects&lesson=${slug}`, { method: "DELETE" })
                : api("/progress", { method: "POST", body: { topic: "projects", lesson: slug } });
            req.catch(() => { });
        }
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(p.starter);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch { }
    };

    return (
        <section className="pp">
            <div className="container">
                <a href="#/projects" className="pp-back">← Back to Projects</a>

                <div className="pp-hero">
                    <span className={`level-badge level-${p.level.toLowerCase()}`}>{p.level}</span>
                    <h1>{p.title}</h1>
                    <p className="pp-lead">{p.desc}</p>
                    <div className="pp-meta">
                        <span className="pp-time">⏱ {p.time}</span>
                        {p.tags.map((t) => (
                            <span key={t} className="pp-tag">{t}</span>
                        ))}
                    </div>
                </div>

                <div className="pp-grid">
                    <div className="pp-main">
                        <div className="pp-card">
                            <h3>Overview</h3>
                            <p>{p.overview}</p>
                        </div>

                        <div className="pp-card">
                            <h3>Build Steps</h3>
                            <ol className="pp-steps">
                                {p.steps.map(([title, text], i) => (
                                    <li key={title}>
                                        <span className="pp-num">{i + 1}</span>
                                        <div>
                                            <strong>{title}</strong>
                                            <p>{text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="pp-card">
                            <h3>Starter Code</h3>
                            <div className="pp-code">
                                <div className="pp-code-bar">
                                    <span>{p.lang}</span>
                                    <button type="button" onClick={copy}>
                                        {copied ? "Copied ✓" : "Copy"}
                                    </button>
                                </div>
                                <pre><code>{p.starter}</code></pre>
                            </div>
                        </div>
                    </div>

                    <aside className="pp-side">
                        <div className="pp-card">
                            <h3>What you will learn</h3>
                            <ul className="pp-list">
                                {p.learn.map((l) => (
                                    <li key={l}>{l}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="pp-card">
                            <h3>Practice Tasks</h3>
                            <ol className="pp-list num">
                                {p.tasks.map((t) => (
                                    <li key={t}>{t}</li>
                                ))}
                            </ol>
                        </div>

                        <button
                            type="button"
                            className={`pp-built ${built ? "on" : ""}`}
                            onClick={toggleBuilt}
                        >
                            {built ? "✓ Project built" : "Mark as built"}
                        </button>
                    </aside>
                </div>
            </div>
        </section>
    );
}