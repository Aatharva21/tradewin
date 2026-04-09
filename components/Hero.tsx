"use client";

import { useState, useRef } from "react";
import { Play, Pause, Mail, ArrowRight } from "lucide-react";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const backgroundImage = "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=2070&q=80";

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsVideoPlaying(true);
      setIsVideoPaused(false);
    }
  };

  const handlePauseResume = () => {
    if (!videoRef.current) return;
    if (isVideoPaused) {
      videoRef.current.play();
      setIsVideoPaused(false);
    } else {
      videoRef.current.pause();
      setIsVideoPaused(true);
    }
  };

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh", overflowY: "auto" }}>
      <div style={{ width: "100%", maxWidth: 1100, margin: "0 auto", padding: "0 32px" }}>

        {/* Hero Text */}
        <div style={{ paddingTop: 100, paddingBottom: 48, textAlign: "center" }}>
          <div style={{ maxWidth: 700, margin: "0 auto" }}>
            <h1 style={{
              fontFamily: "Syne",
              fontWeight: 800,
              fontSize: "clamp(36px, 5vw, 60px)",
              lineHeight: 1.08,
              letterSpacing: "-2px",
              color: "var(--text)",
              marginBottom: 20
            }}>
              Trade Smarter.<br />
              <span style={{ color: "var(--accent)" }}>Win Faster.</span>
            </h1>
            <p style={{
              fontFamily: "DM Mono",
              fontSize: 15,
              color: "var(--muted)",
              lineHeight: 1.8,
              fontWeight: 300,
              marginBottom: 36
            }}>
              One terminal. Every market. Real-time data, execution, and analytics — engineered for traders who move with precision.
            </p>

            {/* Email + CTA */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
              <div style={{ position: "relative" }}>
                <Mail style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "var(--muted)" }} />
                <input
                  type="email"
                  placeholder="enter@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{
                    background: "var(--surface)",
                    border: "0.5px solid var(--border-mid)",
                    color: "var(--text)",
                    fontFamily: "DM Mono",
                    fontSize: 13,
                    paddingLeft: 40,
                    paddingRight: 16,
                    paddingTop: 12,
                    paddingBottom: 12,
                    borderRadius: 100,
                    outline: "none",
                    width: 240
                  }}
                />
              </div>
              <button style={{
                background: "var(--accent)",
                border: "none",
                color: "#000",
                fontFamily: "Syne",
                fontWeight: 700,
                fontSize: 14,
                padding: "12px 24px",
                borderRadius: 100,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6
              }}>
                Launch Terminal <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Full Width Image/Video */}
        <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", borderRadius: 24, overflow: "hidden" }}>
          <img
            src={backgroundImage}
            alt="Trading terminal"
            style={{
              width: "100%", height: "100%",
              objectFit: "cover",
              position: "absolute", inset: 0,
              transition: "opacity 0.5s",
              opacity: isVideoPlaying ? 0 : 1
            }}
          />
          <video
            ref={videoRef}
            src=""
            style={{
              width: "100%", height: "100%",
              objectFit: "cover",
              position: "absolute", inset: 0,
              transition: "opacity 0.5s",
              opacity: isVideoPlaying ? 1 : 0
            }}
            onEnded={() => { setIsVideoPlaying(false); setIsVideoPaused(false); }}
            playsInline
            muted
          />
          <div style={{ position: "absolute", bottom: 20, right: 20 }}>
            {!isVideoPlaying ? (
              <button onClick={handlePlayVideo} style={{
                width: 52, height: 52, borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer"
              }}>
                <Play size={22} color="white" fill="white" style={{ marginLeft: 3 }} />
              </button>
            ) : (
              <button onClick={handlePauseResume} style={{
                width: 52, height: 52, borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer"
              }}>
                {isVideoPaused
                  ? <Play size={22} color="white" fill="white" style={{ marginLeft: 3 }} />
                  : <Pause size={22} color="white" fill="white" />
                }
              </button>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}