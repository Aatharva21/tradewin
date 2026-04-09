"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0,
      zIndex: 50,
      background: "rgba(9,9,11,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: "0.5px solid var(--border)",
      padding: "0 32px",
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }}>

      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
        <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 18, color: "var(--text)" }}>TradeWin</span>
      </div>

      {/* Desktop Links */}
      <ul style={{ display: "flex", alignItems: "center", gap: 32, listStyle: "none", margin: 0, padding: 0 }} className="hidden md:flex">
        {["Features", "Pricing", "Support", "Contact"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} style={{
              fontFamily: "DM Mono",
              fontSize: 13,
              color: "var(--muted)",
              textDecoration: "none",
              transition: "color 0.2s"
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
              {item}
            </a>
          </li>
        ))}
      </ul>

      {/* Desktop CTA */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }} className="hidden md:flex">
        <button style={{
          background: "transparent",
          border: "0.5px solid var(--border-mid)",
          color: "var(--muted)",
          fontFamily: "DM Mono",
          fontSize: 12,
          padding: "8px 18px",
          borderRadius: 6,
          cursor: "pointer"
        }}>
          Sign In
        </button>
        <button style={{
          background: "var(--accent)",
          border: "none",
          color: "#000",
          fontFamily: "Syne",
          fontSize: 13,
          fontWeight: 700,
          padding: "9px 22px",
          borderRadius: 6,
          cursor: "pointer"
        }}>
          Launch Terminal →
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} style={{
        background: "transparent", border: "none", color: "var(--text)", cursor: "pointer", padding: 4
      }}>
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div style={{
          position: "absolute", top: 64, left: 0, right: 0,
          background: "var(--surface)",
          borderBottom: "0.5px solid var(--border)",
          padding: "16px 32px",
          display: "flex", flexDirection: "column", gap: 16
        }}>
          {["Features", "Pricing", "Support", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{
              fontFamily: "DM Mono", fontSize: 13, color: "var(--muted)", textDecoration: "none"
            }} onClick={() => setMobileOpen(false)}>
              {item}
            </a>
          ))}
          <button style={{
            background: "var(--accent)", border: "none", color: "#000",
            fontFamily: "Syne", fontWeight: 700, fontSize: 13,
            padding: "10px", borderRadius: 6, cursor: "pointer", marginTop: 8
          }}>
            Launch Terminal →
          </button>
        </div>
      )}
    </nav>
  );
}