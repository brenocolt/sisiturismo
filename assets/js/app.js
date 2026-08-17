/**
 * Sisi Viagens - Iguaçu Elegance Unified App Script
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollEffects();
  initMobileMenu();
  initCartDrawer();
  initSearchModal();
  initBookingModal();
  initCategoryFilters();
  initNewsletterForm();
});

/* -------------------------------------------------------------------------- */
/* 1. Scroll Effects & Sticky Navbar                                           */
/* -------------------------------------------------------------------------- */
function initScrollEffects() {
  const nav = document.querySelector('nav');
  const heroHeader = document.querySelector('header');
  
  if (nav) {
    const handleScroll = () => {
      // Calculate scroll threshold (height of hero section minus nav height or default 80px)
      const heroHeight = heroHeader ? heroHeader.offsetHeight : window.innerHeight;
      const threshold = Math.max(60, heroHeight - 90);
      
      if (window.scrollY > threshold) {
        nav.classList.add('scrolled');
        nav.classList.remove('header-transparent');
      } else {
        nav.classList.remove('scrolled');
        nav.classList.add('header-transparent');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Trigger on initial page load
  }

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/* 2. Mobile Menu Drawer                                                      */
/* -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuButtons = document.querySelectorAll('[data-action="open-mobile-menu"], .mobile-menu-btn');
  const backdrop = document.getElementById('global-backdrop');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('close-mobile-drawer');

  // Add click handler to menu icons
  document.querySelectorAll('nav .material-symbols-outlined').forEach(icon => {
    if (icon.textContent.trim() === 'menu') {
      icon.parentElement.addEventListener('click', (e) => {
        e.preventDefault();
        openMobileMenu();
      });
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
  if (backdrop) backdrop.addEventListener('click', closeAllOverlays);

  function openMobileMenu() {
    closeAllOverlays();
    if (mobileDrawer) mobileDrawer.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
  }

  function closeMobileMenu() {
    if (mobileDrawer) mobileDrawer.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
  }
}

/* -------------------------------------------------------------------------- */
/* 3. Shopping Cart Drawer & State                                            */
/* -------------------------------------------------------------------------- */
let cartItems = JSON.parse(localStorage.getItem('sisi_cart') || '[]');

function initCartDrawer() {
  const backdrop = document.getElementById('global-backdrop');
  const cartDrawer = document.getElementById('cart-drawer');
  const closeBtn = document.getElementById('close-cart-drawer');

  // Shopping bag icon click handlers
  document.querySelectorAll('[data-icon="shopping_bag"], .material-symbols-outlined').forEach(icon => {
    if (icon.textContent.trim() === 'shopping_bag' || icon.getAttribute('data-icon') === 'shopping_bag') {
      icon.parentElement.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
      });
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeCart);

  // Delegate add-to-cart buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="add-to-cart"]');
    if (btn) {
      e.preventDefault();
      const name = btn.getAttribute('data-name');
      const price = parseFloat(btn.getAttribute('data-price') || '0');
      const img = btn.getAttribute('data-img') || '';
      addToCart(name, price, img);
    }
  });

  renderCart();

  function openCart() {
    closeAllOverlays();
    if (cartDrawer) cartDrawer.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
  }

  function closeCart() {
    if (cartDrawer) cartDrawer.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
  }
}

function addToCart(name, price, img) {
  const existing = cartItems.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({ name, price, img, quantity: 1 });
  }
  localStorage.setItem('sisi_cart', JSON.stringify(cartItems));
  renderCart();
  showToast(`"${name}" adicionado ao seu carrinho!`);

  // Open cart drawer automatically
  const cartDrawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('global-backdrop');
  if (cartDrawer && backdrop) {
    cartDrawer.classList.add('active');
    backdrop.classList.add('active');
  }
}

function removeFromCart(index) {
  cartItems.splice(index, 1);
  localStorage.setItem('sisi_cart', JSON.stringify(cartItems));
  renderCart();
}

function renderCart() {
  const cartList = document.getElementById('cart-items-list');
  const cartTotal = document.getElementById('cart-total-price');
  const cartCountBadges = document.querySelectorAll('.cart-count-badge');

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  cartCountBadges.forEach(badge => {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';
  });

  if (!cartList) return;

  if (cartItems.length === 0) {
    cartList.innerHTML = `
      <div class="text-center py-12 text-on-surface-variant">
        <span class="material-symbols-outlined text-4xl opacity-40 mb-3">shopping_bag</span>
        <p class="font-label-caps text-label-caps">Seu carrinho está vazio.</p>
        <p class="text-sm opacity-70 mt-1">Explore nossas experiências e adicione seus passeios favoritos.</p>
      </div>
    `;
    if (cartTotal) cartTotal.textContent = 'R$ 0,00';
    return;
  }

  let total = 0;
  cartList.innerHTML = cartItems.map((item, idx) => {
    total += item.price * item.quantity;
    return `
      <div class="flex items-center gap-4 py-4 border-b border-outline-variant/40">
        ${item.img ? `<img src="${item.img}" alt="${item.name}" class="w-16 h-16 object-cover bg-surface-container" />` : ''}
        <div class="flex-grow">
          <h4 class="font-headline-sm text-sm text-on-surface mb-1">${item.name}</h4>
          <p class="font-label-caps text-xs text-primary font-bold">R$ ${item.price.toFixed(2).replace('.', ',')} x ${item.quantity}</p>
        </div>
        <button onclick="removeFromCart(${idx})" class="text-on-surface-variant hover:text-error transition-colors p-1" title="Remover">
          <span class="material-symbols-outlined text-sm">close</span>
        </button>
      </div>
    `;
  }).join('');

  if (cartTotal) {
    cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
  }

  // Attach WhatsApp checkout link
  const checkoutBtn = document.getElementById('cart-checkout-btn');
  if (checkoutBtn) {
    const text = encodeURIComponent(
      `Olá, Sisi Viagens! Gostaria de reservar os seguintes passeios:\n` +
      cartItems.map(i => `- ${i.name} (${i.quantity}x): R$ ${(i.price * i.quantity).toFixed(2)}`).join('\n') +
      `\n\nTotal: R$ ${total.toFixed(2)}`
    );
    checkoutBtn.href = `https://wa.me/5545999999999?text=${text}`;
  }
}

/* -------------------------------------------------------------------------- */
/* 4. Search Modal & Live Filtering                                          */
/* -------------------------------------------------------------------------- */
const siteDatabase = [
  { name: 'Trilha das Cataratas', category: 'Cataratas & Natureza', price: 'R$ 97,00', url: 'atracoes-natureza.html' },
  { name: 'Macuco Safari (Barco de Aventura)', category: 'Cataratas & Natureza', price: 'R$ 386,00', url: 'atracoes-natureza.html' },
  { name: 'Parque das Aves', category: 'Cataratas & Natureza', price: 'R$ 80,00', url: 'atracoes-natureza.html' },
  { name: 'Voo de Helicóptero sobre as Quedas', category: 'Cataratas & Natureza', price: 'R$ 530,00', url: 'atracoes-natureza.html' },
  { name: 'Minas de Wanda', category: 'Cataratas & Natureza', price: 'Sob Consulta', url: 'atracoes-natureza.html' },
  { name: 'Ciudad del Este (Compras no Paraguai)', category: 'Compras & Fronteira', price: 'Sob Consulta', url: 'compras-fronteira.html' },
  { name: 'Duty Free Shop Puerto Iguazú', category: 'Compras & Fronteira', price: 'Sob Consulta', url: 'compras-fronteira.html' },
  { name: 'Transfer Privativo Paraguai', category: 'Serviços de Transporte', price: 'Sob Consulta', url: 'compras-fronteira.html' },
  { name: 'Noite Argentina & Gastronomia', category: 'Gastronomia & Lazer', price: 'Sob Consulta', url: 'lazer-gastronomia.html' },
  { name: 'Churrascarias de Elite em Puerto Iguazú', category: 'Gastronomia & Lazer', price: 'Sob Consulta', url: 'lazer-gastronomia.html' },
  { name: 'Roda Gigante Yup Star Foz', category: 'Gastronomia & Lazer', price: 'Sob Consulta', url: 'lazer-gastronomia.html' },
  { name: 'Degustação de Vinhos Malbec', category: 'Gastronomia & Lazer', price: 'Sob Consulta', url: 'lazer-gastronomia.html' }
];

function initSearchModal() {
  const backdrop = document.getElementById('global-backdrop');
  const searchModal = document.getElementById('search-modal');
  const closeBtn = document.getElementById('close-search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  // Trigger search modal on search icons or inputs
  document.querySelectorAll('[data-icon="search"], .material-symbols-outlined').forEach(icon => {
    if (icon.textContent.trim() === 'search' || icon.getAttribute('data-icon') === 'search') {
      icon.parentElement.addEventListener('click', (e) => {
        e.preventDefault();
        openSearch();
      });
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeSearch);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      renderSearchResults(query);
    });
  }

  function openSearch() {
    closeAllOverlays();
    if (searchModal) searchModal.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
    if (searchInput) {
      searchInput.value = '';
      setTimeout(() => searchInput.focus(), 100);
      renderSearchResults('');
    }
  }

  function closeSearch() {
    if (searchModal) searchModal.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
  }

  function renderSearchResults(query) {
    if (!searchResults) return;
    if (!query) {
      searchResults.innerHTML = siteDatabase.slice(0, 5).map(item => `
        <a href="${item.url}" class="block p-3 hover:bg-surface-container transition-colors border-b border-outline-variant/30">
          <div class="flex justify-between items-center">
            <span class="font-headline-sm text-sm text-on-surface">${item.name}</span>
            <span class="font-label-caps text-xs text-primary font-bold">${item.price}</span>
          </div>
          <span class="text-xs text-on-surface-variant font-label-caps opacity-60">${item.category}</span>
        </a>
      `).join('');
      return;
    }

    const filtered = siteDatabase.filter(item => 
      item.name.toLowerCase().includes(query) || 
      item.category.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
      searchResults.innerHTML = `<p class="p-4 text-center text-on-surface-variant text-sm font-label-caps">Nenhuma experiência encontrada para "${query}".</p>`;
      return;
    }

    searchResults.innerHTML = filtered.map(item => `
      <a href="${item.url}" class="block p-3 hover:bg-surface-container transition-colors border-b border-outline-variant/30">
        <div class="flex justify-between items-center">
          <span class="font-headline-sm text-sm text-on-surface">${item.name}</span>
          <span class="font-label-caps text-xs text-primary font-bold">${item.price}</span>
        </div>
        <span class="text-xs text-on-surface-variant font-label-caps opacity-60">${item.category}</span>
      </a>
    `).join('');
  }
}

/* -------------------------------------------------------------------------- */
/* 5. Booking Modal                                                            */
/* -------------------------------------------------------------------------- */
function initBookingModal() {
  const backdrop = document.getElementById('global-backdrop');
  const bookingModal = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('close-booking-modal');
  const bookingForm = document.getElementById('booking-form');

  // Catch all 'Agendar', 'Reservar', 'Explorar' buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="open-booking"]');
    if (btn) {
      e.preventDefault();
      const tourName = btn.getAttribute('data-tour') || 'Experiência Foz do Iguaçu';
      openBooking(tourName);
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeBooking);

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeBooking();
      showToast('Solicitação de reserva enviada com sucesso! Entraremos em contato via WhatsApp.');
      bookingForm.reset();
    });
  }

  function openBooking(tourName) {
    closeAllOverlays();
    const titleEl = document.getElementById('booking-tour-title');
    if (titleEl) titleEl.textContent = tourName;
    if (bookingModal) bookingModal.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
  }

  function closeBooking() {
    if (bookingModal) bookingModal.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
  }
}

/* -------------------------------------------------------------------------- */
/* 6. Interactive Category Filters (Nature Page)                              */
/* -------------------------------------------------------------------------- */
function initCategoryFilters() {
  const filterContainer = document.querySelector('[data-container="category-filter"]');
  if (!filterContainer) return;

  const filterButtons = filterContainer.querySelectorAll('button');
  const attractionCards = document.querySelectorAll('[data-category]');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter') || 'all';

      // Update active tab styles
      filterButtons.forEach(b => {
        b.classList.remove('text-primary', 'border-b-2', 'border-primary');
        b.classList.add('text-on-surface-variant/70');
      });
      btn.classList.add('text-primary', 'border-b-2', 'border-primary');
      btn.classList.remove('text-on-surface-variant/70');

      // Filter cards
      attractionCards.forEach(card => {
        const cardCat = card.getAttribute('data-category') || '';
        const categoriesList = cardCat.toLowerCase().split(/\s+/);
        if (category === 'all' || categoriesList.includes(category.toLowerCase())) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 7. Newsletter Form Submission                                              */
/* -------------------------------------------------------------------------- */
function initNewsletterForm() {
  document.querySelectorAll('form').forEach(form => {
    if (form.querySelector('input[type="email"]')) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Obrigado! Seu e-mail foi cadastrado na nossa curadoria de viagens.');
        form.reset();
      });
    }
  });
}

/* -------------------------------------------------------------------------- */
/* Utility Helpers                                                            */
/* -------------------------------------------------------------------------- */
function closeAllOverlays() {
  document.querySelectorAll('.drawer-panel, .modal-container').forEach(el => el.classList.remove('active'));
  const backdrop = document.getElementById('global-backdrop');
  if (backdrop) backdrop.classList.remove('active');
}

function showToast(message) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
