// The cursor on every page: a small dot that follows the mouse exactly, and a ring that trails it a little.
// Over anything you can press the ring opens and the dot steps aside; pressing squeezes the ring; over a
// text field both give way to the normal text cursor. Only on a mouse, and never when motion is reduced.

// word(hit): optional, a one-word cue to show beside the dot. onFrame(hit): optional, called every frame.
export function setupCursor({ word, onFrame } = {}) {
  if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  let dot = document.getElementById("cursor");
  if (!dot) {
    dot = document.createElement("div");
    dot.className = "cursor";
    dot.id = "cursor";
    dot.setAttribute("aria-hidden", "true");
    dot.innerHTML = "<i></i><b></b>";
    document.body.appendChild(dot);
  }
  const ring = document.createElement("div");
  ring.className = "cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.innerHTML = "<i></i>";
  document.body.appendChild(ring);
  const label = dot.querySelector("b");
  document.documentElement.classList.add("has-cursor");

  let tx = innerWidth / 2, ty = innerHeight / 2, dx = tx, dy = ty, rx = tx, ry = ty, seen = false, inside = true, lastWord = "";
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    tx = e.clientX; ty = e.clientY; inside = true;
    if (!seen) { dx = rx = tx; dy = ry = ty; seen = true; }
  }, { passive: true });
  document.addEventListener("pointerleave", () => { inside = false; });
  document.documentElement.addEventListener("mouseleave", () => { inside = false; });
  window.addEventListener("pointerdown", () => ring.classList.add("down"));
  window.addEventListener("pointerup", () => ring.classList.remove("down"));
  window.addEventListener("blur", () => ring.classList.remove("down"));

  const loop = () => {
    dx += (tx - dx) * 0.5; dy += (ty - dy) * 0.5;
    rx += (tx - rx) * 0.17; ry += (ty - ry) * 0.17;
    dot.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    // Nothing is drawn until the mouse has moved once, so no dot sits in the middle of the screen.
    const show = seen && inside;
    dot.style.visibility = ring.style.visibility = seen ? "" : "hidden";
    const hit = show ? document.elementFromPoint(tx, ty) : null;
    const typing = !!hit?.closest?.("input, textarea, select, [contenteditable]");
    const press = !typing && !!hit?.closest?.("a, button, [role='button'], label, summary");
    dot.classList.toggle("off", !show || typing);
    ring.classList.toggle("off", !show || typing);
    dot.classList.toggle("grow", press);
    ring.classList.toggle("grow", press);
    const w = word && hit && !press && !typing ? word(hit) : "";
    if (w && w !== lastWord && label) { label.textContent = w; lastWord = w; }
    dot.classList.toggle("hint", !!w);
    if (onFrame) onFrame(hit);
    requestAnimationFrame(loop);
  };
  loop();
  return { dot, ring };
}
