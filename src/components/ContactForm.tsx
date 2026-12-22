"use client";
import { useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="tool-box" role="status">
        <h2>Your note is ready — but not sent</h2>
        <p>This form does not send email and nothing was recorded. To reach Golden Skillet, message us on Pinterest: <a href="https://www.pinterest.com/goldenskilletdaily/" target="_blank" rel="noopener noreferrer">@goldenskilletdaily</a>.</p>
        <button type="button" className="btn-secondary" onClick={() => { setSubmitted(false); setName(""); setEmail(""); setMessage(""); }}>
          Write Another Note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="tool-box" style={{ display: "grid", gap: "14px" }}>
      <p style={{ margin: 0 }}>Heads up: this form does not send email. Reach us on Pinterest instead: <a href="https://www.pinterest.com/goldenskilletdaily/" target="_blank" rel="noopener noreferrer">@goldenskilletdaily</a>.</p>
      <label>
        Your Name
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ display: "block", width: "100%", minHeight: "44px", padding: "10px", marginTop: "4px", border: "1px solid var(--line)", background: "var(--bg)", color: "var(--ink)" }}
        />
      </label>
      <label>
        Email Address
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", width: "100%", minHeight: "44px", padding: "10px", marginTop: "4px", border: "1px solid var(--line)", background: "var(--bg)", color: "var(--ink)" }}
        />
      </label>
      <label>
        Message
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ display: "block", width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--line)", background: "var(--bg)", color: "var(--ink)" }}
        />
      </label>
      <button type="submit" className="btn-primary">Preview Note</button>
    </form>
  );
}
