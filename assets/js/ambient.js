/* Light ambient snow / ice cubes. Canvas only, no libraries.
   Sits behind all content, so it can never cover text or buttons.
   Runs at ~30fps with gradients built once per particle, so it stays cheap on a phone. */
(function () {
  'use strict';
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var cvs = document.getElementById('ambient');
  if (!cvs) return;
  var ctx = cvs.getContext('2d', { alpha: true });
  if (!ctx) return;

  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.6);
  var parts = [];
  var running = true;
  var last = 0;
  var FRAME = 1000 / 30;
  var canRound = typeof ctx.roundRect === 'function';

  function count() {
    var w = window.innerWidth;
    if (w < 560) return 14;
    if (w < 900) return 24;
    return 40;
  }

  function make(seed) {
    var cube = Math.random() < 0.45;
    var p = {
      x: Math.random() * W,
      y: seed ? Math.random() * H : -20 - Math.random() * H * 0.4,
      r: cube ? 4 + Math.random() * 6 : 1.2 + Math.random() * 2.4,
      cube: cube,
      vy: (cube ? 0.25 : 0.18) + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.28,
      a: 0.18 + Math.random() * 0.42,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.012,
      hue: Math.random() < 0.5 ? '190' : '255'
    };
    if (cube) {
      var g = ctx.createLinearGradient(-p.r, -p.r, p.r, p.r);
      g.addColorStop(0, 'rgba(190,225,255,.95)');
      g.addColorStop(1, 'hsla(' + p.hue + ',90%,72%,.65)');
      p.grad = g;
    }
    return p;
  }

  function size() {
    W = window.innerWidth;
    H = window.innerHeight;
    cvs.width = Math.floor(W * dpr);
    cvs.height = Math.floor(H * dpr);
    cvs.style.width = W + 'px';
    cvs.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = count();
    while (parts.length < n) parts.push(make(true));
    parts.length = n;
  }

  function draw(now) {
    if (running) requestAnimationFrame(draw);
    if (!now) now = performance.now();
    if (now - last < FRAME) return;
    last = now;

    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.y += p.vy;
      p.x += p.vx + Math.sin((p.y + i * 37) / 140) * 0.18;
      p.rot += p.vr;
      if (p.y > H + 24) { parts[i] = make(false); continue; }
      if (p.x < -30) p.x = W + 20;
      if (p.x > W + 30) p.x = -20;

      if (p.cube) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.grad;
        ctx.beginPath();
        if (canRound) ctx.roundRect(-p.r, -p.r, p.r * 2, p.r * 2, p.r * 0.34);
        else ctx.rect(-p.r, -p.r, p.r * 2, p.r * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.5)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.globalAlpha = p.a;
        ctx.fillStyle = 'rgba(225,240,255,.95)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(size, 150);
  }, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { running = false; }
    else if (!running) { running = true; last = 0; requestAnimationFrame(draw); }
  });

  size();
  requestAnimationFrame(draw);
})();
