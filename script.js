/* ============================================
   CONCEPTOS — script.js
   Noise Grain Gradient Background
   Degradado animado suave + grano estático
   ============================================ */

(function () {
  'use strict';

  /* ════════════════════════════════════════════
     1. NOISE GRAIN GRADIENT (Canvas)
        - Degradado CSS animado como base
        - Canvas encima con grano de ruido estático
        - El grano se regenera cada N frames
          dando sensación de textura viva pero sutil
     ════════════════════════════════════════════ */

  var canvas = document.getElementById('bg-canvas');
  var ctx    = canvas.getContext('2d');
  var W, H;
  var grainData;      // ImageData del grano pre-generado
  var frameCount = 0;
  var GRAIN_REFRESH = 3;   // regenerar grano cada 3 frames (sutil shimmer)
  var GRAIN_ALPHA   = 0.045; // intensidad del grano — muy sutil

  /* -- Genera el grano de ruido blanco -- */
  function generateGrain() {
    var id   = ctx.createImageData(W, H);
    var data = id.data;
    for (var i = 0; i < data.length; i += 4) {
      var v = (Math.random() * 255) | 0;
      data[i]   = v;
      data[i+1] = v;
      data[i+2] = v;
      data[i+3] = (Math.random() * 255 * GRAIN_ALPHA) | 0;
    }
    return id;
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width  = W;
    canvas.height = H;
    grainData = generateGrain();
  }

  function renderGrain() {
    frameCount++;
    // Refrescar grano cada N frames para "shimmer" orgánico
    if (frameCount % GRAIN_REFRESH === 0) {
      grainData = generateGrain();
    }
    ctx.putImageData(grainData, 0, 0);
    requestAnimationFrame(renderGrain);
  }

  function initCanvas() {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    resize();
    window.addEventListener('resize', function () {
      resize();
    }, { passive: true });
    requestAnimationFrame(renderGrain);
  }

  /* ════════════════════════════════════════════
     2. ANIMACIONES ESCALONADAS DE BOTONES
     ════════════════════════════════════════════ */

  function initButtonAnimations() {
    var btns = document.querySelectorAll('.link-btn');
    btns.forEach(function (btn, i) {
      setTimeout(function () {
        btn.classList.add('visible');
      }, 1100 + i * 160);
    });
  }

  /* ════════════════════════════════════════════
     3. RIPPLE EN BOTONES
     ════════════════════════════════════════════ */

  function initRippleEffect() {
    if (!document.getElementById('ripple-style')) {
      var s = document.createElement('style');
      s.id  = 'ripple-style';
      s.textContent = '@keyframes ripple-anim{from{transform:scale(0);opacity:1}to{transform:scale(2.5);opacity:0}}';
      document.head.appendChild(s);
    }
    document.querySelectorAll('.link-btn').forEach(function (btn) {
      btn.addEventListener('pointerdown', function (e) {
        var r    = document.createElement('span');
        r.style.cssText = 'position:absolute;border-radius:50%;background:rgba(147,25,20,0.08);pointer-events:none;transform:scale(0);animation:ripple-anim 0.55s ease-out forwards;width:130px;height:130px;';
        var rect = btn.getBoundingClientRect();
        r.style.left = (e.clientX - rect.left - 65) + 'px';
        r.style.top  = (e.clientY - rect.top  - 65) + 'px';
        btn.appendChild(r);
        setTimeout(function () { r.remove(); }, 580);
      });
    });
  }

  /* ════════════════════════════════════════════
     BOOT
     ════════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', function () {
    initCanvas();
    initButtonAnimations();
    initRippleEffect();
  });

})();
