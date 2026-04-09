"use client";

import { WebGLShader } from "@/components/web-gl-shader";
import RotatingEarth from "@/components/wireframe-dotted-globe";
import { useState } from "react";

export default function Home() {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{ position: "relative", width: "100%", minHeight: "100vh", overflow: "hidden" }}>
      <WebGLShader />

      {/* Top Right - Login */}
      <div style={{ position: "absolute", top: 24, right: 32, zIndex: 20 }}>
        <button style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.15)",
          color: "rgba(255,255,255,0.8)",
          fontFamily: "DM Mono",
          fontSize: 13,
          padding: "10px 28px",
          borderRadius: 8,
          cursor: "pointer",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          letterSpacing: "0.5px"
        }}>
          Log In
        </button>
      </div>

      {/* Left Side - Text + Button */}
      <div style={{
        position: "absolute",
        left: "6%",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        gap: 24,
        maxWidth: "42%"
      }}>
        <p style={{
          fontFamily: "DM Mono",
          fontSize: 11,
          color: "rgba(255,255,255,0.35)",
          letterSpacing: "3px",
          fontWeight: 300,
          textTransform: "uppercase",
          margin: 0
        }}>
          One Stop Terminal for Traders
        </p>

        <h1 style={{
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: "clamp(72px, 9vw, 120px)",
          color: "white",
          lineHeight: 0.92,
          letterSpacing: "-4px",
          margin: 0
        }}>
          Trade<br />Win.
        </h1>

        <button
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            marginTop: 16,
            width: "fit-content",
            background: hovered ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.08)",
            border: hovered ? "1px solid rgba(255,255,255,0.5)" : "1px solid rgba(255,255,255,0.2)",
            color: "white",
            fontFamily: "Syne",
            fontWeight: 700,
            fontSize: 15,
            padding: "16px 40px",
            borderRadius: 100,
            cursor: "pointer",
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(30px)",
            boxShadow: hovered
              ? "inset 0 1px 0 rgba(255,255,255,0.4), 0 0 40px rgba(255,255,255,0.15), 0 16px 48px rgba(0,0,0,0.4)"
              : "inset 0 1px 0 rgba(255,255,255,0.15), 0 8px 32px rgba(0,0,0,0.3)",
            letterSpacing: "-0.3px",
            transform: hovered ? "translateY(-3px) scale(1.04)" : "translateY(0) scale(1)",
            transition: "all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}>
          Launch Terminal →
        </button>
      </div>

      {/* Right Side - Globe */}
      <div style={{
        position: "absolute",
        right: "2%",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 10,
        width: "48%",
        height: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <RotatingEarth />
      </div>

    </div>
  );
}