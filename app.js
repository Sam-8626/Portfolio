/**
 * Sam Daneyil T - Portfolio Interactive Engine
 * Handles Theme Toggling, Linux Security Simulator,
 * Skills Filtering, Modals, Clipboard Copy, and Contact Form.
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initSecurityDemo();
  initSkillsFilter();
  initModals();
  initCopyActions();
  initContactForm();
  initLocalClock();
  initScrollSpy();
});

/* ==========================================================================
   1. Theme Toggle System (Dark / Light Mode)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    showToast(`Switched to ${newTheme} mode`, 'info');
  });

  // Listen to OS system preference changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      const newTheme = e.matches ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
    }
  });
}

/* ==========================================================================
   2. Linux USB Security & AES-256 Auto-Wipe Interactive Simulator
   ========================================================================== */
function initSecurityDemo() {
  const btnConnected = document.getElementById('btn-token-connected');
  const btnDisconnected = document.getElementById('btn-token-disconnected');
  const cipherSelect = document.getElementById('cipher-mode');
  const lockoutSlider = document.getElementById('lockout-delay');
  const hardeningSlider = document.getElementById('hardening-level');
  const resetBtn = document.getElementById('reset-sec-btn');

  if (!btnConnected || !btnDisconnected || !cipherSelect || !lockoutSlider || !hardeningSlider) return;

  const tokenStatusText = document.getElementById('token-status-text');
  const cipherModeVal = document.getElementById('cipher-mode-val');
  const lockoutDelayVal = document.getElementById('lockout-delay-val');
  const hardeningLevelVal = document.getElementById('hardening-level-val');

  const secScore = document.getElementById('sec-score');
  const gaugeCircle = document.getElementById('sec-gauge-circle');
  const secStateBadge = document.getElementById('sec-state-badge');
  const secStateSubtext = document.getElementById('sec-state-subtext');
  const logFeed = document.getElementById('security-log-feed');
  const insightText = document.getElementById('sec-insight-text');

  const circumference = 2 * Math.PI * 68; // r=68 in SVG (~427.26)
  let isTokenConnected = true;

  function updateSimulation() {
    const cipherBits = parseInt(cipherSelect.value, 10);
    const delay = parseFloat(lockoutSlider.value);
    const hardening = parseInt(hardeningSlider.value, 10);

    // Update labels
    if (cipherBits === 256) cipherModeVal.textContent = 'AES-256 (Military Grade)';
    else if (cipherBits === 192) cipherModeVal.textContent = 'AES-192 (Enhanced)';
    else cipherModeVal.textContent = 'AES-128 (Standard)';

    lockoutDelayVal.textContent = `${delay.toFixed(1)} seconds (${delay <= 1.0 ? 'Instant' : 'Buffered'})`;
    hardeningLevelVal.textContent = `${hardening} / 10 (${hardening >= 8 ? 'Strict' : hardening >= 5 ? 'Moderate' : 'Basic'})`;

    let score = 0;
    const now = new Date().toLocaleTimeString();

    if (isTokenConnected) {
      tokenStatusText.textContent = 'Connected (Verified)';
      tokenStatusText.className = 'control-val text-success';

      // Calculate score based on parameters
      const cipherScore = (cipherBits / 256) * 50; // max 50
      const hardeningScore = (hardening / 10) * 40; // max 40
      const latencyBonus = delay <= 1.0 ? 10 : (5.0 - delay) * 2; // max 10

      score = Math.round(cipherScore + hardeningScore + latencyBonus);
      score = Math.min(100, Math.max(10, score));

      secScore.textContent = score;
      gaugeCircle.style.stroke = 'var(--accent-emerald)';
      secStateBadge.textContent = 'SECURED & ENCRYPTED';
      secStateBadge.style.background = 'rgba(16, 185, 129, 0.15)';
      secStateBadge.style.color = 'var(--accent-emerald)';
      secStateSubtext.textContent = `USB Hardware Token validated. AES-${cipherBits} GnuPG vault active with Level-${hardening} kernel policies.`;
      insightText.textContent = 'Daemon policy: Continuous token polling active. Cryptographic volume mounted with zero privilege escalation risk.';

      logFeed.innerHTML = `
        <div>[${now}] Kernel Udev Monitor: ID-0x9F82 OK</div>
        <div>[${now}] AES-${cipherBits} GnuPG Vault: MOUNTED (/mnt/secure)</div>
        <div>[${now}] Kernel Hardening Level: ${hardening}/10 Enforced</div>
        <div class="text-success">[${now}] System Status: NORMAL &bull; Defense Score ${score}%</div>
      `;
    } else {
      tokenStatusText.textContent = 'Detached (Lockdown Triggered)';
      tokenStatusText.className = 'control-val text-danger';

      score = 0;
      secScore.textContent = '0';
      gaugeCircle.style.stroke = 'var(--accent-rose)';
      secStateBadge.textContent = 'AUTO-WIPE ACTIVATED: LOCKED';
      secStateBadge.style.background = 'rgba(244, 63, 94, 0.15)';
      secStateBadge.style.color = 'var(--accent-rose)';
      secStateSubtext.textContent = `CRITICAL ALERT: Physical USB token removed! Cryptographic vault instantly locked and memory wiped in ${delay.toFixed(1)}s.`;
      insightText.textContent = `Auto-Wipe protocol executed within ${delay.toFixed(1)}s. Session terminated, swap purged, and encryption keys unmapped from memory.`;

      logFeed.innerHTML = `
        <div class="text-danger">[${now}] [ALERT] UDEV: USB Hardware Key Detached!</div>
        <div class="text-warning">[${now}] Auto-Wipe Daemon: Initiating in ${delay.toFixed(1)}s</div>
        <div class="text-danger">[${now}] AES-${cipherBits} Encryption Keys: UNMAPPED & PURGED</div>
        <div class="text-danger">[${now}] Vault Status: LOCKED &bull; Root Session Terminated</div>
      `;
    }

    // Gauge circle animation
    const offset = circumference - (score / 100) * circumference;
    gaugeCircle.style.strokeDashoffset = offset;
  }

  // Token button clicks
  btnConnected.addEventListener('click', () => {
    btnConnected.classList.add('active');
    btnDisconnected.classList.remove('active');
    isTokenConnected = true;
    updateSimulation();
    showToast('USB Token Attached: Hardware MFA Verified', 'success');
  });

  btnDisconnected.addEventListener('click', () => {
    btnDisconnected.classList.add('active');
    btnConnected.classList.remove('active');
    isTokenConnected = false;
    updateSimulation();
    showToast('USB Token Removed: Auto-Wipe Protocol Triggered!', 'info');
  });

  // Slider & Select changes
  cipherSelect.addEventListener('change', updateSimulation);
  lockoutSlider.addEventListener('input', updateSimulation);
  hardeningSlider.addEventListener('input', updateSimulation);

  // Reset button
  resetBtn.addEventListener('click', () => {
    btnConnected.classList.add('active');
    btnDisconnected.classList.remove('active');
    isTokenConnected = true;
    cipherSelect.value = '256';
    lockoutSlider.value = '0.5';
    hardeningSlider.value = '9';
    updateSimulation();
    showToast('Reset security sandbox to default parameters', 'info');
  });

  // Initial update
  updateSimulation();
}

/* ==========================================================================
   3. Skills Filter Matrix
   ========================================================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        if (filter === 'all') {
          card.classList.remove('hidden');
        } else {
          const categories = card.getAttribute('data-category').split(' ');
          if (categories.includes(filter)) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        }
      });
    });
  });
}

/* ==========================================================================
   4. Modals & Navigation System
   ========================================================================== */
function initModals() {
  // Mobile Drawer Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-drawer-cta');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
      });
    });
  }

  // Security Architecture Modal
  const openSecBtn = document.getElementById('open-security-modal');
  const secModal = document.getElementById('security-modal');
  const closeSecModal = document.getElementById('close-security-modal');
  const closeSecBtn = document.getElementById('close-sec-btn');
  const modalTrySecDemoBtn = document.getElementById('modal-try-sec-demo-btn');

  if (openSecBtn && secModal) {
    openSecBtn.addEventListener('click', () => {
      secModal.classList.add('active');
    });

    const closeSec = () => secModal.classList.remove('active');
    closeSecModal?.addEventListener('click', closeSec);
    closeSecBtn?.addEventListener('click', closeSec);
    modalTrySecDemoBtn?.addEventListener('click', closeSec);
  }

  // Resume Modal
  const viewResumeBtn = document.getElementById('view-resume-btn');
  const resumeModal = document.getElementById('resume-modal-dialog');
  const closeResumeModal = document.getElementById('close-resume-modal');
  const closeResumeBtn = document.getElementById('close-resume-btn');
  const printResumeBtn = document.getElementById('print-resume-btn');

  if (viewResumeBtn && resumeModal) {
    viewResumeBtn.addEventListener('click', () => {
      resumeModal.classList.add('active');
    });

    const closeResume = () => resumeModal.classList.remove('active');
    closeResumeModal?.addEventListener('click', closeResume);
    closeResumeBtn?.addEventListener('click', closeResume);

    printResumeBtn?.addEventListener('click', () => {
      window.print();
    });
  }

  // Close modals on clicking overlay backdrop or Escape key
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      e.target.classList.remove('active');
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    }
  });
}

/* ==========================================================================
   5. Copy to Clipboard Utility
   ========================================================================== */
function initCopyActions() {
  const copyBtns = document.querySelectorAll('.copy-btn');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
        showToast(`Copied to clipboard: ${textToCopy}`, 'success');
        setTimeout(() => {
          btn.innerHTML = originalHtml;
        }, 2000);
      } catch (err) {
        showToast('Failed to copy text', 'info');
      }
    });
  });
}

/* ==========================================================================
   6. Interactive Contact Form
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusMsg = document.getElementById('form-status');
  const sendBtn = document.getElementById('send-msg-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const role = form.role.value;
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      statusMsg.textContent = 'Please fill out all required fields.';
      statusMsg.className = 'form-status-msg text-danger';
      return;
    }

    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Preparing message...';

    setTimeout(() => {
      // Create mailto fallback link with prefilled subject and body
      const subject = encodeURIComponent(`Portfolio Inquiry: ${role} - from ${name}`);
      const body = encodeURIComponent(
        `Hi Sam Daneyil,

Name: ${name}
Email: ${email}
Topic / Role: ${role}

Message:
${message}`
      );
      
      const mailtoUrl = `mailto:samdaneyil9338@gmail.com?subject=${subject}&body=${body}`;

      statusMsg.textContent = 'Opening your email client to dispatch message...';
      statusMsg.className = 'form-status-msg text-success';
      showToast('Thank you! Redirecting to your email client...', 'success');

      window.location.href = mailtoUrl;

      setTimeout(() => {
        form.reset();
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fa-regular fa-paper-plane"></i> Send Message';
      }, 1500);
    }, 600);
  });
}

/* ==========================================================================
   7. Local Time in Udumalpet / Coimbatore Indicator
   ========================================================================== */
function initLocalClock() {
  const clockEl = document.getElementById('coimbatore-time');
  if (!clockEl) return;

  function updateTime() {
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };
    const formatter = new Intl.DateTimeFormat([], options);
    clockEl.textContent = formatter.format(new Date()) + ' (IST)';
  }

  updateTime();
  setInterval(updateTime, 1000);
}

/* ==========================================================================
   8. ScrollSpy for Navigation Highlights
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   9. Toast Notification Utility
   ========================================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const icon = type === 'success' 
    ? '<i class="fa-solid fa-circle-check"></i>' 
    : '<i class="fa-solid fa-circle-info"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}
