/* =============================================
   HẠT DINH DƯỠNG WEB - MAIN JAVASCRIPT
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initMobileMenu();
  initScrollEffects();
  initAnimations();
  initProductTabs();
  initFilterTags();
  initProductFilterSelects();
  initLoadMoreProducts();
  initQuantitySelector();
  initSlider();
  initBackToTop();
  initScrollIndicator();
  initContactForm();
  initPolicyNav();
});

/* =============================================
   THEME SWITCHER
   ============================================= */
const themes = [
  { id: 'organic', name: 'Organic', desc: 'Tự nhiên dễ bán', colors: ['#6B8E23', '#F5F0E8', '#8B7355', '#FFFDF7'] },
  { id: 'premium', name: 'Premium', desc: 'Cao cấp sang trọng', colors: ['#2D5016', '#C9A96E', '#D4AF37', '#FBF9F3'] },
  { id: 'modern', name: 'Trẻ Trung', desc: 'Hiện đại năng động', colors: ['#7A9E7E', '#C4956A', '#E8A87C', '#FFFFFF'] },
  { id: 'rustic', name: 'Rustic', desc: 'Mộc mạc ấm áp', colors: ['#8B6914', '#6B7F5E', '#C17817', '#FDF8F0'] },
  { id: 'tropical', name: 'Tropical', desc: 'Nhiệt đới tươi mới', colors: ['#2E8B57', '#FF8C42', '#FFB347', '#FFFFF5'] },
  { id: 'dark', name: 'Dark', desc: 'Tối giản sang trọng', colors: ['#D4AF37', '#A0A0A0', '#E8C84A', '#1A1A1A'] }
];

function initThemeSwitcher() {
  const saved = localStorage.getItem('nut-theme') || 'organic';
  applyTheme(saved);

  const btn = document.querySelector('.theme-btn');
  const dropdown = document.querySelector('.theme-dropdown');
  if (!btn || !dropdown) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('active');
  });

  document.addEventListener('click', () => dropdown.classList.remove('active'));
  dropdown.addEventListener('click', (e) => e.stopPropagation());

  dropdown.querySelectorAll('.theme-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const themeId = opt.dataset.theme;
      applyTheme(themeId);
      dropdown.querySelectorAll('.theme-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      dropdown.classList.remove('active');
    });
  });
}

function applyTheme(themeId) {
  document.documentElement.setAttribute('data-theme', themeId);
  localStorage.setItem('nut-theme', themeId);
  document.querySelectorAll('.theme-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.theme === themeId);
  });
}

/* =============================================
   MOBILE MENU
   ============================================= */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav-links');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    nav.classList.toggle('active');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      nav.classList.remove('active');
    });
  });
}

/* =============================================
   SCROLL EFFECTS
   ============================================= */
function initScrollEffects() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    header.classList.toggle('scrolled', currentScroll > 50);
    lastScroll = currentScroll;
  });
}

/* =============================================
   SCROLL ANIMATIONS
   ============================================= */
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in, .slide-left, .slide-right').forEach(el => {
    observer.observe(el);
  });
}

/* =============================================
   PRODUCT TABS
   ============================================= */
function initProductTabs() {
  const tabs = document.querySelectorAll('.product-tab');
  const contents = document.querySelectorAll('.product-tab-content');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.tab);
      if (target) target.classList.add('active');
    });
  });
}

/* =============================================
   FILTER TAGS
   ============================================= */
function initFilterTags() {
  const tags = document.querySelectorAll('.filter-tag');
  if (!tags.length) return;

  tags.forEach(tag => {
    tag.addEventListener('click', () => {
      if (tag.dataset.group) {
        document.querySelectorAll(`.filter-tag[data-group="${tag.dataset.group}"]`)
          .forEach(t => t.classList.remove('active'));
      }
      tag.classList.toggle('active');
      filterProducts();
    });
  });
}

function initProductFilterSelects() {
  ['filter-category', 'filter-purpose', 'filter-price'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => filterProducts());
  });
}

function initLoadMoreProducts() {
  const btn = document.getElementById('load-more-products');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.disabled = true;
    btn.textContent = 'Đã hiển thị tất cả sản phẩm';
  });
}

function filterProducts() {
  const activeTags = Array.from(document.querySelectorAll('.filter-tag.active'))
    .map(t => t.dataset.filter);
  const cards = document.querySelectorAll('.product-card');
  const catSel = document.getElementById('filter-category');
  const purSel = document.getElementById('filter-purpose');
  const priceSel = document.getElementById('filter-price');
  const cat = catSel?.value || 'all';
  const pur = purSel?.value || 'all';
  const priceRange = priceSel?.value || 'all';

  cards.forEach(card => {
    let show = true;
    if (activeTags.length > 0) {
      const cardTags = (card.dataset.tags || '').split(',').map(s => s.trim());
      show = activeTags.some(t => cardTags.includes(t));
    }
    if (show && cat !== 'all' && card.dataset.category !== cat) show = false;
    if (show && pur !== 'all') {
      const purposes = (card.dataset.purpose || '').split(',').map(s => s.trim());
      show = purposes.includes(pur);
    }
    if (show && priceRange !== 'all') {
      const price = parseInt(card.dataset.price, 10) || 0;
      if (priceRange === 'under100' && price >= 100000) show = false;
      if (priceRange === '100-150' && (price < 100000 || price > 150000)) show = false;
      if (priceRange === '150-200' && (price < 150000 || price > 200000)) show = false;
      if (priceRange === 'over200' && price <= 200000) show = false;
    }
    card.style.display = show ? '' : 'none';
  });
}

/* =============================================
   QUANTITY SELECTOR
   ============================================= */
function initQuantitySelector() {
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('.qty-input');
      if (!input) return;
      let val = parseInt(input.value) || 1;
      if (btn.dataset.action === 'minus') val = Math.max(1, val - 1);
      if (btn.dataset.action === 'plus') val = Math.min(99, val + 1);
      input.value = val;
    });
  });
}

/* =============================================
   SIMPLE SLIDER
   ============================================= */
function initSlider() {
  document.querySelectorAll('.slider-container').forEach(slider => {
    const track = slider.querySelector('.slider-track');
    const dots = slider.querySelectorAll('.slider-dot');
    if (!track || !dots.length) return;

    let current = 0;
    const items = track.children;
    const total = items.length;

    function goTo(idx) {
      current = idx;
      const offset = -(current * 100);
      track.style.transform = `translateX(${offset}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => goTo(i));
    });

    setInterval(() => {
      goTo((current + 1) % total);
    }, 5000);
  });
}

/* =============================================
   BACK TO TOP
   ============================================= */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =============================================
   SCROLL INDICATOR
   ============================================= */
function initScrollIndicator() {
  const indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    indicator.style.width = scrolled + '%';
  });
}

/* =============================================
   CONTACT FORM
   ============================================= */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#e74c3c';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (valid) {
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Đang gửi...';
      btn.disabled = true;

      setTimeout(() => {
        alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.');
        form.reset();
        btn.textContent = originalText;
        btn.disabled = false;
      }, 1000);
    }
  });
}

/* =============================================
   POLICY NAV
   ============================================= */
function initPolicyNav() {
  const links = document.querySelectorAll('.policy-nav a');
  if (!links.length) return;

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* =============================================
   GENERATE THEME SWITCHER HTML
   ============================================= */
function getThemeSwitcherHTML() {
  let options = '';
  themes.forEach(t => {
    const dots = t.colors.map(c => `<span class="theme-color-dot" style="background:${c}"></span>`).join('');
    options += `
      <button class="theme-option" data-theme="${t.id}">
        <div class="theme-colors">${dots}</div>
        <div>
          <strong>${t.name}</strong>
          <small style="display:block;font-size:0.75rem;opacity:0.7">${t.desc}</small>
        </div>
      </button>`;
  });
  return options;
}

/* =============================================
   GLOBAL FLOATING STYLE SWITCHER (ADVANCED)
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  initAdvancedThemeSwitcher();
});

function initAdvancedThemeSwitcher() {
  const currentAdvancedStyle = localStorage.getItem('nut-advanced-style') || 'organic';
  applyAdvancedStyle(currentAdvancedStyle);

  // Inject the floating menu HTML if not present
  if (!document.querySelector('.advanced-style-switcher')) {
    const switcherHTML = `
      <style>
        .advanced-style-switcher {
          position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
          background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
          padding: 8px 12px; border-radius: 99px; display: flex; gap: 8px;
          box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1);
          z-index: 9999;
        }
        .adv-btn {
          background: transparent; border: none; color: rgba(255,255,255,0.7);
          padding: 10px 16px; border-radius: 99px; font-weight: 600; font-size: 14px;
          cursor: pointer; display: flex; align-items: center; gap: 8px; transition: 0.3s;
        }
        .adv-btn:hover { color: #fff; background: rgba(255,255,255,0.1); }
        .adv-btn.active { background: #fff; color: #0f172a; box-shadow: 0 4px 12px rgba(255,255,255,0.2); }
        .adv-btn.active i { color: #0ea5e9; }
        @media (max-width: 768px) {
           .advanced-style-switcher { width: 90%; overflow-x: auto; justify-content: flex-start; padding: 6px; }
           .adv-btn { white-space: nowrap; font-size: 13px; padding: 8px 12px; }
        }
      </style>
      <div class="advanced-style-switcher" id="global-theme-switcher">
        <button class="adv-btn ${currentAdvancedStyle === 'organic' ? 'active' : ''}" data-astyle="organic"><i class="fa-solid fa-leaf"></i> Organic</button>
        <button class="adv-btn ${currentAdvancedStyle === 'glass' ? 'active' : ''}" data-astyle="glass"><i class="fa-regular fa-clone"></i> Glass</button>
        <button class="adv-btn ${currentAdvancedStyle === 'bold' ? 'active' : ''}" data-astyle="bold"><i class="fa-solid fa-bolt"></i> Bold</button>
        <button class="adv-btn ${currentAdvancedStyle === 'minimal' ? 'active' : ''}" data-astyle="minimal"><i class="fa-solid fa-store"></i> E-commerce Minimal</button>
        <button class="adv-btn ${currentAdvancedStyle === 'craft' ? 'active' : ''}" data-astyle="craft"><i class="fa-solid fa-basket-shopping"></i> Rustic Craft</button>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', switcherHTML);
  }

  // Bind events
  document.querySelectorAll('.adv-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const styleName = btn.getAttribute('data-astyle');
      document.querySelectorAll('.adv-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyAdvancedStyle(styleName);
    });
  });
}

function applyAdvancedStyle(styleName) {
  localStorage.setItem('nut-advanced-style', styleName);
  
  // Remove existing dynamic styles if any
  const existingDynamic = document.getElementById('dynamic-advanced-style');
  if (existingDynamic) {
    existingDynamic.remove();
  }

  // Inject the specific CSS file
  if (styleName === 'glass') {
    const link = document.createElement('link');
    link.id = 'dynamic-advanced-style';
    link.rel = 'stylesheet';
    link.href = 'css/style_glass.css';
    document.head.appendChild(link);
  } else if (styleName === 'bold') {
    const link = document.createElement('link');
    link.id = 'dynamic-advanced-style';
    link.rel = 'stylesheet';
    link.href = 'css/style_bold.css';
    document.head.appendChild(link);
  } else if (styleName === 'minimal') {
    const link = document.createElement('link');
    link.id = 'dynamic-advanced-style';
    link.rel = 'stylesheet';
    link.href = 'css/style_minimal.css';
    document.head.appendChild(link);
  } else if (styleName === 'craft') {
    const link = document.createElement('link');
    link.id = 'dynamic-advanced-style';
    link.rel = 'stylesheet';
    link.href = 'css/style_craft.css';
    document.head.appendChild(link);
  }
}
