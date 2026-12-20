/**
 * GOPINATH — MONOCHROME FULL-PAGE HORIZONTAL PORTFOLIO
 * Interactive Canvas Dust-Particle Disintegration & Reconstruction Engine
 *
 * - Hover / touch / focus breaks the portrait into thousands of tiny monochrome dust particles
 *   that scatter outward with organic swirl drift and respond to cursor/finger repulsion.
 * - On leave / release / blur, particles converge magnetically back into their exact original
 *   pixel positions, reconstructing the sharp portrait and sleeping the loop (0% idle CPU).
 * - Samples the full-resolution same-origin image on HTTP/HTTPS, and automatically falls back
 *   to an embedded miniature grayscale data URI when opened via file:// (zero SecurityError).
 */

(function () {
  'use strict';

  const FALLBACK_PORTRAIT_DATA_URI =
    'data:image/jpeg;base64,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';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Draw an image onto a canvas matching CSS `object-fit: cover; object-position: center 20%;`.
   */
  function drawImageCover(ctx, img, dx, dy, dw, dh, posY = 0.2) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;

    const imgRatio = iw / ih;
    const dstRatio = dw / dh;
    let sx = 0;
    let sy = 0;
    let sw = iw;
    let sh = ih;

    if (imgRatio > dstRatio) {
      sw = ih * dstRatio;
      sx = (iw - sw) * 0.5;
    } else {
      sh = iw / dstRatio;
      sy = (ih - sh) * posY;
    }

    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  /**
   * Portrait Dust-Particle Disintegration & Reconstruction Controller.
   */
  class PortraitParticleEngine {
    constructor(frameEl, imgEl, canvasEl) {
      this.frame = frameEl;
      this.img = imgEl;
      this.canvas = canvasEl;
      this.ctx = canvasEl.getContext('2d');
      this.particles = [];
      this.rafId = null;
      this.isDispersed = false;
      this.isReady = false;
      this.touchReleaseTimer = null;
      this.pointer = { x: 0, y: 0, active: false };
      this.bleedX = 56;
      this.bleedY = 56;
      this.imgOffsetX = 0;
      this.imgOffsetY = 0;
      this.imgWidth = 0;
      this.imgHeight = 0;
      this.canvasW = 0;
      this.canvasH = 0;
      this.dpr = 1;
      this.sampleImg = null;
      this.time = 0;

      if (!prefersReducedMotion && this.ctx) {
        this.init();
      }
    }

    init() {
      const startSampling = () => {
        this.loadSafeSampler((safeImg) => {
          this.sampleImg = safeImg;
          this.buildParticles();
          this.isReady = true;
          this.bindEvents();
        });
      };

      if (this.img.complete && this.img.naturalWidth > 0) {
        startSampling();
      } else {
        this.img.addEventListener('load', startSampling, { once: true });
      }

      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (!this.sampleImg) return;
          this.buildParticles();
          if (this.isDispersed) {
            this.startLoop();
          }
        }, 160);
      });
    }

    /**
     * Test whether the main <img> can be pixel-sampled without tainting canvas.
     * Falls back cleanly to embedded same-origin data URI on file:// origins.
     */
    loadSafeSampler(callback) {
      try {
        const probe = document.createElement('canvas');
        probe.width = 4;
        probe.height = 4;
        const pctx = probe.getContext('2d');
        pctx.drawImage(this.img, 0, 0, 4, 4);
        pctx.getImageData(0, 0, 4, 4); // Throws SecurityError on tainted file:// canvas
        callback(this.img);
      } catch (_err) {
        const fallback = new Image();
        fallback.onload = () => callback(fallback);
        fallback.src = FALLBACK_PORTRAIT_DATA_URI;
      }
    }

    buildParticles() {
      const wrap = this.img.closest('.profile-image-wrap');
      if (!wrap) return;
      const w = wrap.offsetWidth;
      const h = wrap.offsetHeight;
      if (w < 40 || h < 40) return;

      const isMobile = window.innerWidth <= 768;
      this.bleedX = isMobile ? 6 : 72;
      this.bleedY = isMobile ? 10 : 66;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Use layout offsets (unaffected by parent scale/rotate transforms) for exact alignment
      const relLeft = wrap.offsetLeft - this.bleedX;
      const relTop = wrap.offsetTop - this.bleedY;
      this.imgOffsetX = this.bleedX;
      this.imgOffsetY = this.bleedY;
      this.imgWidth = w;
      this.imgHeight = h;
      this.canvasW = this.imgWidth + this.bleedX * 2;
      this.canvasH = this.imgHeight + this.bleedY * 2;

      this.canvas.style.left = `${relLeft}px`;
      this.canvas.style.top = `${relTop}px`;
      this.canvas.style.width = `${this.canvasW}px`;
      this.canvas.style.height = `${this.canvasH}px`;
      this.canvas.width = Math.round(this.canvasW * this.dpr);
      this.canvas.height = Math.round(this.canvasH * this.dpr);

      // Sample image pixels into monochrome dust grains
      const offscreen = document.createElement('canvas');
      offscreen.width = this.imgWidth;
      offscreen.height = this.imgHeight;
      const octx = offscreen.getContext('2d');
      drawImageCover(octx, this.sampleImg, 0, 0, this.imgWidth, this.imgHeight, 0.2);

      let data;
      try {
        data = octx.getImageData(0, 0, this.imgWidth, this.imgHeight).data;
      } catch (_err) {
        return;
      }

      const step = isMobile ? 5 : 4;
      const particles = [];
      const cx = this.imgOffsetX + this.imgWidth * 0.5;
      const cy = this.imgOffsetY + this.imgHeight * 0.45;

      for (let y = 0; y < this.imgHeight; y += step) {
        for (let x = 0; x < this.imgWidth; x += step) {
          const i = (y * this.imgWidth + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // Perceived monochrome luminance boosted slightly to match CSS contrast filter
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          if (lum < 22) continue; // Skip pure black background so silhouette turns to clean floating dust

          const norm = Math.min(1, (lum - 22) / 220);
          const ox = this.imgOffsetX + x + (Math.random() - 0.5) * (step * 0.4);
          const oy = this.imgOffsetY + y + (Math.random() - 0.5) * (step * 0.4);

          const dx = ox - cx;
          const dy = oy - cy;
          const baseAngle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.15;
          const distFactor = 0.45 + Math.random() * 0.9;
          const maxRadius = isMobile ? 55 : 115;

          const shade = Math.round(145 + norm * 110);
          particles.push({
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            tx: ox + Math.cos(baseAngle) * (maxRadius * distFactor) + (Math.random() - 0.5) * 42,
            ty: oy + Math.sin(baseAngle) * (maxRadius * distFactor) - Math.random() * 34,
            size: (isMobile ? 1.45 : 1.2) + norm * (isMobile ? 1.35 : 1.25),
            shade,
            baseAlpha: 0.38 + norm * 0.62,
            alpha: 0.38 + norm * 0.62,
            phase: Math.random() * Math.PI * 2,
            speed: 0.068 + Math.random() * 0.048,
            burstDelay: 0
          });
        }
      }

      this.particles = particles;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    updatePointer(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      this.pointer.x = clientX - rect.left;
      this.pointer.y = clientY - rect.top;
      this.pointer.active = true;
    }

    scatter(clientX, clientY) {
      if (!this.isReady || !this.particles.length) return;
      clearTimeout(this.touchReleaseTimer);

      if (typeof clientX === 'number' && typeof clientY === 'number') {
        this.updatePointer(clientX, clientY);
      } else {
        this.pointer.x = this.imgOffsetX + this.imgWidth * 0.5;
        this.pointer.y = this.imgOffsetY + this.imgHeight * 0.5;
        this.pointer.active = false;
      }

      // Compute organic outward dust vectors biased away from the hover/touch point
      const isMobile = window.innerWidth <= 768;
      const maxSpread = isMobile ? 36 : 132;
      const wasDispersed = this.isDispersed;
      this.isDispersed = true;
      this.frame.classList.add('is-dispersed');

      if (!wasDispersed) {
        const px = this.pointer.x;
        const py = this.pointer.y;
        const maxDist = Math.hypot(this.imgWidth, this.imgHeight) || 400;

        for (let i = 0; i < this.particles.length; i += 1) {
          const p = this.particles[i];
          const dx = p.ox - px;
          const dy = p.oy - py;
          const dist = Math.hypot(dx, dy) || 1;
          const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.1;
          const reach = (0.35 + Math.random() * 0.9) * maxSpread;

          // Subtle upward dust drift + radial burst from impact origin
          p.tx = p.ox + Math.cos(angle) * reach + (Math.random() - 0.5) * 32;
          p.ty = p.oy + Math.sin(angle) * reach * 0.85 - Math.random() * 28;
          p.burstDelay = (dist / maxDist) * 0.24;

          // Small initial kick velocity for crisp instantaneous break-apart feel
          p.vx += Math.cos(angle) * (1.8 + Math.random() * 2.8);
          p.vy += Math.sin(angle) * (1.5 + Math.random() * 2.4) - Math.random() * 1.4;
        }
      }

      this.startLoop();
    }

    reconstruct() {
      if (!this.isReady) return;
      this.isDispersed = false;
      this.pointer.active = false;
      this.frame.classList.remove('is-dispersed');
      this.startLoop();
    }

    bindEvents() {
      const handleHoverStart = (event) => {
        if (event.pointerType === 'touch') return;
        this.scatter(event.clientX, event.clientY);
      };

      const handleHoverMove = (event) => {
        if (event.pointerType === 'touch') return;
        const rect = this.frame.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;

        const rotateY = ((px - 0.5) * 8).toFixed(2);
        const rotateX = (-(py - 0.5) * 8).toFixed(2);
        this.frame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        const wrap = this.img.closest('.profile-image-wrap');
        if (wrap) {
          wrap.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          wrap.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        }

        this.updatePointer(event.clientX, event.clientY);
        if (!this.isDispersed) {
          this.scatter(event.clientX, event.clientY);
        }
      };

      const handleHoverEnd = (event) => {
        if (event.pointerType === 'touch') return;
        this.frame.style.transform = '';
        this.reconstruct();
      };

      this.frame.addEventListener('pointerenter', handleHoverStart);
      this.frame.addEventListener('mouseenter', handleHoverStart);
      this.frame.addEventListener('pointermove', handleHoverMove);
      this.frame.addEventListener('mousemove', handleHoverMove);
      this.frame.addEventListener('pointerleave', handleHoverEnd);
      this.frame.addEventListener('mouseleave', handleHoverEnd);

      // Touch interactions: dramatic burst on touch/drag, reconstruct cleanly on release
      this.frame.addEventListener(
        'touchstart',
        (event) => {
          if (!event.touches.length) return;
          const t = event.touches[0];
          this.scatter(t.clientX, t.clientY);
        },
        { passive: true }
      );

      this.frame.addEventListener(
        'touchmove',
        (event) => {
          if (!event.touches.length) return;
          const t = event.touches[0];
          this.updatePointer(t.clientX, t.clientY);
        },
        { passive: true }
      );

      this.frame.addEventListener(
        'touchend',
        () => {
          clearTimeout(this.touchReleaseTimer);
          this.touchReleaseTimer = setTimeout(() => {
            this.reconstruct();
          }, 420);
        },
        { passive: true }
      );

      this.frame.addEventListener('touchcancel', () => this.reconstruct(), { passive: true });

      // Keyboard accessibility
      this.frame.addEventListener('focus', () => this.scatter());
      this.frame.addEventListener('blur', () => this.reconstruct());
    }

    startLoop() {
      if (this.rafId !== null) return;
      const tick = () => {
        this.time += 0.032;
        this.renderFrame();
      };
      this.rafId = requestAnimationFrame(tick);
    }

    renderFrame() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.canvasW, this.canvasH);

      let maxResidual = 0;
      const dispersing = this.isDispersed;
      const pointerActive = this.pointer.active && dispersing;
      const ptrX = this.pointer.x;
      const ptrY = this.pointer.y;
      const repulseR = 92;
      const repulseRSq = repulseR * repulseR;

      for (let i = 0; i < this.particles.length; i += 1) {
        const p = this.particles[i];

        if (dispersing) {
          if (p.burstDelay > 0) {
            p.burstDelay = Math.max(0, p.burstDelay - 0.025);
          } else {
            // Drift gently toward scattered target with organic sinusoidal dust turbulence
            const swirlX = Math.sin(this.time + p.phase) * 9;
            const swirlY = Math.cos(this.time * 0.85 + p.phase) * 7;
            const destX = p.tx + swirlX;
            const destY = p.ty + swirlY;

            p.vx += (destX - p.x) * 0.018;
            p.vy += (destY - p.y) * 0.018;
          }

          // Continuous cursor/finger repulsion inside the scattered dust cloud
          if (pointerActive) {
            const dx = p.x - ptrX;
            const dy = p.y - ptrY;
            const dSq = dx * dx + dy * dy;
            if (dSq > 1 && dSq < repulseRSq) {
              const d = Math.sqrt(dSq);
              const force = ((repulseR - d) / repulseR) * 2.4;
              p.vx += (dx / d) * force;
              p.vy += (dy / d) * force;
            }
          }

          p.vx *= 0.88;
          p.vy *= 0.88;
          p.x += p.vx;
          p.y += p.vy;

          // Subtle shimmering dust alpha
          p.alpha = p.baseAlpha * (0.72 + 0.28 * Math.sin(this.time * 2.2 + p.phase));
          maxResidual = 10; // Keep alive smoothly while dispersed
        } else {
          // Magnetic spring reconstruction back to exact home coordinates
          const dx = p.ox - p.x;
          const dy = p.oy - p.y;
          p.vx = p.vx * 0.72 + dx * p.speed;
          p.vy = p.vy * 0.72 + dy * p.speed;
          p.x += p.vx;
          p.y += p.vy;

          // Snap cleanly when extremely close
          const dist = Math.abs(dx) + Math.abs(dy);
          if (dist > maxResidual) maxResidual = dist;
          p.alpha += (p.baseAlpha - p.alpha) * 0.14;
        }

        ctx.fillStyle = `rgba(${p.shade},${p.shade},${p.shade},${p.alpha.toFixed(2)})`;
        ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }

      if (!dispersing && maxResidual < 0.45) {
        // Reconstruction complete: clear canvas cleanly so the razor-sharp <img> shines at 0% CPU
        ctx.clearRect(0, 0, this.canvasW, this.canvasH);
        this.rafId = null;
        return;
      }

      this.rafId = requestAnimationFrame(() => {
        this.time += 0.032;
        this.renderFrame();
      });
    }
  }

  /**
   * Lightweight Monochrome Dust Burst Overlay for Project Visual Stages (on Hover / Touch)
   */
  function attachStageDustBurst(stage) {
    if (prefersReducedMotion || stage.dataset.dustBound === '1') return;
    stage.dataset.dustBound = '1';

    const canvas = document.createElement('canvas');
    canvas.className = 'stage-dust-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    stage.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let dots = [];
    let rafId = null;
    let active = false;

    function sizeCanvas() {
      const r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: r.width, h: r.height };
    }

    function spawnBurst(originX, originY) {
      const dims = sizeCanvas();
      if (!dims) return;
      dots = [];
      const count = 42;
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 2.2;
        const ox = originX + (Math.random() - 0.5) * dims.w * 0.45;
        const oy = originY + (Math.random() - 0.5) * dims.h * 0.45;
        dots.push({
          ox,
          oy,
          x: ox,
          y: oy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          size: 1.2 + Math.random() * 1.8,
          alpha: 0.35 + Math.random() * 0.55
        });
      }
      active = true;
      if (rafId === null) rafId = requestAnimationFrame(step);
    }

    function step() {
      const r = stage.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      let maxDist = 0;

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        if (active) {
          d.x += d.vx;
          d.y += d.vy;
          d.vx *= 0.96;
          d.vy *= 0.96;
          maxDist = 10;
        } else {
          const dx = d.ox - d.x;
          const dy = d.oy - d.y;
          d.x += dx * 0.14;
          d.y += dy * 0.14;
          d.alpha *= 0.91;
          const dist = Math.abs(dx) + Math.abs(dy);
          if (dist > maxDist) maxDist = dist;
        }

        if (d.alpha > 0.03) {
          ctx.fillStyle = `rgba(255,255,255,${d.alpha.toFixed(2)})`;
          ctx.fillRect(d.x, d.y, d.size, d.size);
        }
      }

      if (!active && (maxDist < 0.6 || dots.every((d) => d.alpha <= 0.03))) {
        ctx.clearRect(0, 0, r.width, r.height);
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(step);
    }

    stage.addEventListener('pointerenter', (event) => {
      const rect = stage.getBoundingClientRect();
      spawnBurst(event.clientX - rect.left, event.clientY - rect.top);
    });

    stage.addEventListener('pointerleave', () => {
      active = false;
    });

    stage.addEventListener(
      'touchstart',
      (event) => {
        if (!event.touches.length) return;
        const rect = stage.getBoundingClientRect();
        spawnBurst(event.touches[0].clientX - rect.left, event.touches[0].clientY - rect.top);
        setTimeout(() => {
          active = false;
        }, 480);
      },
      { passive: true }
    );
  }

  window.initStageDustEffects = function initStageDustEffects(root = document) {
    root.querySelectorAll('.project-visual-stage').forEach(attachStageDustBurst);
  };

  document.addEventListener('DOMContentLoaded', () => {
    const frame = document.getElementById('profile-frame');
    const img = frame?.querySelector('.profile-image');
    const canvas = document.getElementById('portrait-particle-canvas');

    if (frame && img && canvas) {
      new PortraitParticleEngine(frame, img, canvas);
    }
    window.initStageDustEffects(document);
  });
})();
