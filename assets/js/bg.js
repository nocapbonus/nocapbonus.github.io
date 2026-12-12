(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia('(hover: none)').matches;
  if (reduce || touch) return;

  var root = document.documentElement;
  var tx = innerWidth / 2, ty = -400, x = tx, y = ty, px = 0, ptx = 0, running = false;

  function tick() {
    x += (tx - x) * 0.12; y += (ty - y) * 0.12; px += (ptx - px) * 0.05;
    root.style.setProperty('--bg-x', x.toFixed(1) + 'px');
    root.style.setProperty('--bg-y', y.toFixed(1) + 'px');
    root.style.setProperty('--bg-px', px.toFixed(1) + 'px');
    if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(ptx - px) > 0.5) {
      requestAnimationFrame(tick);
    } else { running = false; }
  }
  function start() { if (!running) { running = true; requestAnimationFrame(tick); } }

  addEventListener('pointermove', function (e) {
    tx = e.clientX; ty = e.clientY; ptx = (e.clientX / innerWidth - 0.5) * 80; start();
  }, { passive: true });
  document.addEventListener('pointerleave', function () { ty = -400; start(); });

  // Reflet sur les cartes
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--cx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--cy', (e.clientY - r.top) + 'px');
    }, { passive: true });
  });
})();
