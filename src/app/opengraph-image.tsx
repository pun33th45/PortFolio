import { ImageResponse } from "next/og";
import { profile } from "@/data/site";
import { activeTheme as t } from "@/data/themes";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Bricolage Grotesque for the name, fetched once at build time (the page is static). Falls back to the default sans.
async function bricolage(text: string) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600&text=${encodeURIComponent(text)}`)).text();
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const text = `${profile.name}${profile.role}${profile.location}${profile.positioning}[1]·`;
  const font = await bricolage(text);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 88, color: t.fg, fontFamily: "Bricolage",
        backgroundColor: t.paper,
        backgroundImage: `radial-gradient(circle at 92% 8%, ${t.aura[0]} 0%, ${t.paper}00 45%), radial-gradient(circle at 55% 110%, ${t.aura[1]} 0%, ${t.paper}00 40%)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: t.muted }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: t.accent }} />
          {profile.role} · {profile.location}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", marginTop: 24, fontSize: 132, fontWeight: 600, letterSpacing: -5, lineHeight: 1 }}>
          {profile.name}
          <span style={{ fontSize: 34, letterSpacing: 0, color: t.accent, marginLeft: 12, marginTop: 8 }}>[1]</span>
        </div>
        <div style={{ marginTop: 36, fontSize: 38, lineHeight: 1.3, maxWidth: 940, color: t.fg }}>{profile.positioning}</div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Bricolage", data: font, weight: 600 }] : undefined },
  );
}
