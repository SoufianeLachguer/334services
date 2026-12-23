/* Videos: the subtitles are written under the picture, large enough on a phone. In full screen the browser draws them itself.
   Without this file the browser shows them inside the picture. */
export function initCaptions() {
  const all = [...document.querySelectorAll("video.vd")], lang = document.documentElement.lang;
  all.forEach((v) => {
    const tracks = [...v.textTracks];
    let on = tracks.find((t) => t.language === lang) || tracks[0];
    if (!on) return;
    const line = document.createElement("p");
    line.className = "vd-c";
    line.setAttribute("aria-hidden", "true");
    v.after(line);
    const full = () => document.fullscreenElement === v || v.webkitDisplayingFullscreen === true;
    const draw = () => {
      const cue = on.activeCues && on.activeCues[0];
      line.textContent = cue && !v.ended ? cue.text : "";
    };
    const set = () => {
      const shown = full() ? "showing" : "hidden";
      tracks.forEach((t) => { const m = t === on ? shown : "disabled"; if (t.mode !== m) t.mode = m; });
      draw();
    };
    tracks.forEach((t) => t.addEventListener("cuechange", draw));
    ["seeked", "ended", "play"].forEach((e) => v.addEventListener(e, draw));
    // another language chosen in the menu of the player
    v.textTracks.addEventListener("change", () => {
      const s = tracks.find((t) => t.mode === "showing");
      if (s && s !== on) { on = s; set(); }
    });
    ["fullscreenchange", "webkitbeginfullscreen", "webkitendfullscreen"].forEach((e) => v.addEventListener(e, () => setTimeout(set, 60)));
    v.addEventListener("play", () => all.forEach((o) => { if (o !== v) o.pause(); }));
    set();
  });
}
