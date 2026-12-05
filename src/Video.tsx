import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { lessonLines, lessonTitle } from "./lesson";

const GREEN = "#006A4E";
const PALE = "#E8F5EE";
const RED = "#E53935";

export const EnglishBitesVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = interpolate(frame, [0, 24], [0, 1], { extrapolateRight: "clamp" });
  const outro = interpolate(frame, [fps * 57, fps * 60], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const activeIndex = Math.min(lessonLines.length - 1, Math.floor(Math.max(0, frame - fps * 4) / (fps * 5.1)));
  const active = lessonLines[activeIndex];
  const lineProgress = (frame - fps * 4) % (fps * 5.1);
  const cardOpacity = interpolate(lineProgress, [0, 12, fps * 4.7, fps * 5.1], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#071B16", color: "white", fontFamily: "'Noto Sans Bengali', 'Hind Siliguri', Arial, sans-serif", opacity: outro }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #145A43 0%, #0A2A20 42%, #06140F 100%)" }} />
      <AbsoluteFill style={{ padding: "76px 70px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", opacity: intro }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 66, height: 66, borderRadius: 20, background: GREEN, display: "grid", placeItems: "center", fontSize: 38, fontWeight: 900 }}>E</div>
            <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: 1 }}>ENGLISH <span style={{ color: "#8DE0B8" }}>BITES</span></div>
          </div>
          <div style={{ border: "1px solid #73B99A", borderRadius: 30, padding: "12px 22px", color: "#BDEBD3", fontSize: 22 }}>DAILY ENGLISH</div>
        </div>

        <div style={{ textAlign: "center", marginTop: -60, opacity: intro }}>
          <div style={{ color: "#A6E5C4", fontSize: 26, letterSpacing: 7, fontWeight: 700, marginBottom: 24 }}>SPEAK WITH CONFIDENCE</div>
          <div style={{ fontSize: 62, lineHeight: 1.22, fontWeight: 900, maxWidth: 900, margin: "0 auto" }}>{lessonTitle}</div>
          <div style={{ width: 120, height: 7, borderRadius: 10, background: RED, margin: "32px auto" }} />
        </div>

        <div style={{ minHeight: 560, borderRadius: 38, padding: "58px 46px", background: "rgba(255,255,255,0.97)", color: "#10251D", boxShadow: "0 28px 90px rgba(0,0,0,.28)", display: "flex", flexDirection: "column", justifyContent: "center", opacity: cardOpacity, transform: `translateY(${(1-cardOpacity)*35}px)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 54 }}>
            <div style={{ color: GREEN, fontWeight: 900, fontSize: 27, letterSpacing: 3 }}>TODAY'S SENTENCE</div>
            <div style={{ background: PALE, color: GREEN, padding: "12px 20px", borderRadius: 30, fontSize: 25, fontWeight: 800 }}>{String(activeIndex + 1).padStart(2, "0")} / 10</div>
          </div>
          <div style={{ fontSize: 58, lineHeight: 1.32, fontWeight: 850, textAlign: "center", marginBottom: 48 }}>{active.english}</div>
          <div style={{ height: 2, background: "#DCE9E1", marginBottom: 42 }} />
          <div style={{ color: GREEN, fontSize: 26, fontWeight: 800, marginBottom: 20, textAlign: "center" }}>বাংলা অর্থ</div>
          <div style={{ fontSize: 43, lineHeight: 1.55, fontWeight: 650, textAlign: "center" }}>{active.bengali}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: "#C1E5D2", fontSize: 24 }}>
          <span>Learn • Practice • Speak</span>
          <span style={{ color: RED, fontWeight: 900 }}>ENGLISH BITES</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};