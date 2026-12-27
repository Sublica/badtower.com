/* Apply the saved motion preference and system setting before the gate loads. */
(() => {
  "use strict";

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const MOTION_KEY = "badtower-motion";
  let userPaused = false;
  try { userPaused = localStorage.getItem(MOTION_KEY) === "paused"; } catch { /* storage unavailable */ }
  const isPaused = () => userPaused || reduced.matches;

  const toggle = document.getElementById("motion-toggle");
  const icon = document.getElementById("motion-icon");
  const apply = () => {
    const paused = isPaused();
    document.body.classList.toggle("motion-paused", paused);
    document.dispatchEvent(new Event("motionchange"));
    if (!toggle) return;
    toggle.disabled = reduced.matches;
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.setAttribute("aria-label", paused ? "Resume motion" : "Pause motion");
    icon?.setAttribute("href", paused ? "#play" : "#pause");
  };
  toggle?.addEventListener("click", () => {
    userPaused = !userPaused;
    try { localStorage.setItem(MOTION_KEY, userPaused ? "paused" : "running"); } catch { /* storage unavailable */ }
    apply();
  });
  reduced.addEventListener("change", apply);
  apply();
})();
