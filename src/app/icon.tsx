import { ImageResponse } from "next/og";
import { activeTheme as t } from "@/data/themes";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// "PR" in ink on paper with an accent citation dot, matching the hero.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: t.paper, borderRadius: 16, border: `2px solid ${t.rule}`, position: "relative" }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: t.fg, letterSpacing: -2 }}>PR</div>
        <div style={{ position: "absolute", top: 9, right: 8, width: 10, height: 10, borderRadius: 5, background: t.accent }} />
      </div>
    ),
    size,
  );
}
