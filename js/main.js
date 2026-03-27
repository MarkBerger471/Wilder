// ===== WILDER Hydration - Main JS =====
document.addEventListener('DOMContentLoaded', () => {

  // === Mobile Menu ===
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileOverlay = document.getElementById('mobileNavOverlay');
  if (mobileToggle && mobileOverlay) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      mobileOverlay.classList.toggle('active');
      document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
    });
    mobileOverlay.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // === Search Overlay ===
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.querySelector('.search-close');
  if (searchToggle && searchOverlay) {
    searchToggle.addEventListener('click', () => {
      searchOverlay.classList.add('active');
      searchOverlay.querySelector('.search-input')?.focus();
    });
    searchClose?.addEventListener('click', () => searchOverlay.classList.remove('active'));
    searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) searchOverlay.classList.remove('active'); });
  }

  // === Cart Drawer ===
  const cartToggle = document.getElementById('cartToggle');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartClose = document.querySelector('.cart-drawer-close');
  const cartCount = document.querySelector('.cart-count');
  const cartItemsEl = document.querySelector('.cart-items');
  const cartEmpty = document.querySelector('.cart-empty');
  const cartTotalPrice = document.querySelector('.cart-total-price');
  let cart = [];

  function openCart() {
    cartDrawer?.classList.add('active');
    cartOverlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    cartDrawer?.classList.remove('active');
    cartOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }
  function updateCartUI() {
    if (!cartItemsEl) return;
    const totalItems = cart.reduce((s, i) => s + i.qty, 0);
    const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);
    if (cartCount) cartCount.textContent = totalItems;
    if (cart.length === 0) {
      if (cartEmpty) cartEmpty.style.display = 'block';
      cartItemsEl.innerHTML = '';
    } else {
      if (cartEmpty) cartEmpty.style.display = 'none';
      cartItemsEl.innerHTML = cart.map((item, i) => `
        <div class="cart-item">
          <div class="cart-item-img"><img src="${item.image}" alt="${item.name}" /></div>
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div class="cart-item-price">\u0E3F${item.price.toLocaleString()}</div>
            <div class="cart-item-qty">
              <button onclick="window.updateQty(${i},-1)">-</button>
              <span>${item.qty}</span>
              <button onclick="window.updateQty(${i},1)">+</button>
            </div>
          </div>
        </div>
      `).join('');
    }
    if (cartTotalPrice) cartTotalPrice.textContent = `\u0E3F${totalPrice.toLocaleString()}`;
  }
  window.addToCart = function(name, price, image) {
    const existing = cart.find(i => i.name === name);
    if (existing) existing.qty++; else cart.push({ name, price, image, qty: 1 });
    updateCartUI(); openCart();
  };
  window.updateQty = function(idx, delta) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    updateCartUI();
  };
  cartToggle?.addEventListener('click', openCart);
  cartClose?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', closeCart);

  // === Escape key closes overlays ===
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      searchOverlay?.classList.remove('active');
      closeCart();
    }
  });

  // === Sticky Header Shadow ===
  const header = document.getElementById('siteHeader');
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  // === Product Tabs ===
  const tabNav = document.getElementById('tabNav');
  if (tabNav) {
    const labels = tabNav.querySelectorAll('label');
    const tabs = document.querySelectorAll('.wpt-tab-content');
    labels.forEach(label => {
      label.addEventListener('click', () => {
        labels.forEach(l => l.classList.remove('active'));
        label.classList.add('active');
        tabs.forEach(t => t.style.display = 'none');
        const target = document.getElementById(label.dataset.tab);
        if (target) target.style.display = 'block';
      });
    });
  }

  // === FAQ Accordion (pages) ===
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item.active').forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          other.querySelector('.faq-answer').style.maxHeight = '0';
        }
      });
      item.classList.toggle('active');
      answer.style.maxHeight = isActive ? '0' : answer.scrollHeight + 'px';
    });
  });

  // === Newsletter Form ===
  const nlForm = document.getElementById('newsletterForm');
  if (nlForm) {
    nlForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = nlForm.querySelector('input[type="email"]').value;
      if (email) { alert(`Thank you for subscribing with ${email}!`); nlForm.reset(); }
    });
  }

  // === Contact Form ===
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      alert("Thank you for your message! We'll get back to you soon.");
      contactForm.reset();
    });
  }

  // === Scroll Animations ===
  const animSections = document.querySelectorAll('.wpb-wrap, .wilder-ingredients, .wp-wrap, .wilder-pricing, .ws-wrap, .wtcc-wrap, .wpt-wrap, .wt-wrap');
  if (animSections.length > 0) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in', 'visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });
    animSections.forEach(el => observer.observe(el));
  }

  // === Add to Cart (shop page) ===
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const card = btn.closest('.shop-card');
      const name = card?.querySelector('h3')?.textContent || 'Product';
      const priceText = card?.querySelector('.price')?.textContent || '0';
      const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
      const image = card?.querySelector('img')?.src || '';
      window.addToCart(name, price, image);
    });
  });

  // === Country Selector ===
  const cs = document.getElementById('countrySelector');
  if (cs) {
    cs.addEventListener('change', () => {
      alert(`Region changed to ${cs.options[cs.selectedIndex].text}`);
    });
  }

  // === Subscription Perks Slider ===
  const slides = document.querySelectorAll('.wp-slide');
  if (slides.length > 1) {
    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 1500);
  }
});
