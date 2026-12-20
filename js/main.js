/**
 * GOPINATH — MONOCHROME HORIZONTAL PORTFOLIO
 * Pure Frontend Configuration, Toast Utilities, Print Resume & Client-Side Contact Form
 */

window.PORTFOLIO_CONFIG = {
  socials: {
    email: {
      url: 'mailto:gopinath.dev.placeholder@example.com',
      display: 'gopinath.dev.placeholder@example.com',
      isPlaceholder: true
    },
    github: {
      url: '', // Replace with your GitHub URL, e.g. 'https://github.com/your-username'
      display: 'GitHub Profile (Placeholder — Update js/main.js)',
      isPlaceholder: true
    },
    linkedin: {
      url: '', // Replace with your LinkedIn URL
      display: 'LinkedIn Profile (Placeholder — Update js/main.js)',
      isPlaceholder: true
    },
    instagram: {
      url: '', // Replace with your Instagram URL
      display: 'Instagram Profile (Placeholder — Update js/main.js)',
      isPlaceholder: true
    }
  }
};

(function () {
  'use strict';

  const toastEl = document.getElementById('toast-notification');
  let toastTimer = null;

  /**
   * Show a monochrome non-blocking toast message.
   * @param {string} message
   */
  window.showToast = function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    toastEl.setAttribute('aria-hidden', 'false');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 3400);
  };

  function initSocialLinks() {
    const { socials } = window.PORTFOLIO_CONFIG;

    Object.entries(socials).forEach(([key, data]) => {
      document.querySelectorAll(`[data-social-text="${key}"]`).forEach((el) => {
        el.textContent = data.display;
      });

      document.querySelectorAll(`[data-social="${key}"]`).forEach((link) => {
        if (data.url && !data.isPlaceholder) {
          link.setAttribute('href', data.url);
          if (key !== 'email') {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
          }
        } else {
          link.addEventListener('click', (event) => {
            if (data.isPlaceholder || !data.url) {
              event.preventDefault();
              window.showToast(
                `${key.charAt(0).toUpperCase() + key.slice(1)} link is a placeholder. Update js/main.js with your URL.`
              );
              if (typeof window.scrollToSection === 'function' && !link.closest('#contact')) {
                window.scrollToSection('contact');
              }
            }
          });
        }
      });
    });
  }

  function initUtilities() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const printBtn = document.getElementById('print-resume-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }
  }

  /**
   * 100% Pure Frontend Contact Form Validation & Mailto Composition
   */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const statusBox = document.getElementById('form-status');
    const honeypot = document.getElementById('website');
    const fields = {
      name: document.getElementById('contact-name'),
      email: document.getElementById('contact-email'),
      subject: document.getElementById('contact-subject'),
      message: document.getElementById('contact-message')
    };

    function setFieldError(key, msg) {
      const input = fields[key];
      const errEl = document.getElementById(`error-${key}`);
      if (input) input.classList.toggle('is-invalid', Boolean(msg));
      if (errEl) errEl.textContent = msg || '';
    }

    function showFormStatus(type, message) {
      if (!statusBox) return;
      statusBox.className = `form-status is-visible is-${type}`;
      statusBox.textContent = message;
    }

    function validateForm() {
      let valid = true;
      const nameVal = fields.name.value.trim();
      const emailVal = fields.email.value.trim();
      const subjectVal = fields.subject.value.trim();
      const messageVal = fields.message.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameVal.length < 2) {
        setFieldError('name', '[!] Enter at least 2 characters for your name.');
        valid = false;
      } else {
        setFieldError('name', '');
      }

      if (!emailRegex.test(emailVal)) {
        setFieldError('email', '[!] Provide a valid email address.');
        valid = false;
      } else {
        setFieldError('email', '');
      }

      if (subjectVal.length < 3) {
        setFieldError('subject', '[!] Subject must be at least 3 characters.');
        valid = false;
      } else {
        setFieldError('subject', '');
      }

      if (messageVal.length < 10) {
        setFieldError('message', '[!] Message must be at least 10 characters.');
        valid = false;
      } else {
        setFieldError('message', '');
      }

      return valid;
    }

    Object.keys(fields).forEach((key) => {
      fields[key]?.addEventListener('input', () => {
        if (fields[key].classList.contains('is-invalid')) {
          validateForm();
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (honeypot && honeypot.value.trim() !== '') {
        form.reset();
        return;
      }

      if (!validateForm()) {
        showFormStatus('error', 'Please correct the highlighted fields before submitting.');
        return;
      }

      const nameVal = fields.name.value.trim();
      const emailVal = fields.email.value.trim();
      const subjectVal = fields.subject.value.trim();
      const messageVal = fields.message.value.trim();

      const emailConfig = window.PORTFOLIO_CONFIG.socials.email;
      const targetEmail = (emailConfig?.url || '').replace(/^mailto:/i, '');

      if (targetEmail && !emailConfig.isPlaceholder) {
        const mailtoBody = `From: ${nameVal} (${emailVal})\n\n${messageVal}`;
        const mailtoUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(mailtoBody)}`;
        window.location.href = mailtoUrl;
        showFormStatus('success', `Email draft opened for ${nameVal}. Thank you for reaching out!`);
      } else {
        showFormStatus(
          'success',
          `Message validated for ${nameVal} (${emailVal}). Update your real email in js/main.js to open your mail app automatically.`
        );
      }

      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSocialLinks();
    initUtilities();
    initContactForm();
  });
})();
