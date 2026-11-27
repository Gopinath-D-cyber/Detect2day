/* Frame-synchronised lighting: requestAnimationFrame follows the display refresh cadence
   (60/90/120/144 Hz where supported). No timer-based animation or forced refresh rate. */
(() => {
  "use strict";
  const lamp = document.querySelector(".lamp-pendulum");
  const beam = document.querySelector(".spotlight-beam");
  const floor = document.querySelector(".spotlight-floor");
  if (!lamp) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let previous = 0, elapsed = 0, smoothHz = 60, frames = 0, sampleStart = 0;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  function frame(now) {
    if (reduceMotion.matches) {
      lamp.style.setProperty("--lamp-angle", "0deg");
      if (beam) beam.style.opacity = ".55";
      requestAnimationFrame(frame);
      return;
    }
    if (previous) {
      const delta = clamp(now - previous, 1, 40);
      elapsed += delta;
      frames++;
      if (now - sampleStart >= 500) {
        const measured = frames * 1000 / (now - sampleStart);
        smoothHz += (measured - smoothHz) * .22;
        frames = 0; sampleStart = now;
        document.documentElement.style.setProperty("--display-refresh-hz", smoothHz.toFixed(1));
      }
      // Smooth pendulum movement; delta-time keeps the motion consistent across refresh rates.
      const angle = Math.sin(elapsed * .00072) * 2.35 + Math.sin(elapsed * .00031) * .45;
      lamp.style.setProperty("--lamp-angle", angle.toFixed(3) + "deg");
      const shimmer = .88 + Math.sin(elapsed * .0011) * .035;
      if (beam) beam.style.opacity = shimmer.toFixed(3);
      if (floor) floor.style.opacity = (.8 + Math.sin(elapsed * .0007) * .08).toFixed(3);
    } else {
      sampleStart = now;
    }
    previous = now;
    requestAnimationFrame(frame);
  }
  document.addEventListener("visibilitychange", () => { previous = 0; sampleStart = 0; frames = 0; });
  reduceMotion.addEventListener?.("change", () => { previous = 0; });
  requestAnimationFrame(frame);
})();
