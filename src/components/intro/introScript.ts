// The intro runs as plain inline JS, not React: it starts as soon as the HTML is parsed, without waiting
// for the page's JS bundle to hydrate (which takes seconds on slow phones). It only animates server-rendered
// elements with the Web Animations API (transform, opacity, colour), so it never conflicts with hydration.
// States of <html data-intro> are documented in globals.css.

/** Head script: decide whether the intro plays, and make any click, scroll or key skip it. ?intro=1 replays. */
export const introScript = `(function(){var h=document.documentElement;try{if(matchMedia("(prefers-reduced-motion: reduce)").matches){h.dataset.intro="reduced";return}var replay=/[?&]intro=1/.test(location.search);if(!replay&&(location.hash||sessionStorage.getItem("intro-seen")))return;sessionStorage.setItem("intro-seen","1")}catch(e){return}h.dataset.intro="play";var s=function(){var t=h.dataset.intro;if(t==="play"||t==="run"){h.dataset.intro="skip";dispatchEvent(new Event("intro:skip"))}};["keydown","wheel","touchmove","pointerdown"].forEach(function(e){addEventListener(e,s,{capture:true,passive:true})})})()`;

/**
 * "Retrieved into being". Must stay self-contained: it is serialised with toString() into an inline script.
 * 0 ms fragments already on screen (server-rendered) · 150–750 scan line lights the name's letters in cyan
 * · 800–1420 letters fly into "Puneeth Raj" · ~1340 [1] pops · ~1800 the name glides onto the real h1, the
 * cover fades and the hero slides up · ~2400 done.
 */
function runIntro() {
  const html = document.documentElement;
  if (html.dataset.intro !== "play") return;
  const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  const EASE_IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)";

  // This script sits right after the hero in the HTML (page.tsx), so the cover, the name and the h1 all exist
  // already: no waiting for the rest of the page. Only the flight waits for the font.
  const cover = document.getElementById("intro-cover");
  const name = document.getElementById("intro-name");
  if (!cover || !name) {
    html.dataset.intro = "done";
    return;
  }
  {
    html.dataset.intro = "run";
    const t0 = performance.now();
    const anims: Animation[] = [];
    const timers: number[] = [];
    let over = false;
    const finish = () => {
      if (over) return;
      over = true;
      timers.forEach(clearTimeout);
      html.dataset.intro = "done";
      anims.forEach((a) => a.cancel());
      dispatchEvent(new Event("intro:done"));
    };
    addEventListener("intro:skip", finish);
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    at(4500, finish); // safety net if anything below throws
    const play = (el: Element, kf: Keyframe[], o: KeyframeAnimationOptions) => {
      const a = el.animate(kf, { easing: EASE, fill: "forwards", ...o });
      anims.push(a);
      return a;
    };
    const cs = getComputedStyle(html);
    const accent = `rgb(${cs.getPropertyValue("--c-accent").trim().replace(/ /g, ",")})`;
    const ink = `rgb(${cs.getPropertyValue("--c-fg").trim().replace(/ /g, ",")})`;

    // The scan line sweeps; each fragment it passes lights its letter (or dims, if a decoy).
    const SCAN_AT = 150, SCAN_MS = 600;
    const scan = cover.querySelector("[data-scan]")!;
    play(scan, [{ transform: "translateX(-4vw)", opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.9 }, { transform: "translateX(104vw)", opacity: 0 }], { delay: SCAN_AT, duration: SCAN_MS, easing: "linear" });
    cover.querySelectorAll<HTMLElement>("[data-frag]").forEach((f) => {
      const box = f.getBoundingClientRect();
      if (!box.width) return; // hidden on this screen size
      const t = SCAN_AT + SCAN_MS * ((box.left + box.width / 2) / innerWidth);
      const hit = f.querySelector("[data-src]");
      if (hit) {
        play(hit, [{ color: accent, textShadow: `0 0 12px ${accent}` }], { delay: t, duration: 140 });
        play(f, [{ borderColor: "rgba(34,211,238,0.45)", color: ink }], { delay: t, duration: 160 });
      } else play(f, [{ opacity: 0.3 }], { delay: t, duration: 200 });
    });

    const go = () => {
      const h1 = document.getElementById("hero-name");
      if (over) return;
      if (!h1 || scrollY > 10) return finish();
      // The name sits exactly on the h1 (same computed font), moved to the centre and scaled up.
      const r = h1.getBoundingClientRect();
      const hs = getComputedStyle(h1);
      Object.assign(name.style, {
        left: `${r.left}px`, top: `${r.top}px`,
        fontSize: hs.fontSize, fontWeight: hs.fontWeight, letterSpacing: hs.letterSpacing, lineHeight: hs.lineHeight,
      });
      const S = Math.min(1.35, (innerWidth * 0.86) / r.width);
      const assembled = `translate(${innerWidth / 2 - (r.left + r.width / 2)}px, ${innerHeight * 0.47 - (r.top + r.height / 2)}px) scale(${S})`;
      name.style.transform = assembled;

      // Times from here are relative to now; keep the overall schedule anchored to t0.
      const elapsed = performance.now() - t0;
      const flyAt = Math.max(0, 800 - elapsed);
      // Fragments fade as their letters leave (on a slow device that is later than 900 ms).
      cover.querySelectorAll("[data-frag]").forEach((f) => play(f, [{ opacity: 0 }], { delay: flyAt, duration: 300, composite: "replace" }));
      const letters = name.querySelectorAll<HTMLElement>("[data-l]");
      letters.forEach((el, i) => {
        const src = cover.querySelector(`[data-src="${i}"]`);
        if (!src) return;
        const a = src.getBoundingClientRect();
        const b = el.getBoundingClientRect();
        const from = `translate(${(a.left + a.width / 2 - (b.left + b.width / 2)) / S}px, ${(a.top + a.height / 2 - (b.top + b.height / 2)) / S}px) scale(${Math.max(a.height / b.height, 0.08)})`;
        const delay = flyAt + 18 * i;
        play(el, [{ opacity: 1 }], { delay, duration: 1 });
        play(src, [{ opacity: 0 }], { delay, duration: 1 });
        play(el, [{ transform: from, color: accent }, { transform: "none", color: ink }], { delay, duration: 420, easing: EASE_IN_OUT, fill: "both" });
      });

      const landed = flyAt + 18 * letters.length + 420;
      const cite = name.querySelector("[data-cite]")!;
      play(cite, [{ opacity: 0, transform: "scale(0.3)" }, { opacity: 1, transform: "scale(1.15)", offset: 0.7 }, { opacity: 1, transform: "none" }], { delay: landed - 80, duration: 260, fill: "both" });

      // Glide onto the real headline; once nearly there, the cover fades and the hero slides up.
      const morph = Math.max(landed + 380, 1800 - elapsed); // [1] holds ~0.4 s before the glide
      at(morph, () => {
        play(name, [{ transform: assembled }, { transform: "none" }], { duration: 460, easing: EASE_IN_OUT });
      });
      at(morph + 280, () => {
        html.dataset.intro = "reveal";
        play(cover, [{ opacity: 1 }, { opacity: 0 }], { duration: 320 });
        const bg = document.getElementById("intro-bg");
        if (bg) play(bg, [{ opacity: 1 }, { opacity: 0 }], { duration: 320 });
        play(cite, [{ opacity: 1 }, { opacity: 0 }], { duration: 220 });
      });
      at(morph + 600, finish);
    };
    // Measure with the real font, or letters land in the wrong places.
    const measure = () => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]).then(go);
    if (document.getElementById("hero-name")) measure();
    else document.addEventListener("DOMContentLoaded", measure);
  }
}

export const introRun = `(${runIntro.toString()})()`;
