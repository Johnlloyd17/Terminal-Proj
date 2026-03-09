/* ══════════════════════════════════════════════════════════════════
   TERMINAL CLI — INTERACTIONS & EFFECTS
   ══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── BOOT SEQUENCE ─── */
  const bootLines = [
    'BIOS v3.1.4 — POST check ...................... [OK]',
    'Memory test: 16384 MB ......................... [OK]',
    'Loading kernel modules ........................ [OK]',
    'Mounting filesystem ........................... [OK]',
    'Starting network daemon ....................... [OK]',
    'Checking SSH keys ............................. [OK]',
    'Initializing GPU subsystem .................... [OK]',
    'Loading user profile: visitor ................. [OK]',
    '',
    'TERMINAL_SYS v2.0.26 — Ready.',
    '$ startx --session=portfolio',
    '',
    'Launching interface...',
  ];

  const bootScreen = document.getElementById('boot-screen');
  const bootText   = document.getElementById('boot-text');
  const mainContent = document.getElementById('main-content');
  let bootIndex = 0;

  function bootStep() {
    if (bootIndex < bootLines.length) {
      bootText.textContent += bootLines[bootIndex] + '\n';
      bootIndex++;
      // Scroll boot text to bottom
      bootText.scrollTop = bootText.scrollHeight;
      setTimeout(bootStep, 60 + Math.random() * 80);
    } else {
      // Boot complete — transition
      setTimeout(function () {
        bootScreen.classList.add('done');
        mainContent.classList.remove('hidden');
        // Start hero typing after reveal
        setTimeout(startHeroTyping, 800);
        // Start uptime counter
        startUptime();
        // Initialize scroll reveals
        initScrollReveal();
      }, 400);
    }
  }

  // Skip boot on click/key
  function skipBoot() {
    if (bootScreen.classList.contains('done')) return;
    bootIndex = bootLines.length;
    bootText.textContent = bootLines.join('\n') + '\n';
    bootScreen.classList.add('done');
    mainContent.classList.remove('hidden');
    setTimeout(startHeroTyping, 400);
    startUptime();
    initScrollReveal();
  }

  document.addEventListener('click', skipBoot, { once: true });
  document.addEventListener('keydown', skipBoot, { once: true });

  // Start boot
  setTimeout(bootStep, 300);

  /* ─── HERO TYPEWRITER ─── */
  const heroTypedEl = document.getElementById('hero-typed');
  const heroText = 'SYSTEM ONLINE. READY FOR DEPLOYMENT.';
  let charIndex = 0;

  function startHeroTyping() {
    if (!heroTypedEl) return;
    function typeChar() {
      if (charIndex < heroText.length) {
        heroTypedEl.textContent += heroText[charIndex];
        charIndex++;
        setTimeout(typeChar, 50 + Math.random() * 40);
      }
    }
    typeChar();
  }

  /* ─── MOBILE NAV TOGGLE ─── */
  var navToggle = document.getElementById('nav-toggle');
  var navLinks  = document.querySelector('.nav__links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    navToggle.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navLinks.classList.toggle('open');
      }
    });

    // Close nav when a link is clicked
    navLinks.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  /* ─── SCROLL REVEAL ─── */
  function initScrollReveal() {
    var panes = document.querySelectorAll('.pane');
    if (!panes.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Animate the left border bar
          var body = entry.target.querySelector('.pane__body');
          if (body) {
            setTimeout(function () {
              body.classList.add('visible');
            }, 300);
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    panes.forEach(function (pane) {
      observer.observe(pane);
    });
  }

  /* ─── UPTIME COUNTER ─── */
  var uptimeEl = document.getElementById('uptime-counter');
  var startTime = Date.now();

  function startUptime() {
    function updateUptime() {
      var elapsed = Date.now() - startTime;
      var s = Math.floor(elapsed / 1000) % 60;
      var m = Math.floor(elapsed / 60000) % 60;
      var h = Math.floor(elapsed / 3600000) % 24;
      var d = Math.floor(elapsed / 86400000);

      if (uptimeEl) {
        uptimeEl.textContent =
          pad(d) + ':' + pad(h) + ':' + pad(m) + ':' + pad(s);
      }
      requestAnimationFrame(updateUptime);
    }
    updateUptime();
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  /* ─── CONTACT FORM ─── */
  var form = document.getElementById('contact-form');
  var formOutput = document.getElementById('form-output');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name    = document.getElementById('name');
      var email   = document.getElementById('email');
      var message = document.getElementById('message');

      // Simple validation
      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        formOutput.innerHTML =
          '<span class="tag tag--err">[ERR]</span> All fields are required. Transmission aborted.';
        return;
      }

      // Simulate sending
      formOutput.innerHTML =
        '<span class="tag tag--warn">[...]</span> Establishing secure connection...';

      setTimeout(function () {
        formOutput.innerHTML =
          '<span class="tag tag--warn">[...]</span> Encrypting payload...';
      }, 600);

      setTimeout(function () {
        formOutput.innerHTML =
          '<span class="tag tag--ok">[OK]</span> Message transmitted successfully. Connection closed.';
        form.reset();
      }, 1500);
    });
  }

  /* ─── SMOOTH SCROLL FOR NAV (fallback for older browsers) ─── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
