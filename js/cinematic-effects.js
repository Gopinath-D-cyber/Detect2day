(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const spotlight = document.querySelector('.moving-spotlight');
  let lastScroll = 0, scrollTick = false;
  function updateSpotlight() {
    if (!spotlight || reduceMotion) return;
    const y = Math.min(150, window.scrollY * 0.12);
    spotlight.style.setProperty('--spotlight-scroll', `${y}px`);
    const current = window.scrollY;
    if (Math.abs(current - lastScroll) > 65) {
      const cards = [...document.querySelectorAll('.panel,.landing-panel,.case-card,.evidence-card,.dash-panel')];
      const target = cards.find(el => { const r = el.getBoundingClientRect(); return r.top < window.innerHeight * .72 && r.bottom > window.innerHeight * .2; });
      if (target) { target.classList.remove('spotlight-hit'); void target.offsetWidth; target.classList.add('spotlight-hit'); }
      lastScroll = current;
    }
    scrollTick = false;
  }
  window.addEventListener('scroll', () => { if (!scrollTick) { scrollTick = true; requestAnimationFrame(updateSpotlight); } }, { passive:true });
  updateSpotlight();

  // A brief, decorative glass-fracture burst at the point of every pointer click.
  // It never blocks controls or changes their normal click behaviour.
  document.addEventListener('click', event => {
    if (reduceMotion) return;
    const layer = document.getElementById('glass-burst-layer');
    if (!layer) return;
    const count = 9;
    for (let i=0;i<count;i++) {
      const shard = document.createElement('i');
      shard.className = 'glass-shard';
      const angle = (Math.PI * 2 * i / count) + (Math.random() - .5) * .5;
      const distance = 34 + Math.random() * 62;
      shard.style.setProperty('--x', `${event.clientX}px`);
      shard.style.setProperty('--y', `${event.clientY}px`);
      shard.style.setProperty('--dx', `${Math.cos(angle)*distance}px`);
      shard.style.setProperty('--dy', `${Math.sin(angle)*distance}px`);
      shard.style.setProperty('--rot', `${Math.random()*260-130}deg`);
      shard.style.setProperty('--w', `${4+Math.random()*8}px`);
      shard.style.setProperty('--h', `${8+Math.random()*15}px`);
      layer.appendChild(shard);
      shard.addEventListener('animationend', () => shard.remove(), {once:true});
    }
  }, {passive:true});
})();
