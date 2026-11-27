(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rig = document.querySelector('.lamp-pendulum');
  const root = document.documentElement;
  if (!rig || reduceMotion) return;

  // Frame-rate independent damped pendulum. Small impulses from scrolling
  // make the lamp sway, then realistic damping lets it settle smoothly.
  let angle = 0;
  let velocity = 0;
  let lastScrollY = window.scrollY;
  let previousTime = 0;
  let pointerImpulse = 0;
  const spring = 19.5;
  const damping = 5.2;

  function animate(time) {
    const dt = Math.min(.032, Math.max(.001, previousTime ? (time - previousTime) / 1000 : 1 / 60));
    previousTime = time;
    const acceleration = (-spring * angle) - (damping * velocity) + pointerImpulse;
    velocity += acceleration * dt;
    angle += velocity * dt;
    pointerImpulse *= Math.exp(-7 * dt);
    angle = Math.max(-17, Math.min(17, angle));
    rig.style.setProperty('--lamp-angle', `${angle.toFixed(3)}deg`);
    root.style.setProperty('--lamp-x', `${(Math.sin(angle * Math.PI / 180) * 155).toFixed(1)}px`);
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const delta = y - lastScrollY;
    lastScrollY = y;
    velocity += Math.max(-2.8, Math.min(2.8, delta * .008));
  }, { passive: true });

  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const offset = event.clientX / Math.max(1, window.innerWidth) - .5;
    pointerImpulse += offset * .0008;
  }, { passive: true });

  // Glass-like click glints remain decorative and never intercept interaction.
  document.addEventListener('click', event => {
    const layer = document.getElementById('glass-burst-layer');
    if (!layer) return;
    for (let i = 0; i < 8; i++) {
      const shard = document.createElement('i');
      shard.className = 'glass-shard';
      const a = Math.PI * 2 * i / 8 + (Math.random() - .5) * .3;
      const d = 22 + Math.random() * 42;
      shard.style.setProperty('--x', `${event.clientX}px`);
      shard.style.setProperty('--y', `${event.clientY}px`);
      shard.style.setProperty('--dx', `${Math.cos(a) * d}px`);
      shard.style.setProperty('--dy', `${Math.sin(a) * d}px`);
      shard.style.setProperty('--rot', `${Math.random() * 180 - 90}deg`);
      shard.style.setProperty('--w', `${3 + Math.random() * 5}px`);
      shard.style.setProperty('--h', `${6 + Math.random() * 10}px`);
      layer.appendChild(shard);
      shard.addEventListener('animationend', () => shard.remove(), { once: true });
    }
  }, { passive: true });
})();
