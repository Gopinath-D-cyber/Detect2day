(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rig = document.querySelector('.lamp-pendulum');
  const spotlight = document.querySelector('.moving-spotlight');
  const root = document.documentElement;
  let angle = 0, velocity = 0, target = 0, lastScrollY = window.scrollY;
  let raf = 0, lastImpact = 0;

  // The lamp behaves like a suspended pendulum: scroll and pointer movement
  // add a little impulse; gravity and damping bring it naturally back to rest.
  function frame() {
    if (!rig || reduceMotion) return;
    const spring = (target - angle) * 0.018;
    velocity += spring;
    velocity *= 0.986;
    angle += velocity;
    target *= 0.992;
    rig.style.setProperty('--lamp-angle', `${angle.toFixed(2)}deg`);
    root.style.setProperty('--lamp-x', `${Math.sin(angle * Math.PI / 180) * 100}px`);
    if (Math.abs(angle) > 5 && Math.abs(velocity) < .035) velocity *= .9;
    raf = requestAnimationFrame(frame);
  }
  if (!reduceMotion) raf = requestAnimationFrame(frame);

  window.addEventListener('scroll', () => {
    if (reduceMotion) return;
    const now = window.scrollY;
    const delta = now - lastScrollY;
    lastScrollY = now;
    target = Math.max(-13, Math.min(13, target + Math.max(-4, Math.min(4, delta * .035))));
    const stamp = performance.now();
    if (Math.abs(delta) > 42 && stamp - lastImpact > 650) {
      lastImpact = stamp;
      rig?.classList.remove('is-hit');
      void rig?.offsetWidth;
      rig?.classList.add('is-hit');
      setTimeout(() => rig?.classList.remove('is-hit'), 700);
    }
  }, { passive:true });

  window.addEventListener('pointermove', event => {
    if (reduceMotion || !rig || event.pointerType === 'touch') return;
    const normalized = (event.clientX / Math.max(1, window.innerWidth) - .5);
    target += normalized * .006;
  }, { passive:true });

  // Brief glass splinters at the click point, while preserving the actual action.
  document.addEventListener('click', event => {
    if (reduceMotion) return;
    const layer = document.getElementById('glass-burst-layer');
    if (!layer) return;
    for (let i=0;i<11;i++) {
      const shard = document.createElement('i');
      shard.className = 'glass-shard';
      const angle = (Math.PI * 2 * i / 11) + (Math.random() - .5) * .42;
      const distance = 28 + Math.random() * 55;
      shard.style.setProperty('--x', `${event.clientX}px`);
      shard.style.setProperty('--y', `${event.clientY}px`);
      shard.style.setProperty('--dx', `${Math.cos(angle)*distance}px`);
      shard.style.setProperty('--dy', `${Math.sin(angle)*distance}px`);
      shard.style.setProperty('--rot', `${Math.random()*240-120}deg`);
      shard.style.setProperty('--w', `${4+Math.random()*7}px`);
      shard.style.setProperty('--h', `${8+Math.random()*14}px`);
      layer.appendChild(shard);
      shard.addEventListener('animationend', () => shard.remove(), {once:true});
    }
  }, { passive:true });
})();
