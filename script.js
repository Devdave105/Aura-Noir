/* ============================================================
   AURA NOIR — js/script.js
   All JS: Cart, Slider, Countdown, Mobile Menu, Modal, WhatsApp
   ============================================================ */

'use strict';

/* ──────────────────────────────────────
   PRODUCTS DATA
────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 1,
    name: 'Midnight Oud',
    desc: 'A rich, smoky blend of oud, amber, and dark rose — the scent of midnight luxury.',
    price: 18000,
    oldPrice: 22000,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1590156563701-7e8d1a44accc?w=600&q=80',
    category: 'Oriental'
  },
  {
    id: 2,
    name: 'Gold Elixir',
    desc: 'Warm sandalwood, vanilla orchid, and musk — timeless and deeply sensual.',
    price: 15000,
    oldPrice: 19000,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80',
    category: 'Woody'
  },
  {
    id: 3,
    name: 'Noir Blossom',
    desc: 'Delicate jasmine and black orchid over a warm base of patchouli and cedar.',
    price: 16500,
    oldPrice: null,
    badge: 'Limited',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
    category: 'Floral'
  },
  {
    id: 4,
    name: 'Velvet Musk',
    desc: 'Ultra-soft white musk woven with cashmere, iris, and powdery violet.',
    price: 14000,
    oldPrice: 17500,
    badge: '',
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600&q=80',
    category: 'Powdery'
  },
  {
    id: 5,
    name: 'Amber Royale',
    desc: 'Precious amber, frankincense, and aged cedarwood — fit for royalty.',
    price: 21000,
    oldPrice: 26000,
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80',
    category: 'Oriental'
  },
  {
    id: 6,
    name: 'Rose Noir',
    desc: 'Bulgarian rose absolute with smoky leather, saffron, and dark vetiver.',
    price: 17500,
    oldPrice: null,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=600&q=80',
    category: 'Floral'
  },
  {
    id: 7,
    name: 'Mystic Cedar',
    desc: 'Atlas cedarwood with bergamot, smoky incense, and a hint of sea salt.',
    price: 13500,
    oldPrice: 16000,
    badge: '',
    image: 'https://images.unsplash.com/photo-1600612253971-c5be59c5d5a8?w=600&q=80',
    category: 'Woody'
  },
  {
    id: 8,
    name: 'Saffron Kiss',
    desc: 'Exotic saffron and rose on a bed of oud, musk, and warm amber resin.',
    price: 19500,
    oldPrice: 24000,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1563170352-f67b4ee66e5a?w=600&q=80',
    category: 'Oriental'
  }
];

/* ──────────────────────────────────────
   CART STATE
────────────────────────────────────── */
const Cart = {
  items: [],

  init() {
    try {
      const saved = localStorage.getItem('aura_cart');
      if (saved) this.items = JSON.parse(saved);
    } catch (e) { this.items = []; }
    this.render();
  },

  save() {
    localStorage.setItem('aura_cart', JSON.stringify(this.items));
  },

  add(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const existing = this.items.find(i => i.id === productId);
    if (existing) {
      existing.qty++;
    } else {
      this.items.push({ id: productId, qty: 1 });
    }
    this.save();
    this.render();
    showToast(`${product.name} added to cart`);
    // animate cart button
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
      cartBtn.classList.add('pulse');
      setTimeout(() => cartBtn.classList.remove('pulse'), 600);
    }
  },

  remove(productId) {
    this.items = this.items.filter(i => i.id !== productId);
    this.save();
    this.render();
  },

  updateQty(productId, delta) {
    const item = this.items.find(i => i.id === productId);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    this.save();
    this.render();
  },

  getTotal() {
    return this.items.reduce((sum, item) => {
      const p = PRODUCTS.find(p => p.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  },

  getCount() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  render() {
    this._updateCount();
    this._renderPanel();
  },

  _updateCount() {
    document.querySelectorAll('.cart-count').forEach(el => {
      const count = this.getCount();
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  _renderPanel() {
    const body = document.getElementById('cart-body');
    const totalEl = document.getElementById('cart-total-amount');
    if (!body) return;

    if (this.items.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          <p>Your cart is empty.<br>Add a fragrance to begin.</p>
        </div>`;
      if (totalEl) totalEl.textContent = '₦0';
      return;
    }

    body.innerHTML = this.items.map(item => {
      const p = PRODUCTS.find(pr => pr.id === item.id);
      if (!p) return '';
      return `
        <div class="cart-item" data-id="${p.id}">
          <img class="cart-item-img" src="${p.image}" alt="${p.name}">
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">${formatPrice(p.price * item.qty)}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" data-action="dec" data-id="${p.id}">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" data-action="inc" data-id="${p.id}">+</button>
            </div>
          </div>
          <button class="remove-item" data-id="${p.id}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </button>
        </div>`;
    }).join('');

    if (totalEl) totalEl.textContent = formatPrice(this.getTotal());

    // bind events
    body.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = +btn.dataset.id;
        const delta = btn.dataset.action === 'inc' ? 1 : -1;
        Cart.updateQty(id, delta);
      });
    });
    body.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', () => Cart.remove(+btn.dataset.id));
    });
  }
};

/* ──────────────────────────────────────
   HELPERS
────────────────────────────────────── */
function formatPrice(n) {
  return '₦' + n.toLocaleString('en-NG');
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="20 6 9 12 4 10"/>
      <path d="M4 10l5 5 11-11"/>
    </svg>
    <span>${msg}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ──────────────────────────────────────
   PRODUCT CARD HTML
────────────────────────────────────── */
function buildProductCard(product, delay = 0) {
  return `
    <div class="product-card" data-aos="fade-up" data-aos-delay="${delay}">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <div class="product-overlay">
          <button class="quick-view" data-id="${product.id}">View Details</button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-meta">
          <span class="product-price">
            ${formatPrice(product.price)}
            ${product.oldPrice ? `<s>${formatPrice(product.oldPrice)}</s>` : ''}
          </span>
          <button class="add-to-cart" data-id="${product.id}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>`;
}

/* ──────────────────────────────────────
   NAVBAR
────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const cartBtns = document.querySelectorAll('.cart-btn');
  const closeCartBtn = document.getElementById('close-cart');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartPanel = document.getElementById('cart-panel');

  // scroll style
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    document.getElementById('back-to-top')?.classList.toggle('visible', window.scrollY > 400);
  });

  // hamburger
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // close mobile menu on link click
  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // open cart
  cartBtns.forEach(btn => {
    btn.addEventListener('click', openCart);
  });

  // close cart
  closeCartBtn?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', (e) => {
    if (e.target === cartOverlay) closeCart();
  });

  // active link
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && (href === currentPage || (currentPage === '' && href === 'index.html') || href.includes(currentPage))) {
      a.classList.add('active');
    }
  });
}

function openCart() {
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-panel').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-panel').classList.remove('open');
  document.body.style.overflow = '';
}

/* ──────────────────────────────────────
   CHECKOUT MODAL
────────────────────────────────────── */
function initCheckout() {
  const checkoutBtn = document.getElementById('checkout-btn');
  const modalOverlay = document.getElementById('modal-overlay');
  const closeModalBtn = document.getElementById('close-modal');
  const orderForm = document.getElementById('order-form');
  const placeOrderBtn = document.getElementById('place-order-btn');

  checkoutBtn?.addEventListener('click', () => {
    if (Cart.items.length === 0) { showToast('Your cart is empty!'); return; }
    closeCart();
    openModal();
  });

  document.querySelectorAll('.open-checkout').forEach(btn => {
    btn.addEventListener('click', () => {
      if (Cart.items.length === 0) { showToast('Your cart is empty!'); return; }
      openModal();
    });
  });

  closeModalBtn?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

  placeOrderBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    if (validateForm()) sendWhatsApp();
  });
}

function openModal() {
  renderOrderSummaryMini();
  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function renderOrderSummaryMini() {
  const container = document.getElementById('order-items-mini');
  const totalEl = document.getElementById('order-total-mini');
  if (!container) return;
  container.innerHTML = Cart.items.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    if (!p) return '';
    return `<div class="order-item-mini"><span>${p.name} × ${item.qty}</span><span>${formatPrice(p.price * item.qty)}</span></div>`;
  }).join('');
  if (totalEl) totalEl.textContent = formatPrice(Cart.getTotal());
}

function validateForm() {
  const fields = ['full-name', 'phone', 'address', 'location'];
  let valid = true;
  fields.forEach(id => {
    const input = document.getElementById(id);
    const err = document.getElementById(`${id}-error`);
    if (!input) return;
    const val = input.value.trim();
    if (!val) {
      input.classList.add('error');
      if (err) err.classList.add('show');
      valid = false;
    } else {
      input.classList.remove('error');
      if (err) err.classList.remove('show');
    }
    // phone validation
    if (id === 'phone' && val && !/^[0-9+\-\s]{7,15}$/.test(val)) {
      input.classList.add('error');
      const phoneErr = document.getElementById('phone-error');
      if (phoneErr) { phoneErr.textContent = 'Enter a valid phone number'; phoneErr.classList.add('show'); }
      valid = false;
    }
  });
  return valid;
}

function sendWhatsApp() {
  const name     = document.getElementById('full-name').value.trim();
  const phone    = document.getElementById('phone').value.trim();
  const address  = document.getElementById('address').value.trim();
  const location = document.getElementById('location').value.trim();

  const items = Cart.items.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return `- ${p.name} x${item.qty} = ${formatPrice(p.price * item.qty)}`;
  }).join('\n');

  const message =
`🛍️ *New Order — Aura Noir*

*Name:* ${name}
*Phone:* ${phone}
*Location:* ${location}
*Address:* ${address}

*Order Details:*
${items}

*Total:* ${formatPrice(Cart.getTotal())}

📦 Delivery: 2 days after payment confirmation.`;

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/2349031538922?text=${encoded}`, '_blank');

  // Clear cart after order
  Cart.items = [];
  Cart.save();
  Cart.render();
  closeModal();
  document.getElementById('order-form')?.reset();
  showToast('Order sent! We\'ll confirm shortly.');
}

/* ──────────────────────────────────────
   HERO SLIDER
────────────────────────────────────── */
function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(next, 5500);
  }

  document.getElementById('slide-next')?.addEventListener('click', () => { next(); startAuto(); });
  document.getElementById('slide-prev')?.addEventListener('click', () => { prev(); startAuto(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); startAuto(); }));

  slides[0].classList.add('active');
  dots[0]?.classList.add('active');
  startAuto();
}

/* ──────────────────────────────────────
   COUNTDOWN TIMER
────────────────────────────────────── */
function initCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 2);
  target.setHours(23, 59, 59, 0);

  const daysEl  = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl  = document.getElementById('cd-mins');
  const secsEl  = document.getElementById('cd-secs');
  if (!daysEl) return;

  function pad(n) { return String(n).padStart(2, '0'); }

  function update() {
    const diff = target - Date.now();
    if (diff <= 0) {
      [daysEl, hoursEl, minsEl, secsEl].forEach(el => el && (el.textContent = '00'));
      return;
    }
    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000) / 60000);
    const secs  = Math.floor((diff % 60000) / 1000);
    if (daysEl)  daysEl.textContent  = pad(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minsEl)  minsEl.textContent  = pad(mins);
    if (secsEl)  secsEl.textContent  = pad(secs);
  }
  update();
  setInterval(update, 1000);
}

/* ──────────────────────────────────────
   RENDER PRODUCTS (Home featured)
────────────────────────────────────── */
function renderFeaturedProducts() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const featured = PRODUCTS.slice(0, 6);
  grid.innerHTML = featured.map((p, i) => buildProductCard(p, i * 100)).join('');
  bindAddToCart(grid);
}

/* ──────────────────────────────────────
   RENDER PRODUCTS (Product page)
────────────────────────────────────── */
function renderAllProducts(filter = 'all') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  document.getElementById('product-count').textContent = filtered.length;
  grid.innerHTML = filtered.map((p, i) => buildProductCard(p, i * 80)).join('');
  if (typeof AOS !== 'undefined') AOS.refreshHard();
  bindAddToCart(grid);
}

function initProductFilters() {
  const filters = document.querySelectorAll('.filter-btn');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderAllProducts(btn.dataset.filter);
    });
  });
}

/* ──────────────────────────────────────
   BIND ADD-TO-CART BUTTONS
────────────────────────────────────── */
function bindAddToCart(container) {
  container.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = +btn.dataset.id;
      Cart.add(id);
      const orig = btn.innerHTML;
      btn.classList.add('added');
      btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 12 4 10"/><path d="M4 10l5 5 11-11"/></svg> Added`;
      setTimeout(() => { btn.classList.remove('added'); btn.innerHTML = orig; }, 1800);
    });
  });
}

/* ──────────────────────────────────────
   BACK TO TOP
────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  btn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ──────────────────────────────────────
   AOS INIT
────────────────────────────────────── */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, once: true, offset: 60, easing: 'ease-out-cubic' });
  }
}

/* ──────────────────────────────────────
   ACTIVE NAV SMOOTH SCROLLING
────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ──────────────────────────────────────
   FAQ ACCORDION
────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // close all
      document.querySelectorAll('.faq-question').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        b.closest('.faq-item').querySelector('.faq-answer').classList.remove('open');
      });

      // open clicked if it was closed
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });
}

/* ──────────────────────────────────────
   MAIN INIT
────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  Cart.init();
  initNavbar();
  initSlider();
  initCountdown();
  initCheckout();
  initBackToTop();
  initSmoothScroll();
  initFAQ();
  renderFeaturedProducts();
  renderAllProducts();
  initProductFilters();
  initAOS();
});