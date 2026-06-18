/* ============================================================
   MILLER HOUSE SCHOOL — main.js
   ============================================================ */

// ── Mobile sidebar ──────────────────────────────────────────
const sidebar = document.getElementById('sidebar');
const mobileToggle = document.getElementById('mobileToggle');
const overlay = document.createElement('div');
overlay.className = 'sidebar-overlay';
document.body.appendChild(overlay);

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
    mobileToggle.innerHTML = sidebar.classList.contains('open')
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });
}
overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
  if (mobileToggle) mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
});

// ── Scroll fade-in ───────────────────────────────────────────
const fadeEls = document.querySelectorAll('.fade-up');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
fadeEls.forEach(el => fadeObserver.observe(el));

// ── Active nav ───────────────────────────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-item').forEach(link => {
  const href = link.getAttribute('href');
  link.classList.toggle('active', href === currentPage);
});

// ── Contact form ─────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    btn.disabled = true;

    const formData = new FormData(contactForm);
    const data = {
      from_name:  `${formData.get('firstName')} ${formData.get('lastName')}`,
      from_email: formData.get('email'),
      phone:      formData.get('phone') || 'Not provided',
      role:       formData.get('role'),
      message:    formData.get('message'),
    };

    if (typeof emailjs !== 'undefined') {
      try {
        await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', data);
        showSuccess();
      } catch {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        alert('There was a problem sending your message. Please call us on 0116 2081368.');
      }
    } else {
      // Demo fallback — shows success screen without actually emailing
      setTimeout(showSuccess, 1000);
    }
  });
}

function showSuccess() {
  if (contactForm) contactForm.style.display = 'none';
  if (formSuccess) {
    formSuccess.style.display = 'block';
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// ── THEMES ───────────────────────────────────────────────────
const THEMES = {
  default: {
    label: 'Miller House',
    icon:  '🏫',
    '--navy':    '#1B3A5C',
    '--navy-d':  '#122740',
    '--navy-l':  '#234875',
    '--gold':    '#D4A843',
    '--gold-d':  '#B8902F',
    '--gold-l':  '#ECC96A',
    '--sky':     '#7BAFD4',
    '--sky-l':   '#A8CDE5',
    '--sky-d':   '#5A94BE',
    '--off-white':'#F7F8FA',
    '--light':   '#EEF2F7',
    '--border':  '#DDE4ED',
  },
  forest: {
    label: 'Forest',
    icon:  '🌿',
    '--navy':    '#1A3D2B',
    '--navy-d':  '#0F2A1C',
    '--navy-l':  '#245239',
    '--gold':    '#6DBF8A',
    '--gold-d':  '#4FA06C',
    '--gold-l':  '#90D4A8',
    '--sky':     '#A8D5B5',
    '--sky-l':   '#C4E8CF',
    '--sky-d':   '#7EC49A',
    '--off-white':'#F4F9F6',
    '--light':   '#E8F4EC',
    '--border':  '#C8E0D0',
  },
  sunset: {
    label: 'Sunset',
    icon:  '🌅',
    '--navy':    '#5C2A1B',
    '--navy-d':  '#3D1A0F',
    '--navy-l':  '#7A3825',
    '--gold':    '#F0884A',
    '--gold-d':  '#D4682A',
    '--gold-l':  '#F5AA7C',
    '--sky':     '#F4C08A',
    '--sky-l':   '#F8D4AA',
    '--sky-d':   '#E8A060',
    '--off-white':'#FDF8F4',
    '--light':   '#FAEDE4',
    '--border':  '#EDD4C4',
  },
  ocean: {
    label: 'Ocean',
    icon:  '🌊',
    '--navy':    '#0C3547',
    '--navy-d':  '#071F2C',
    '--navy-l':  '#154A61',
    '--gold':    '#00B4D8',
    '--gold-d':  '#0090AD',
    '--gold-l':  '#48CAE4',
    '--sky':     '#90E0EF',
    '--sky-l':   '#B8EEF8',
    '--sky-d':   '#48CAE4',
    '--off-white':'#F0FBFF',
    '--light':   '#E0F4FA',
    '--border':  '#B8DCE8',
  },
  midnight: {
    label: 'Midnight',
    icon:  '🌙',
    '--navy':    '#1A1A2E',
    '--navy-d':  '#0D0D1A',
    '--navy-l':  '#2A2A4A',
    '--gold':    '#E94560',
    '--gold-d':  '#C73050',
    '--gold-l':  '#F07090',
    '--sky':     '#533483',
    '--sky-l':   '#7B52B0',
    '--sky-d':   '#3A2460',
    '--off-white':'#F4F0FF',
    '--light':   '#EAE4F8',
    '--border':  '#D0C4EC',
  },
  warm: {
    label: 'Warm Cream',
    icon:  '☀️',
    '--navy':    '#3D2B1F',
    '--navy-d':  '#28190F',
    '--navy-l':  '#5A3E2E',
    '--gold':    '#C4872A',
    '--gold-d':  '#A06A1A',
    '--gold-l':  '#DDA84A',
    '--sky':     '#E8C07A',
    '--sky-l':   '#F0D4A0',
    '--sky-d':   '#D0A050',
    '--off-white':'#FDFAF4',
    '--light':   '#F8F0E0',
    '--border':  '#E8D8C0',
  },
};

function applyTheme(name) {
  const theme = THEMES[name] || THEMES.default;
  const root = document.documentElement;
  Object.entries(theme).forEach(([k, v]) => {
    if (k.startsWith('--')) root.style.setProperty(k, v);
  });
  localStorage.setItem('mhs-theme', name);
  // update active state in panel
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === name);
  });
}

// ── SETTINGS PANEL ───────────────────────────────────────────
function buildSettingsPanel() {
  // Button in sidebar
  const settingsBtn = document.getElementById('settingsBtn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      panel.classList.toggle('open');
    });
  }

  // Build panel HTML
  const panel = document.createElement('div');
  panel.className = 'settings-panel';
  panel.id = 'settingsPanel';
  panel.innerHTML = `
    <div class="settings-header">
      <div class="settings-title"><i class="fas fa-sliders"></i> Appearance</div>
      <button class="settings-close" id="settingsClose"><i class="fas fa-times"></i></button>
    </div>
    <div class="settings-body">
      <p class="settings-label">Choose a theme</p>
      <div class="theme-grid">
        ${Object.entries(THEMES).map(([key, t]) => `
          <button class="theme-btn${key === (localStorage.getItem('mhs-theme') || 'default') ? ' active' : ''}"
                  data-theme="${key}" title="${t.label}">
            <span class="theme-swatch" style="background:${t['--navy']};"></span>
            <span class="theme-swatch" style="background:${t['--gold']};"></span>
            <span class="theme-swatch" style="background:${t['--sky']};"></span>
            <span class="theme-name">${t.icon} ${t.label}</span>
          </button>
        `).join('')}
      </div>
      <p class="settings-label" style="margin-top:20px;">Font size</p>
      <div class="font-size-row">
        <button class="font-btn" data-size="small">A<small>A</small></button>
        <button class="font-btn active" data-size="medium">A</button>
        <button class="font-btn" data-size="large"><big>A</big></button>
      </div>
    </div>
    <div class="settings-footer">
      <span>Made with ❤️ by <strong>Hiallee</strong></span>
    </div>
  `;
  document.body.appendChild(panel);

  // Close button
  panel.querySelector('#settingsClose').addEventListener('click', () => {
    panel.classList.remove('open');
  });

  // Click outside to close
  document.addEventListener('click', (e) => {
    if (panel.classList.contains('open') &&
        !panel.contains(e.target) &&
        !document.getElementById('settingsBtn').contains(e.target)) {
      panel.classList.remove('open');
    }
  });

  // Theme buttons
  panel.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
  });

  // Font size
  const fontSizes = { small: '13px', medium: '15px', large: '17px' };
  panel.querySelectorAll('.font-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      panel.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.documentElement.style.setProperty('--base-font', fontSizes[btn.dataset.size]);
      localStorage.setItem('mhs-font', btn.dataset.size);
    });
  });

  // Restore saved font
  const savedFont = localStorage.getItem('mhs-font');
  if (savedFont) {
    panel.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
    const fb = panel.querySelector(`[data-size="${savedFont}"]`);
    if (fb) {
      fb.classList.add('active');
      document.documentElement.style.setProperty('--base-font', fontSizes[savedFont]);
    }
  }
}

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Restore theme
  applyTheme(localStorage.getItem('mhs-theme') || 'default');
  buildSettingsPanel();
});

// ── Testimonials slider ───────────────────────────────────────
function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const nav   = document.getElementById('testimonialsNav');
  if (!track || !nav) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0;
  let perView = window.innerWidth < 700 ? 1 : window.innerWidth < 1000 ? 2 : 3;
  const total = Math.ceil(cards.length / perView);

  // Build dots
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.className = 'testimonials-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    nav.appendChild(dot);
  }

  function goTo(idx) {
    current = idx;
    const cardWidth = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${idx * perView * cardWidth}px)`;
    nav.querySelectorAll('.testimonials-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  // Auto-advance
  let timer = setInterval(() => goTo((current + 1) % total), 5000);
  track.addEventListener('mouseenter', () => clearInterval(timer));
  track.addEventListener('mouseleave', () => { timer = setInterval(() => goTo((current + 1) % total), 5000); });
}

// ── Animated number counter ───────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('.stats-num[data-target]');
  if (!counters.length) return;

  const co = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      let start = 0;
      const duration = 1800;
      const step = target / (duration / 16);
      const tick = () => {
        start = Math.min(start + step, target);
        el.textContent = Math.floor(start) + suffix;
        if (start < target) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      co.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => co.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initTestimonials();
  initCounters();
});
