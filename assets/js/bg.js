(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia('(hover: none)').matches;
  if (reduce || touch) return;
  var root = document.documentElement;
  var items = [].slice.call(document.querySelectorAll('.deco__item')).map(function (el) {
    return { el: el, d: parseFloat(el.dataset.depth) || 0.5 };
  });
  var tx = 0, ty = 0, x = 0, y = 0, px = 0, running = false;
  function tick() {
    x += (tx - x) * 0.07; y += (ty - y) * 0.07;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      it.el.style.setProperty('--dx', (-x * it.d * 46).toFixed(1) + 'px');
      it.el.style.setProperty('--dy', (-y * it.d * 32).toFixed(1) + 'px');
    }
    root.style.setProperty('--bg-px', (x * 40).toFixed(1) + 'px');
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.002) requestAnimationFrame(tick); else running = false;
  }
  function start() { if (!running) { running = true; requestAnimationFrame(tick); } }
  addEventListener('pointermove', function (e) {
    tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; start();
  }, { passive: true });
  document.addEventListener('pointerleave', function () { tx = 0; ty = 0; start(); });
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--cx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--cy', (e.clientY - r.top) + 'px');
    }, { passive: true });
  });
})();
