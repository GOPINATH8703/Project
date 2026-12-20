/**
 * GOPINATH — MONOCHROME FULL-PAGE HORIZONTAL PORTFOLIO
 * Verified Projects Deck, Monochrome Code-Rendered Previews, Case Study Modal & Certifications
 */

(function () {
  'use strict';

  const FALLBACK_DATA = {
    projects: [
      {
        id: 'coe-automation',
        index: '01',
        title: 'COE Automation',
        category: 'fullstack',
        categoryLabel: 'Full Stack PHP',
        shortDescription:
          'College examination management system streamlining hall-ticket workflows, seat allocation, and academic record processing.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
        visualType: 'coe-matrix',
        screenshotPlaceholder: 'assets/images/projects/coe-automation.png',
        githubUrl: '',
        liveUrl: '',
        overview:
          'COE Automation is a full-stack academic examination management web application built to digitize core Controller of Examinations workflows. It centralizes student exam registrations, hall allocation records, subject mapping, and result administration into a unified browser interface.',
        problemStatement:
          'Manual examination scheduling, student verification, and hall-ticket preparation across multiple departments create administrative bottlenecks, data duplication, and higher risk of scheduling clashes.',
        solution:
          'Engineered a structured PHP and MySQL backend paired with a clean HTML, CSS, and JavaScript interface that organizes student records, exam timetables, and administrative lookups into validated relational tables.',
        keyFeatures: [
          'Structured student examination registration and subject mapping',
          'Relational MySQL database design for departments, courses, and exam schedules',
          'Role-separated administrative views for managing exam records',
          'Client-side and server-side form validation for accurate data entry'
        ],
        challenges:
          'Designing normalized MySQL schemas capable of keeping student, subject, and session records consistent while keeping search and update queries fast and straightforward in PHP.',
        architectureNote: 'Structured PHP modules · Normalized MySQL tables · Vanilla JS DOM state'
      },
      {
        id: 'gac-alumni-association',
        index: '02',
        title: 'GAC Alumni Association',
        category: 'web-json',
        categoryLabel: 'Web & JSON',
        shortDescription:
          'College alumni management platform connecting former students, batch records, and institutional updates.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'JSON'],
        visualType: 'alumni-network',
        screenshotPlaceholder: 'assets/images/projects/gac-alumni-association.png',
        githubUrl: '',
        liveUrl: '',
        overview:
          'GAC Alumni Association is a dedicated web platform designed to maintain long-term engagement between graduates and their institution. It provides a structured portal for alumni registration, batch directories, and community announcements.',
        problemStatement:
          'Without a centralized digital directory, alumni contact information, graduation cohorts, and institutional updates quickly become scattered across informal channels.',
        solution:
          'Built a lightweight, responsive portal using HTML, CSS, JavaScript, PHP, and JSON storage structures to register alumni profiles, filter members by graduation year or department, and surface community announcements.',
        keyFeatures: [
          'Alumni registration workflow with structured JSON data persistence',
          'Interactive directory filtering by batch year and department',
          'Clean responsive editorial layout accessible across desktop and mobile devices',
          'PHP-powered form processing with input sanitization'
        ],
        challenges:
          'Structuring JSON read/write operations safely in PHP to prevent concurrent write collisions and keep directory filtering snappy on the frontend.',
        architectureNote: 'PHP file-backed JSON endpoints · Responsive UI · Client-side search & filter'
      },
      {
        id: 'vk-motors',
        index: '03',
        title: 'VK Motors',
        category: 'web-json',
        categoryLabel: 'Web & JSON',
        shortDescription:
          'Car rental booking and management system featuring vehicle browsing, availability tracking, and booking requests.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'JSON'],
        visualType: 'fleet-booking',
        screenshotPlaceholder: 'assets/images/projects/vk-motors.png',
        githubUrl: '',
        liveUrl: '',
        overview:
          'VK Motors is a web-based car rental booking and fleet management system enabling customers to browse available vehicles, inspect rental details, and submit reservation requests while giving administrators structured booking oversight.',
        problemStatement:
          'Small-to-mid-sized rental businesses relying on manual booking logs face double-booking errors, unclear vehicle availability, and slow customer inquiry turnaround.',
        solution:
          'Developed an interactive vehicle showcase and booking workflow backed by PHP and JSON data records, pairing dynamic JavaScript filtering with structured booking validation.',
        keyFeatures: [
          'Interactive vehicle catalog with category and availability indicators',
          'Date-validated rental booking form with instant client-side feedback',
          'PHP + JSON backend handling vehicle listings and reservation records',
          'Mobile-friendly reservation layout designed for quick customer completion'
        ],
        challenges:
          'Synchronizing vehicle availability status with incoming reservation entries in JSON while validating pickup and return date ranges cleanly in JavaScript and PHP.',
        architectureNote: 'JSON catalog & booking store · PHP request handlers · Interactive fleet UI'
      },
      {
        id: 'cloud-profit-optimization',
        index: '04',
        title: 'Cloud Profit Optimization',
        category: 'fullstack',
        categoryLabel: 'Full Stack PHP',
        shortDescription:
          'Resource allocation and profit management system balancing compute workloads, cost parameters, and return metrics.',
        technologies: ['PHP', 'MySQL'],
        visualType: 'cloud-allocation',
        screenshotPlaceholder: 'assets/images/projects/cloud-profit-optimization.png',
        githubUrl: '',
        liveUrl: '',
        overview:
          'Cloud Profit Optimization is a backend-focused resource allocation and profit management system built with PHP and MySQL. It models resource demand, service cost factors, and allocation efficiency to support profit-oriented scheduling decisions.',
        problemStatement:
          'Inefficient allocation of finite cloud resources leads to either under-utilized capacity or missed high-value workloads, directly eroding net operational profit.',
        solution:
          'Implemented a database-backed PHP application that records resource pools, workload requests, and cost/revenue parameters in MySQL, computing optimal allocation summaries and profit margins.',
        keyFeatures: [
          'Structured MySQL data model for cloud resource units, requests, and cost tiers',
          'PHP calculation engine evaluating resource utilization and profit yield',
          'Allocation comparison views highlighting high-efficiency distribution',
          'Persistent tracking of resource states and historical allocation logs'
        ],
        challenges:
          'Translating multi-constraint resource allocation logic into clear, maintainable PHP routines backed by accurate MySQL queries.',
        architectureNote: 'PHP computation layer · Relational MySQL metrics store · Server-rendered summaries'
      },
      {
        id: 'college-attendance-management',
        index: '05',
        title: 'College Attendance Management',
        category: 'fullstack',
        categoryLabel: 'Full Stack PHP',
        shortDescription:
          'Student attendance management platform enabling streamlined daily roll-call logging and attendance tracking.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
        visualType: 'attendance-grid',
        screenshotPlaceholder: 'assets/images/projects/college-attendance-management.png',
        githubUrl: '',
        liveUrl: '',
        overview:
          'College Attendance Management is a full-stack academic tracking platform designed to simplify how faculty record daily student attendance and monitor class participation percentages across semesters.',
        problemStatement:
          'Paper-based attendance registers make compiling monthly eligibility reports time-consuming and prone to transcription mistakes.',
        solution:
          'Created a responsive web portal using HTML, CSS, JavaScript, PHP, and MySQL that allows quick session-wise marking, persistent attendance storage, and automated percentage summaries.',
        keyFeatures: [
          'Fast single-screen attendance marking workflow with toggleable status controls',
          'MySQL persistence organized by department, course, date, and student ID',
          'Automated calculation of cumulative attendance ratios per student',
          'Clean dashboard views designed for rapid daily classroom use'
        ],
        challenges:
          'Preventing duplicate attendance entries for the same class session and optimizing batch insert/update queries in PHP and MySQL.',
        architectureNote: 'PHP + MySQL batch records · Interactive JS status controls · Responsive tables'
      },
      {
        id: 'ai-career-copilot',
        index: '06',
        title: 'AI Career Copilot',
        category: 'analytics',
        categoryLabel: 'Data & Analytics',
        shortDescription:
          'Career guidance and analytics platform visualizing skill alignment, learning paths, and career readiness insights.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Chart.js'],
        visualType: 'career-analytics',
        screenshotPlaceholder: 'assets/images/projects/ai-career-copilot.png',
        githubUrl: '',
        liveUrl: '',
        overview:
          'AI Career Copilot is an interactive career guidance and analytics platform built to help students evaluate their technical strengths, explore target roles, and visualize structured skill progression through dynamic charts.',
        problemStatement:
          'Students preparing for technical roles often struggle to translate scattered coursework and skills into a clear, measurable roadmap aligned with target careers.',
        solution:
          'Combined a PHP-backed assessment workflow with JavaScript and Chart.js visualizations to turn user inputs into readable radar, bar, and progression charts alongside structured guidance recommendations.',
        keyFeatures: [
          'Interactive career profile & skill input workflow',
          'Dynamic Chart.js visualizations illustrating readiness and skill distribution',
          'PHP backend processing profile inputs and structured guidance logic',
          'Responsive analytics interface focused on clarity and actionable next steps'
        ],
        challenges:
          'Mapping qualitative student inputs into clear visual Chart.js datasets that remain legible and responsive across smaller mobile viewports.',
        architectureNote: 'Chart.js data visualization · PHP backend logic · Vanilla JS interactive state'
      },
      {
        id: 'servicenow-practice-projects',
        index: '07',
        title: 'ServiceNow Practice Projects',
        category: 'platform',
        categoryLabel: 'Platform / ITSM',
        shortDescription:
          'Hands-on ServiceNow platform practice focused on incident management workflows and role-based access control.',
        technologies: ['ServiceNow Platform'],
        visualType: 'servicenow-acl',
        screenshotPlaceholder: 'assets/images/projects/servicenow-practice-projects.png',
        githubUrl: '',
        liveUrl: '',
        overview:
          'A collection of hands-on enterprise workflow exercises on the ServiceNow platform centered on IT Service Management (ITSM) incident lifecycles and fine-grained Access Control Lists (ACLs).',
        problemStatement:
          'Enterprise service desks require strict governance so incidents route consistently through resolution states while sensitive records remain protected by least-privilege access rules.',
        solution:
          'Configured and tested incident management state transitions, priority rules, and table/field-level Access Control rules within a ServiceNow practice environment.',
        keyFeatures: [
          'End-to-end incident ticket lifecycle modeling (New, In Progress, Resolved, Closed)',
          'Role-based Access Control List (ACL) configuration and permission testing',
          'Structured assignment group routing and priority matrix practice',
          'Verification of read/write record visibility across distinct user roles'
        ],
        challenges:
          'Understanding ACL evaluation order (table-level vs. field-level rules and role inheritance) and validating that restricted roles cannot bypass record permissions.',
        architectureNote: 'ServiceNow ITSM · Incident Lifecycle · Role & ACL Governance'
      }
    ],
    certifications: [
      {
        id: 'mongodb-certificate',
        title: 'MongoDB Certificate',
        issuer: 'MongoDB',
        year: 'Completed — Add Year',
        status: 'verified',
        description:
          'Foundational certification covering document data modeling, CRUD operations, indexing fundamentals, and NoSQL database workflows.',
        imagePlaceholder: 'assets/images/certificates/mongodb-certificate.png',
        verificationUrl: ''
      },
      {
        id: 'certificate-slot-1',
        title: 'Additional Certificate Slot 01',
        issuer: 'Issuing Organization (Placeholder)',
        year: 'YYYY',
        status: 'placeholder',
        description:
          'Reserved slot for upcoming web development, full-stack engineering, or database certification. Update in data/projects.json.',
        imagePlaceholder: 'assets/images/certificates/certificate-01.png',
        verificationUrl: ''
      },
      {
        id: 'certificate-slot-2',
        title: 'Additional Certificate Slot 02',
        issuer: 'Issuing Organization (Placeholder)',
        year: 'YYYY',
        status: 'placeholder',
        description:
          'Reserved slot for additional cloud, ITSM, or JavaScript certification. Update in data/projects.json.',
        imagePlaceholder: 'assets/images/certificates/certificate-02.png',
        verificationUrl: ''
      }
    ]
  };

  let portfolioData = FALLBACK_DATA;
  let activeCaseIndex = 0;

  function renderProjectVisual(visualType) {
    switch (visualType) {
      case 'coe-matrix':
        return `
          <div class="viz-window">
            <div class="viz-topbar">
              <div class="viz-dots"><span></span><span></span><span></span></div>
              <span>coe_exam_hall.php</span>
            </div>
            <div class="viz-coe-grid">
              <div class="viz-coe-cell active">H-101</div>
              <div class="viz-coe-cell">H-102</div>
              <div class="viz-coe-cell pulse-on-hover">H-103</div>
              <div class="viz-coe-cell">H-104</div>
              <div class="viz-coe-cell">CS-A1</div>
              <div class="viz-coe-cell active">CS-A2</div>
              <div class="viz-coe-cell">CS-A3</div>
              <div class="viz-coe-cell pulse-on-hover">CS-A4</div>
            </div>
          </div>`;

      case 'alumni-network':
        return `
          <div class="viz-window">
            <div class="viz-topbar">
              <div class="viz-dots"><span></span><span></span><span></span></div>
              <span>alumni_directory.json</span>
            </div>
            <div class="viz-network-nodes">
              <div class="viz-node-card">
                <div class="viz-avatar"></div>
                <div class="viz-bar"></div>
                <div class="viz-bar short"></div>
              </div>
              <div class="viz-connector"></div>
              <div class="viz-node-card">
                <div class="viz-avatar"></div>
                <div class="viz-bar"></div>
                <div class="viz-bar short"></div>
              </div>
              <div class="viz-connector"></div>
              <div class="viz-node-card">
                <div class="viz-avatar"></div>
                <div class="viz-bar"></div>
                <div class="viz-bar short"></div>
              </div>
            </div>
          </div>`;

      case 'fleet-booking':
        return `
          <div class="viz-window">
            <div class="viz-topbar">
              <div class="viz-dots"><span></span><span></span><span></span></div>
              <span>vk_motors_fleet.php</span>
            </div>
            <div class="viz-fleet-rows">
              <div class="viz-fleet-row">
                <span>SEDAN · CLASS A</span>
                <span class="viz-status-pill open">AVAILABLE</span>
              </div>
              <div class="viz-fleet-row">
                <span>SUV · TOURING</span>
                <span class="viz-status-pill booked">RESERVED</span>
              </div>
            </div>
          </div>`;

      case 'cloud-allocation':
        return `
          <div class="viz-window">
            <div class="viz-topbar">
              <div class="viz-dots"><span></span><span></span><span></span></div>
              <span>profit_optimizer.sql</span>
            </div>
            <div class="viz-bars-wrap">
              <div class="viz-vbar" style="--h: 42%; --h-hover: 64%;"></div>
              <div class="viz-vbar accent" style="--h: 68%; --h-hover: 92%;"></div>
              <div class="viz-vbar" style="--h: 50%; --h-hover: 70%;"></div>
              <div class="viz-vbar accent" style="--h: 82%; --h-hover: 98%;"></div>
              <div class="viz-vbar" style="--h: 60%; --h-hover: 78%;"></div>
              <div class="viz-vbar accent" style="--h: 74%; --h-hover: 94%;"></div>
            </div>
          </div>`;

      case 'attendance-grid':
        return `
          <div class="viz-window">
            <div class="viz-topbar">
              <div class="viz-dots"><span></span><span></span><span></span></div>
              <span>attendance_log.php</span>
            </div>
            <div class="viz-att-matrix">
              <div class="viz-att-dot p"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div><div class="viz-att-dot a"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div>
              <div class="viz-att-dot p"></div><div class="viz-att-dot a"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div>
              <div class="viz-att-dot p"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div><div class="viz-att-dot a"></div><div class="viz-att-dot p"></div><div class="viz-att-dot p"></div>
            </div>
          </div>`;

      case 'career-analytics':
        return `
          <div class="viz-window">
            <div class="viz-topbar">
              <div class="viz-dots"><span></span><span></span><span></span></div>
              <span>copilot_chart.js</span>
            </div>
            <svg class="viz-chart-svg" viewBox="0 0 280 76" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 64 L280 64" stroke="#262626" stroke-width="1"/>
              <path d="M0 36 L280 36" stroke="#262626" stroke-width="1" stroke-dasharray="4 4"/>
              <path class="viz-chart-line" d="M8 60 L58 48 L108 52 L158 30 L208 24 L268 10" />
              <circle cx="158" cy="30" r="3" fill="#FFFFFF"/>
              <circle cx="268" cy="10" r="3.5" fill="#000000" stroke="#FFFFFF" stroke-width="2"/>
            </svg>
          </div>`;

      case 'servicenow-acl':
      default:
        return `
          <div class="viz-window">
            <div class="viz-topbar">
              <div class="viz-dots"><span></span><span></span><span></span></div>
              <span>incident_acl_flow</span>
            </div>
            <div class="viz-pipeline">
              <div class="viz-pipe-step">NEW</div>
              <div class="viz-pipe-step active">ACL CHECK</div>
              <div class="viz-pipe-step">RESOLVED</div>
            </div>
          </div>`;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderProjectCards(filter = 'all') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const projects = portfolioData.projects;
    let visibleOrder = 0;

    grid.innerHTML = projects
      .map((project, idx) => {
        const matches = filter === 'all' || project.category === filter;
        const staggerIndex = matches ? visibleOrder++ : 0;
        return `
          <article class="project-card anim-project-card ${matches ? '' : 'is-hidden'}" style="--i: ${staggerIndex};" data-category="${escapeHtml(project.category)}" data-project-idx="${idx}">
            <div class="project-visual-stage">
              <div class="stage-glare" aria-hidden="true"></div>
              <span class="project-stage-index">${escapeHtml(project.index)}</span>
              <span class="project-stage-cat">${escapeHtml(project.categoryLabel)}</span>
              ${renderProjectVisual(project.visualType)}
            </div>
            <div class="project-card-body">
              <h3 class="project-card-title">${escapeHtml(project.title)}</h3>
              <p class="project-card-desc">${escapeHtml(project.shortDescription)}</p>
              <ul class="tech-pill-list" aria-label="Technologies used">
                ${project.technologies.map((tech) => `<li class="tech-pill">${escapeHtml(tech)}</li>`).join('')}
              </ul>
              <div class="project-card-footer">
                <button type="button" class="case-study-trigger" data-open-case="${idx}">
                  <span>Open Case Study</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
                <span class="placeholder-hint">Links: Placeholder</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.scrollLeft = 0;
    requestAnimationFrame(updateDeckArrows);

    grid.querySelectorAll('[data-open-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-open-case'));
        renderSpotlight(idx, 'right');
        openCaseModal(idx, 'right');
      });
    });

    if (typeof window.bindInteractiveStages === 'function') {
      window.bindInteractiveStages(grid);
    }
  }

  function updateDeckArrows() {
    const deck = document.getElementById('projects-grid');
    const prevBtn = document.getElementById('deck-prev-btn');
    const nextBtn = document.getElementById('deck-next-btn');
    if (!deck || !prevBtn || !nextBtn) return;

    const maxScroll = Math.max(0, deck.scrollWidth - deck.clientWidth);
    prevBtn.disabled = deck.scrollLeft <= 2;
    nextBtn.disabled = deck.scrollLeft >= maxScroll - 2;
  }

  function initProjectDeckArrows() {
    const deck = document.getElementById('projects-grid');
    const prevBtn = document.getElementById('deck-prev-btn');
    const nextBtn = document.getElementById('deck-next-btn');
    if (!deck) return;

    prevBtn?.addEventListener('click', () => {
      deck.scrollBy({ left: -400, behavior: 'smooth' });
    });
    nextBtn?.addEventListener('click', () => {
      deck.scrollBy({ left: 400, behavior: 'smooth' });
    });

    // Click-and-drag horizontal pan inside the project deck
    let dragging = false;
    let startX = 0;
    let startLeft = 0;

    deck.addEventListener('mousedown', (event) => {
      if (event.button !== 0 || event.target.closest('button, a')) return;
      dragging = true;
      startX = event.clientX;
      startLeft = deck.scrollLeft;
      deck.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (event) => {
      if (!dragging) return;
      deck.scrollLeft = startLeft - (event.clientX - startX);
    });

    window.addEventListener('mouseup', () => {
      if (!dragging) return;
      dragging = false;
      deck.classList.remove('is-dragging');
    });

    deck.addEventListener('scroll', updateDeckArrows, { passive: true });
    window.addEventListener('resize', updateDeckArrows, { passive: true });
    updateDeckArrows();
  }

  function buildCaseStudyMarkup(project, direction = 'right', isModal = false) {
    const animClass = direction === 'left' ? 'slide-in-left' : 'slide-in-right';
    const headingId = isModal ? 'modal-project-title' : 'spotlight-project-title';
    const githubButton = project.githubUrl
      ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">GitHub Repository</a>`
      : `<button type="button" class="placeholder-link-btn" data-placeholder-action="GitHub repository URL">GitHub Link (Placeholder)</button>`;

    const liveButton = project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Live Demo</a>`
      : `<button type="button" class="placeholder-link-btn" data-placeholder-action="Live demo URL">Live Demo (Placeholder)</button>`;

    return `
      <div class="spotlight-grid ${animClass}">
        <div>
          <span class="mono-tag">CASE STUDY ${escapeHtml(project.index)} // ${escapeHtml(project.categoryLabel)}</span>
          <h3 class="spotlight-title" id="${headingId}">${escapeHtml(project.title)}</h3>
          <p class="spotlight-overview">${escapeHtml(project.overview)}</p>

          <div class="case-detail-blocks">
            <div class="case-detail-box">
              <h4>Problem Statement</h4>
              <p>${escapeHtml(project.problemStatement)}</p>
            </div>
            <div class="case-detail-box">
              <h4>Solution</h4>
              <p>${escapeHtml(project.solution)}</p>
            </div>
            <div class="case-detail-box span-2">
              <h4>Key Features</h4>
              <ul class="case-features-list">
                ${project.keyFeatures.map((feat) => `<li>${escapeHtml(feat)}</li>`).join('')}
              </ul>
            </div>
            <div class="case-detail-box span-2">
              <h4>Engineering Challenge</h4>
              <p>${escapeHtml(project.challenges)}</p>
            </div>
          </div>
        </div>

        <div class="spotlight-media-col">
          <div class="spotlight-visual-frame">
            <span class="mono-tag" style="margin-bottom: 12px;">Code-Rendered Monochrome Preview</span>
            ${renderProjectVisual(project.visualType)}
            <div class="screenshot-placeholder-box">
              <span>Screenshot Slot: ${escapeHtml(project.screenshotPlaceholder)}</span>
              <span>Ready</span>
            </div>
          </div>

          <div class="case-detail-box">
            <h4>Technology Stack</h4>
            <ul class="tech-pill-list" style="margin-bottom: 10px;">
              ${project.technologies.map((tech) => `<li class="tech-pill">${escapeHtml(tech)}</li>`).join('')}
            </ul>
            <p>${escapeHtml(project.architectureNote)}</p>
          </div>

          <div class="case-links-row">
            ${githubButton}
            ${liveButton}
          </div>
        </div>
      </div>
    `;
  }

  function bindPlaceholderButtons(container) {
    container.querySelectorAll('[data-placeholder-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const label = btn.getAttribute('data-placeholder-action');
        if (typeof window.showToast === 'function') {
          window.showToast(`${label} is a placeholder. Add the real URL in data/projects.json.`);
        }
      });
    });
  }

  function renderSpotlight(idx, direction = 'right') {
    const tabsContainer = document.getElementById('case-study-tabs');
    const spotlightContainer = document.getElementById('case-study-spotlight');
    if (!tabsContainer || !spotlightContainer) return;

    const projects = portfolioData.projects;
    const prevIdx = activeCaseIndex;
    activeCaseIndex = ((idx % projects.length) + projects.length) % projects.length;
    const dir = direction || (activeCaseIndex >= prevIdx ? 'right' : 'left');
    const project = projects[activeCaseIndex];

    tabsContainer.innerHTML = projects
      .map(
        (item, i) => `
        <button
          type="button"
          class="case-tab-btn ${i === activeCaseIndex ? 'active' : ''}"
          role="tab"
          aria-selected="${i === activeCaseIndex ? 'true' : 'false'}"
          data-case-tab="${i}"
        >
          ${escapeHtml(item.index)} · ${escapeHtml(item.title)}
        </button>
      `
      )
      .join('');

    tabsContainer.querySelectorAll('[data-case-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextIdx = Number(btn.getAttribute('data-case-tab'));
        renderSpotlight(nextIdx, nextIdx >= activeCaseIndex ? 'right' : 'left');
      });
    });

    spotlightContainer.innerHTML = buildCaseStudyMarkup(project, dir, false);
    bindPlaceholderButtons(spotlightContainer);
  }

  const modal = document.getElementById('case-study-modal');
  const modalBody = document.getElementById('case-modal-body');
  const modalIndexTag = document.getElementById('modal-project-index');
  const modalPrevBtn = document.getElementById('modal-prev-btn');
  const modalNextBtn = document.getElementById('modal-next-btn');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openCaseModal(idx, direction = 'right') {
    if (!modal || !modalBody) return;
    const projects = portfolioData.projects;
    activeCaseIndex = ((idx % projects.length) + projects.length) % projects.length;
    const project = projects[activeCaseIndex];

    if (modalIndexTag) {
      modalIndexTag.textContent = `CASE STUDY ${project.index} / 0${projects.length}`;
    }
    modalBody.innerHTML = buildCaseStudyMarkup(project, direction, true);
    bindPlaceholderButtons(modalBody);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modalCloseBtn?.focus();
  }

  function closeCaseModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function initModalEvents() {
    modalCloseBtn?.addEventListener('click', closeCaseModal);
    modal?.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeCaseModal);
    });
    modalPrevBtn?.addEventListener('click', () => {
      openCaseModal(activeCaseIndex - 1, 'left');
      renderSpotlight(activeCaseIndex, 'left');
    });
    modalNextBtn?.addEventListener('click', () => {
      openCaseModal(activeCaseIndex + 1, 'right');
      renderSpotlight(activeCaseIndex, 'right');
    });
    document.addEventListener('keydown', (event) => {
      if (!modal?.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        closeCaseModal();
      } else if (event.key === 'ArrowRight') {
        openCaseModal(activeCaseIndex + 1, 'right');
        renderSpotlight(activeCaseIndex, 'right');
      } else if (event.key === 'ArrowLeft') {
        openCaseModal(activeCaseIndex - 1, 'left');
        renderSpotlight(activeCaseIndex, 'left');
      }
    });
  }

  function renderCertifications() {
    const grid = document.getElementById('certifications-grid');
    if (!grid) return;

    grid.innerHTML = portfolioData.certifications
      .map((cert, idx) => {
        const isPlaceholder = cert.status === 'placeholder';
        return `
          <article class="cert-card anim-cert-card ${isPlaceholder ? 'is-placeholder' : ''}" style="--i: ${idx};">
            <div class="cert-visual">
              <div class="cert-seal" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              </div>
              <span class="cert-status-badge ${isPlaceholder ? 'slot' : 'verified'}">
                ${isPlaceholder ? 'Placeholder Slot' : 'Verified'}
              </span>
            </div>
            <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
            <p class="cert-issuer">${escapeHtml(cert.issuer)} · ${escapeHtml(cert.year)}</p>
            <p class="cert-desc">${escapeHtml(cert.description)}</p>
            <div class="cert-footer">
              <span>${escapeHtml(cert.imagePlaceholder)}</span>
              ${
                cert.verificationUrl
                  ? `<a href="${escapeHtml(cert.verificationUrl)}" target="_blank" rel="noopener noreferrer">Verify →</a>`
                  : `<span>Link Pending</span>`
              }
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const filter = btn.getAttribute('data-filter') || 'all';
        renderProjectCards(filter);
      });
    });
  }

  async function initProjectsModule() {
    try {
      const response = await fetch('data/projects.json');
      if (response.ok) {
        const parsed = await response.json();
        if (parsed && Array.isArray(parsed.projects)) {
          portfolioData = parsed;
        }
      }
    } catch (_err) {
      // Uses FALLBACK_DATA cleanly when opened directly via file://
    }

    renderProjectCards('all');
    initProjectDeckArrows();
    renderSpotlight(0, 'right');
    renderCertifications();
    initFilters();
    initModalEvents();
  }

  document.addEventListener('DOMContentLoaded', initProjectsModule);
})();
