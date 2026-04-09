"use client";

export default function Footer() {
  return (
    <footer className="flex items-center justify-between px-8 py-8"
      style={{ borderTop: "0.5px solid var(--border)" }}>
      
      <div className="flex items-center gap-2">
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
        <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 16, color: "var(--text)" }}>TradeWin</span>
      </div>

      <p style={{ fontFamily: "DM Mono", fontSize: 11, color: "var(--muted)" }}>
        © 2026 TradeWin. All rights reserved.
      </p>

      <ul className="flex gap-6 list-none">
        {["Features", "Pricing", "Support", "Contact"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`}
              style={{ fontFamily: "DM Mono", fontSize: 11, color: "var(--muted)", textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
              {item}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}