// Theme Switcher (persists in localStorage, falls back to system preference)
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const themeLabel = themeToggle.querySelector('.theme-label');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');

function applyTheme(theme, save = true) {
  root.setAttribute('data-theme', theme);
  const isLight = theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  themeIcon.textContent = isLight ? '☾' : '☀';
  themeLabel.textContent = isLight ? 'Dark' : 'Light';
  if (themeMeta) {
    themeMeta.setAttribute('content', isLight ? '#f8f5ef' : '#0c0b09');
  }
  if (save) {
    try { localStorage.setItem('sas-theme', theme); } catch (_) {}
  }
}

let savedTheme = null;
try { savedTheme = localStorage.getItem('sas-theme'); } catch (_) {}
applyTheme(savedTheme || (mediaQuery.matches ? 'light' : 'dark'), false);

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(next, true);
});

mediaQuery.addEventListener('change', e => {
  try {
    if (!localStorage.getItem('sas-theme')) {
      applyTheme(e.matches ? 'light' : 'dark', false);
    }
  } catch (_) {}
});

// Mobile Navigation Toggle
const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 780 && nav.classList.contains('open')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

// Dynamic Year in Footer
document.getElementById('year').textContent = new Date().getFullYear();

// Lightbox for 4-Slot Gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery-slot').forEach(slot => {
  const openLightbox = () => {
    lightboxImg.src = slot.dataset.src || slot.querySelector('img').src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  slot.addEventListener('click', openLightbox);
  slot.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox();
    }
  });
});

const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});

// Instant Quote & Order Builder (₹500 per head, A4 & A3 only)
const PRICE_PER_HEAD = 500;
const WHATSAPP_NUMBER = '919567300751';

let selectedHeads = 1;
let selectedSize = 'A4';
let sizeExtra = 0;

const totalPriceEl = document.getElementById('totalPrice');
const summaryTextEl = document.getElementById('summaryText');
const whatsappBtn = document.getElementById('whatsappOrderBtn');
const headPills = document.querySelectorAll('#headsGroup .pill');
const sizePills = document.querySelectorAll('#sizeGroup .pill');

function updateQuote() {
  const total = (selectedHeads * PRICE_PER_HEAD) + sizeExtra;
  const headLabel = selectedHeads === 1 ? '1 Head' : `${selectedHeads} Heads`;

  totalPriceEl.textContent = `₹${total.toLocaleString('en-IN')}`;
  summaryTextEl.textContent = `${headLabel} · ${selectedSize} Paper`;

  const message = `Hi Sachin Art Studio, I'd like to order a custom pencil portrait.\n• Heads: ${headLabel}\n• Paper Size: ${selectedSize}\n• Estimated Price: ₹${total.toLocaleString('en-IN')}`;
  whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

headPills.forEach(pill => {
  pill.addEventListener('click', () => {
    headPills.forEach(p => {
      p.classList.remove('active');
      p.setAttribute('aria-pressed', 'false');
    });
    pill.classList.add('active');
    pill.setAttribute('aria-pressed', 'true');
    selectedHeads = Number(pill.dataset.value);
    updateQuote();
  });
});

sizePills.forEach(pill => {
  pill.addEventListener('click', () => {
    sizePills.forEach(p => {
      p.classList.remove('active');
      p.setAttribute('aria-pressed', 'false');
    });
    pill.classList.add('active');
    pill.setAttribute('aria-pressed', 'true');
    selectedSize = pill.dataset.value;
    sizeExtra = Number(pill.dataset.extra);
    updateQuote();
  });
});

document.querySelectorAll('.select-plan').forEach(btn => {
  btn.addEventListener('click', () => {
    const heads = Number(btn.dataset.heads);
    headPills.forEach(p => {
      const match = Number(p.dataset.value) === heads;
      p.classList.toggle('active', match);
      p.setAttribute('aria-pressed', String(match));
    });
    selectedHeads = heads;
    updateQuote();
    document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
  });
});

updateQuote();
// Mobile Navigation Toggle
const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Dynamic Year in Footer
document.getElementById('year').textContent = new Date().getFullYear();

// Lightbox for 4-Slot Gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery-slot').forEach(slot => {
  const openLightbox = () => {
    lightboxImg.src = slot.dataset.src || slot.querySelector('img').src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  };
  slot.addEventListener('click', openLightbox);
  slot.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox();
    }
  });
});

const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
};

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// Instant Quote & Order Builder (₹500 per head, A4 & A3 only)
const PRICE_PER_HEAD = 500;
const WHATSAPP_NUMBER = '919567300751';

let selectedHeads = 1;
let selectedSize = 'A4';
let sizeExtra = 0;

const totalPriceEl = document.getElementById('totalPrice');
const summaryTextEl = document.getElementById('summaryText');
const whatsappBtn = document.getElementById('whatsappOrderBtn');
const headPills = document.querySelectorAll('#headsGroup .pill');
const sizePills = document.querySelectorAll('#sizeGroup .pill');

function updateQuote() {
  const total = (selectedHeads * PRICE_PER_HEAD) + sizeExtra;
  const headLabel = selectedHeads === 1 ? '1 Head' : `${selectedHeads} Heads`;

  totalPriceEl.textContent = `₹${total.toLocaleString('en-IN')}`;
  summaryTextEl.textContent = `${headLabel} · ${selectedSize} Paper`;

  const message = `Hi Sachin Art Studio, I'd like to order a custom pencil portrait.\n• Heads: ${headLabel}\n• Paper Size: ${selectedSize}\n• Estimated Price: ₹${total.toLocaleString('en-IN')}`;
  whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

headPills.forEach(pill => {
  pill.addEventListener('click', () => {
    headPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    selectedHeads = Number(pill.dataset.value);
    updateQuote();
  });
});

sizePills.forEach(pill => {
  pill.addEventListener('click', () => {
    sizePills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    selectedSize = pill.dataset.value;
    sizeExtra = Number(pill.dataset.extra);
    updateQuote();
  });
});

// Pricing Card "Select" Buttons jump to Quote Builder
document.querySelectorAll('.select-plan').forEach(btn => {
  btn.addEventListener('click', () => {
    const heads = Number(btn.dataset.heads);
    headPills.forEach(p => {
      p.classList.toggle('active', Number(p.dataset.value) === heads);
    });
    selectedHeads = heads;
    updateQuote();
    document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
  });
});

updateQuote();
