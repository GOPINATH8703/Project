/**
 * GOPINATH — MONOCHROME FULL-PAGE HORIZONTAL PORTFOLIO
 * Preloader, Page 1 Scroll Choreography & Cursor-Tracking Stage Glare Effects
 * (Hero portrait tilt & dust-particle physics live in js/particles.js)
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initPreloader() {
    const loader = document.getElementById('page-loader');
    const finishLoader = () => {
      if (loader) loader.classList.add('is-done');
      document.body.classList.add('is-ready');
    };

    if (prefersReducedMotion) {
      finishLoader();
      return;
    }

    window.setTimeout(finishLoader, 280);
  }

  /**
   * Smooth scroll-reactive choreography on Page 1 (#home) matching Sections 02-09.
   */
  function initHeroScrollEffects() {
    if (prefersReducedMotion) return;
    const homePanel = document.getElementById('home');
    if (!homePanel) return;

    const curves = homePanel.querySelector('.hero-editorial-curves');
    const visual = homePanel.querySelector('.hero-visual');

    homePanel.addEventListener(
      'scroll',
      () => {
        const st = homePanel.scrollTop;
        if (curves) {
          curves.style.transform = `translate3d(0, ${(st * -0.14).toFixed(1)}px, 0)`;
        }
        if (visual && window.innerWidth > 900) {
          visual.style.transform = `translate3d(0, ${(st * -0.06).toFixed(1)}px, 0)`;
        }
      },
      { passive: true }
    );
  }

  /**
   * Cursor-tracking monochrome spotlight glare on interactive project UI stages.
   * @param {Document|HTMLElement} root
   */
  window.bindInteractiveStages = function bindInteractiveStages(root = document) {
    if (prefersReducedMotion) return;
    const stages = root.querySelectorAll('.project-visual-stage');

    stages.forEach((stage) => {
      if (stage.dataset.glareBound === '1') return;
      stage.dataset.glareBound = '1';

      stage.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const rect = stage.getBoundingClientRect();
        const px = ((event.clientX - rect.left) / rect.width) * 100;
        const py = ((event.clientY - rect.top) / rect.height) * 100;
        stage.style.setProperty('--mx', `${px.toFixed(1)}%`);
        stage.style.setProperty('--my', `${py.toFixed(1)}%`);
      });
    });

    if (typeof window.initStageDustEffects === 'function') {
      window.initStageDustEffects(root);
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initHeroScrollEffects();
    window.bindInteractiveStages(document);
  });
})();
