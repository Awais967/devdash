import { useState } from "react";
import { api } from "../api";
import "./Extras.css";

const empty = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setStatus({ type: "", text: "" });
    try {
      await api("/contact", { method: "POST", body: form });
      setForm(empty);
      setStatus({ type: "ok", text: "thanks! Message recieved." });
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="xt-wrap" id="message">
      <div className="xt-card">
        <h2>Get in touch</h2>
        <form onSubmit={submit} className="xt-form">
          <input
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={change}
          />
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={change}
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your message"
            value={form.message}
            onChange={change}
          />
          <button type="submit" className="xt-btn" disabled={busy}>
            {busy ? "Sending..." : "Send message"}
          </button>
          {status.text && (
            <p className={status.type === "ok" ? "xt-ok" : "xt-error"}>
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
