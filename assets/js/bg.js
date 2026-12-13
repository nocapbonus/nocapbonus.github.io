(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia('(hover: none)').matches;
  if (reduce || touch) return;
  var light = document.querySelector('.site-bg__top');
  var items = [].slice.call(document.querySelectorAll('.deco__item')).map(function (el) {
    var rot = getComputedStyle(el).getPropertyValue('--rot').trim() || '0deg';
    return { el: el, d: parseFloat(el.dataset.depth) || 0.5, rot: rot };
  });
  var tx = 0, ty = 0, x = 0, y = 0, running = false;
  function tick() {
    x += (tx - x) * 0.07; y += (ty - y) * 0.07;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      it.el.style.transform = 'translate3d(' + (-x * it.d * 46).toFixed(1) + 'px,' + (-y * it.d * 32).toFixed(1) + 'px,0) rotate(' + it.rot + ')';
    }
    if (light) light.style.transform = 'translate3d(' + (x * 40).toFixed(1) + 'px,0,0)';
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.002) requestAnimationFrame(tick); else running = false;
  }
  function start() { if (!running) { running = true; requestAnimationFrame(tick); } }
  addEventListener('pointermove', function (e) {
    tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; start();
  }, { passive: true });
  document.addEventListener('pointerleave', function () { tx = 0; ty = 0; start(); });
})();
