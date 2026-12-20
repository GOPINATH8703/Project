/**
 * GOPINATH — MONOCHROME FULL-PAGE HORIZONTAL PORTFOLIO
 * Deterministic Full-Page Horizontal Scroll Engine & Smart Header Auto-Hide Controller
 */

(function () {
  'use strict';

  const CHAPTER_LABELS = [
    'INTRODUCTION',
    'ABOUT ME',
    'TECHNICAL SKILLS',
    'SELECTED PROJECTS',
    'CASE STUDIES',
    'EDUCATION & JOURNEY',
    'CERTIFICATIONS',
    'RESUME',
    'CONTACT & FOOTER'
  ];

  function initFullPageHorizontalNav() {
    const viewport = document.getElementById('horizontal-viewport');
    const track = document.getElementById('horizontal-track');
    const panels = Array.from(document.querySelectorAll('.h-panel'));
    const header = document.getElementById('site-header');
    const topFade = document.getElementById('viewport-top-fade');
    const heroIndexStrip = document.querySelector('.hero-index-strip');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const hudDots = document.querySelectorAll('.hud-dot');
    const hudProgress = document.getElementById('hud-progress-fill');
    const hudNum = document.getElementById('hud-chapter-num');
    const hudName = document.getElementById('hud-chapter-name');
    const hudPrev = document.getElementById('hud-prev');
    const hudNext = document.getElementById('hud-next');
    const menuToggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    const backToStart = document.getElementById('back-to-top');

    if (!viewport || !track || !panels.length) return;

    let currentIndex = 0;
    let isTransitioning = false;
    let transitionTimer = null;
    let lastWheelTime = 0;
    let wheelGestureLocked = false;
    let wheelSilenceTimer = null;
    let edgePauseUntil = 0;
    let lastPanelScrollTop = 0;

    function showHeader() {
      if (!header) return;
      header.classList.remove('is-hidden');
    }

    function hideHeader() {
      if (!header) return;
      if (drawer?.classList.contains('is-open')) return;
      header.classList.add('is-hidden');
    }

    function syncTopEdgeState(panel) {
      if (!panel) return;
      const st = panel.scrollTop;
      const bg = getComputedStyle(panel).getPropertyValue('--panel-bg').trim() || '#000000';
      if (topFade) {
        topFade.style.setProperty('--active-panel-bg', bg);
        topFade.classList.toggle('is-visible', st > 8);
      }
      if (header) {
        header.classList.toggle('is-scrolled', st > 8);
      }
      if (heroIndexStrip && panel.id === 'home') {
        heroIndexStrip.classList.toggle('is-faded', st > 36);
      }
    }

    function applyTrackTransform(instant = false) {
      const w = viewport.clientWidth || window.innerWidth;
      viewport.style.setProperty('--vp-w', `${w}px`);
      if (instant) {
        track.classList.add('is-resizing');
      }
      track.style.transform = `translate3d(-${currentIndex * w}px, 0, 0)`;
      if (instant) {
        // Force style flush so transition restores cleanly after resize
        void track.offsetWidth;
        track.classList.remove('is-resizing');
      }
    }

    function finishTransition() {
      clearTimeout(transitionTimer);
      isTransitioning = false;
    }

    track.addEventListener('transitionend', (event) => {
      if (event.target === track && event.propertyName === 'transform') {
        finishTransition();
      }
    });

    function goToPanel(nextIndex, options = {}) {
      const { instant = false, updateHash = true } = options;
      const clamped = Math.max(0, Math.min(panels.length - 1, nextIndex));
      const changed = clamped !== currentIndex;
      currentIndex = clamped;

      if (!instant && changed) {
        isTransitioning = true;
        clearTimeout(transitionTimer);
        transitionTimer = setTimeout(finishTransition, 980);
      }

      applyTrackTransform(instant);

      // Reset target panel scroll cleanly so every section opens from its top header
      const activePanel = panels[currentIndex];
      activePanel.scrollTop = 0;
      lastPanelScrollTop = 0;
      if (heroIndexStrip) heroIndexStrip.classList.remove('is-faded');

      // Always reveal header cleanly when switching sections
      showHeader();
      syncTopEdgeState(activePanel);

      // Trigger section-specific choreography & adaptive dark/white theme
      panels.forEach((panel, idx) => {
        panel.classList.toggle('is-active', idx === currentIndex);
      });

      const isLightPanel = activePanel.getAttribute('data-theme') === 'light';
      document.body.classList.toggle('is-light-theme', isLightPanel);

      const navKey = activePanel.getAttribute('data-nav') || activePanel.id;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === navKey);
      });

      hudDots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });

      if (hudProgress) {
        const pct = ((currentIndex + 1) / panels.length) * 100;
        hudProgress.style.width = `${pct.toFixed(2)}%`;
      }
      if (hudNum) {
        hudNum.textContent = `0${currentIndex + 1} / 0${panels.length}`;
      }
      if (hudName) {
        hudName.textContent = CHAPTER_LABELS[currentIndex] || '';
      }
      if (hudPrev) {
        hudPrev.disabled = currentIndex === 0;
      }
      if (hudNext) {
        hudNext.disabled = currentIndex === panels.length - 1;
      }

      if (updateHash && activePanel.id && window.history?.replaceState) {
        const targetHash = `#${activePanel.id}`;
        if (window.location.hash !== targetHash) {
          window.history.replaceState(null, '', targetHash);
        }
      }
    }

    function stepPanel(direction) {
      if (isTransitioning) return;
      const target = currentIndex + direction;
      if (target < 0 || target >= panels.length) return;
      goToPanel(target);
    }

    window.scrollToPanel = function scrollToPanel(idx) {
      goToPanel(idx);
    };

    window.scrollToSection = function scrollToSection(id) {
      const targetIdx = panels.findIndex((p) => p.id === id);
      if (targetIdx !== -1) {
        goToPanel(targetIdx);
      }
    };

    // Listen to internal vertical scroll on every panel for smooth header auto-hide & edge scrim
    panels.forEach((panel) => {
      panel.addEventListener(
        'scroll',
        () => {
          if (panel !== panels[currentIndex]) return;
          const st = panel.scrollTop;
          const maxScroll = Math.max(0, panel.scrollHeight - panel.clientHeight);

          syncTopEdgeState(panel);

          // Pause briefly on hitting top/bottom edge so same inertia burst doesn't jump chapters
          if (st <= 1 || st >= maxScroll - 2) {
            edgePauseUntil = Date.now() + 240;
          }

          if (st <= 20) {
            showHeader();
          } else if (st > lastPanelScrollTop + 5 && st > 44) {
            hideHeader();
          } else if (st < lastPanelScrollTop - 5) {
            showHeader();
          }

          lastPanelScrollTop = st;
        },
        { passive: true }
      );
    });

    // Reveal header smoothly if pointer moves near top edge or focus enters header
    window.addEventListener(
      'mousemove',
      (event) => {
        if (event.clientY <= 84 && header?.classList.contains('is-hidden')) {
          showHeader();
        }
      },
      { passive: true }
    );

    header?.addEventListener('focusin', showHeader);

    // Deterministic Wheel Handler: 1 scroll gesture = exactly 1 section (absorbs trackpad inertia)
    viewport.addEventListener(
      'wheel',
      (event) => {
        const modal = document.getElementById('case-study-modal');
        if (modal?.classList.contains('is-open')) return;

        // Horizontal wheel or Shift+wheel inside the project card deck scrolls cards cleanly
        const insideDeck = event.target.closest('.projects-deck-viewport');
        if (insideDeck && (Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey)) {
          return;
        }

        const activePanel = panels[currentIndex];
        const absX = Math.abs(event.deltaX);
        const absY = Math.abs(event.deltaY);
        const isVerticalScroll = absY >= absX;

        // Respect genuine inner vertical overflow inside shorter screens/mobiles
        if (activePanel && isVerticalScroll && activePanel.scrollHeight > activePanel.clientHeight + 6) {
          const atTop = activePanel.scrollTop <= 1;
          const atBottom = activePanel.scrollTop + activePanel.clientHeight >= activePanel.scrollHeight - 2;
          if ((event.deltaY > 0 && !atBottom) || (event.deltaY < 0 && !atTop)) {
            return;
          }
          if (Date.now() < edgePauseUntil) {
            event.preventDefault();
            return;
          }
        }

        const primaryDelta = isVerticalScroll ? event.deltaY : event.deltaX;
        if (Math.abs(primaryDelta) < 8) return;

        event.preventDefault();

        // Keep absorbing trackpad momentum until wheel goes silent for 160ms
        clearTimeout(wheelSilenceTimer);
        wheelSilenceTimer = setTimeout(() => {
          wheelGestureLocked = false;
        }, 160);

        if (wheelGestureLocked || isTransitioning) {
          return;
        }

        wheelGestureLocked = true;
        stepPanel(primaryDelta > 0 ? 1 : -1);
      },
      { passive: false }
    );

    // Touch Swipe Support: horizontal swipe anywhere OR vertical swipe at panel edges
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartAtTop = true;
    let touchStartAtBottom = true;

    viewport.addEventListener(
      'touchstart',
      (event) => {
        if (!event.touches.length) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        const activePanel = panels[currentIndex];
        touchStartAtTop = !activePanel || activePanel.scrollTop <= 2;
        touchStartAtBottom =
          !activePanel || activePanel.scrollTop + activePanel.clientHeight >= activePanel.scrollHeight - 3;
      },
      { passive: true }
    );

    viewport.addEventListener(
      'touchend',
      (event) => {
        if (!event.changedTouches.length) return;
        const modal = document.getElementById('case-study-modal');
        if (modal?.classList.contains('is-open')) return;
        if (event.target.closest('.projects-deck-viewport, input, textarea, select, #profile-frame')) return;

        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);

        if (absX > 48 && absX > absY * 1.15) {
          stepPanel(dx < 0 ? 1 : -1);
        } else if (absY > 64 && absY > absX * 1.25) {
          if (dy < 0 && touchStartAtBottom) {
            stepPanel(1);
          } else if (dy > 0 && touchStartAtTop) {
            stepPanel(-1);
          }
        }
      },
      { passive: true }
    );

    // Keyboard navigation
    document.addEventListener('keydown', (event) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const modal = document.getElementById('case-study-modal');
      if (modal?.classList.contains('is-open')) return;

      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        stepPanel(1);
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        stepPanel(-1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        goToPanel(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToPanel(panels.length - 1);
      }
    });

    // Internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const id = href.slice(1);
        if (!document.getElementById(id)) return;
        event.preventDefault();
        window.scrollToSection(id);
      });
    });

    // HUD & cue buttons
    hudDots.forEach((dot) => {
      dot.addEventListener('click', () => goToPanel(Number(dot.dataset.goPanel)));
    });
    hudPrev?.addEventListener('click', () => stepPanel(-1));
    hudNext?.addEventListener('click', () => stepPanel(1));
    document.querySelectorAll('[data-next-panel]').forEach((btn) => {
      btn.addEventListener('click', () => stepPanel(1));
    });
    backToStart?.addEventListener('click', () => goToPanel(0));

    // Mobile Drawer
    function openDrawer() {
      if (!drawer || !menuToggle) return;
      showHeader();
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      drawerClose?.focus();
    }

    function closeDrawer() {
      if (!drawer || !menuToggle) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle?.addEventListener('click', () => {
      if (drawer?.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
    drawerClose?.addEventListener('click', closeDrawer);
    drawer?.querySelectorAll('[data-close-drawer], a').forEach((el) => {
      el.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      const modal = document.getElementById('case-study-modal');
      if (event.key === 'Escape' && !modal?.classList.contains('is-open') && drawer?.classList.contains('is-open')) {
        closeDrawer();
        menuToggle?.focus();
      }
    });

    // Keep track pixel-aligned on resize / mobile orientation change with zero flash
    window.addEventListener('resize', () => {
      applyTrackTransform(true);
      syncTopEdgeState(panels[currentIndex]);
    });
    window.addEventListener('orientationchange', () => {
      setTimeout(() => applyTrackTransform(true), 120);
    });

    // Honor initial URL hash deep-link cleanly
    const initialHashId = (window.location.hash || '').replace(/^#/, '');
    const initialIdx = panels.findIndex((p) => p.id === initialHashId);
    goToPanel(initialIdx >= 0 ? initialIdx : 0, { instant: true, updateHash: false });
  }

  document.addEventListener('DOMContentLoaded', initFullPageHorizontalNav);
})();
