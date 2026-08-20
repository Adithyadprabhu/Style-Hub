/**
 * StyleHub Modern Premium Fashion Engine
 * Handles custom LERP cursor, reveal animations, glass navbar scroll shrink, cart drawer, search, and toasts.
 */

document.addEventListener("DOMContentLoaded", () => {
  initBrandIntro();
  initLuxuryBackgroundSystem();
  initNavbarScrollEffect();
  // initCustomCursor(); - Disabled custom cursor circle moving with cursor
  initRevealAnimations();
  initHeaderAndNav();
  initMiniCartDrawer();
  initSearchModal();
  initQuickViewModal();
  initToastContainer();
  initImageScatter();
  initFlipText();
  initLiquidOcean();
  initScrollTextAnimation();
  initBrandKineticScrollAnimation();
  initFooterAccordions();

  // Listen to store updates
  window.addEventListener("cart-updated", () => {
    updateBadges();
    renderMiniCart();
  });

  window.addEventListener("wishlist-updated", () => {
    updateBadges();
  });

  updateBadges();
});

// Floating/Sticky Navbar Scroll Effect
function initNavbarScrollEffect() {
  const header = document.querySelector("header.glass-nav-sticky");
  if (!header) return;

  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 50) {
          header.classList.add("py-3", "shadow-2xl", "bg-[#050505]/90");
          header.classList.remove("py-5");
        } else {
          header.classList.remove("py-3", "shadow-2xl", "bg-[#050505]/90");
          header.classList.add("py-5");
        }
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });
}

// Custom LERP Cursor (Disabled)
function initCustomCursor() {
  const existingRing = document.getElementById("cursor-ring");
  if (existingRing) {
    existingRing.remove();
  }
  return;
}

// Reveal Animations (Headline Word-by-Word & Wordmark Letter-by-Letter)
function initRevealAnimations() {
  const heroTitles = document.querySelectorAll(".reveal-word-mask");
  heroTitles.forEach(title => {
    let rawText = title.dataset.rawText || title.innerHTML;

    // If rawText already contains HTML span tags from previous runs, strip them to recover pure text + <br>
    if (rawText.includes("word-wrapper") || rawText.includes("<span")) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = rawText.replace(/<br\s*\/?>/gi, " __BR__ ");
      rawText = tempDiv.textContent.replace(/\s*__BR__\s*/g, "<br/>").trim();
    }

    title.dataset.rawText = rawText;
    title.innerHTML = '';

    const parts = rawText.split(/(\s+|<br\s*\/?>)/i);
    let wordIndex = 0;
    parts.forEach(part => {
      if (!part) return;
      if (part.trim() === '') {
        title.appendChild(document.createTextNode(' '));
      } else if (part.toLowerCase().startsWith('<br')) {
        title.appendChild(document.createElement('br'));
      } else {
        const wrapper = document.createElement('span');
        wrapper.className = 'word-wrapper';

        const inner = document.createElement('span');
        inner.className = 'word-inner';
        inner.textContent = part;
        inner.style.animationDelay = `${wordIndex * 0.1}s`;
        wordIndex++;

        wrapper.appendChild(inner);
        title.appendChild(wrapper);
      }
    });
  });

  const wordmarks = document.querySelectorAll(".reveal-letter-mask");
  wordmarks.forEach(wordmark => {
    let text = wordmark.dataset.rawText || wordmark.textContent.trim();
    if (text.includes("letter-wrapper") || text.includes("<span")) {
      text = wordmark.textContent.trim();
    }
    wordmark.dataset.rawText = text;
    wordmark.innerHTML = '';

    [...text].forEach((char, index) => {
      const wrapper = document.createElement('span');
      wrapper.className = 'letter-wrapper';

      const inner = document.createElement('span');
      inner.textContent = char === ' ' ? '\u00A0' : char;
      inner.className = 'letter-inner';
      inner.style.animationDelay = `${index * 0.08}s`;

      wrapper.appendChild(inner);
      wordmark.appendChild(wrapper);
    });
  });
}

// Header & Mobile Navigation Engine
function initHeaderAndNav() {
  const openNavBtns = document.querySelectorAll("#open-mobile-nav, .btn-open-mobile-menu");
  const closeNavBtns = document.querySelectorAll("#close-mobile-nav, .btn-close-mobile-menu");
  const mobileNav = document.getElementById("mobile-nav") || document.querySelector(".mobile-nav-luxury");
  const mobileOverlay = document.getElementById("mobile-nav-overlay") || document.querySelector(".mobile-nav-backdrop");

  const openNav = () => {
    if (!mobileNav) return;
    mobileNav.classList.remove("-translate-x-full");
    mobileNav.classList.add("is-open");
    if (mobileOverlay) {
      mobileOverlay.classList.remove("hidden");
      setTimeout(() => {
        mobileOverlay.classList.add("opacity-100", "is-open");
      }, 10);
    }
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";
  };

  const closeNav = () => {
    if (!mobileNav) return;
    mobileNav.classList.add("-translate-x-full");
    mobileNav.classList.remove("is-open");
    if (mobileOverlay) {
      mobileOverlay.classList.remove("opacity-100", "is-open");
      setTimeout(() => {
        mobileOverlay.classList.add("hidden");
      }, 300);
    }
    document.body.style.overflow = "";
    document.body.style.touchAction = "";
  };

  openNavBtns.forEach(btn => btn.addEventListener("click", openNav));
  closeNavBtns.forEach(btn => btn.addEventListener("click", closeNav));
  if (mobileOverlay) mobileOverlay.addEventListener("click", closeNav);

  // Close mobile nav on escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });

  // Close mobile nav when clicking any nav link
  if (mobileNav) {
    mobileNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeNav);
    });
  }

  // Cart open buttons
  document.querySelectorAll(".btn-open-cart").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      closeNav();
      openMiniCart();
    });
  });

  // Search open buttons
  document.querySelectorAll(".btn-open-search").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      closeNav();
      openSearchModal();
    });
  });
}

// Mobile Footer Accordion Engine
function initFooterAccordions() {
  document.querySelectorAll(".footer-accordion-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      // Only execute toggle on mobile / tablet (< 768px)
      if (window.innerWidth >= 768) return;
      const parent = btn.closest(".footer-accordion-item");
      if (!parent) return;

      const isOpen = parent.classList.contains("is-open");
      // Close other accordions in footer for clean UI
      document.querySelectorAll(".footer-accordion-item").forEach(item => {
        if (item !== parent) item.classList.remove("is-open");
      });

      if (isOpen) {
        parent.classList.remove("is-open");
      } else {
        parent.classList.add("is-open");
      }
    });
  });
}

// Update Badge Counts
function updateBadges() {
  const store = window.styleHubStore;
  if (!store) return;
  const cartCount = store.getCartCount();
  const wishlistCount = store.getWishlist().length;

  document.querySelectorAll(".cart-badge-count").forEach(badge => {
    badge.textContent = cartCount;
    badge.style.display = cartCount > 0 ? "flex" : "none";
  });

  document.querySelectorAll(".wishlist-badge-count").forEach(badge => {
    badge.textContent = wishlistCount;
    badge.style.display = wishlistCount > 0 ? "flex" : "none";
  });
}

// Mini Cart Drawer
function initMiniCartDrawer() {
  if (document.getElementById("mini-cart-drawer")) return;

  const drawerHtml = `
    <div id="mini-cart-backdrop" class="fixed inset-0 bg-black/80 z-[80] hidden backdrop-blur-md transition-opacity duration-300 opacity-0"></div>
    <aside id="mini-cart-drawer" class="fixed right-0 top-0 h-full w-full max-w-md bg-[#0D0D0F] border-l border-white/10 z-[90] shadow-2xl flex flex-col transition-transform duration-300" style="transform: translateX(100%); visibility: hidden; pointer-events: none;">
      <div class="p-6 border-b border-white/10 flex justify-between items-center bg-[#050505]">
        <div class="flex items-center space-x-2">
          <span class="material-symbols-outlined text-[#E91E63]">shopping_bag</span>
          <h2 class="font-display text-xl font-bold text-white">YOUR BAG</h2>
        </div>
        <button id="close-mini-cart" class="p-2 text-gray-400 hover:text-white transition-colors">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>
      <div id="mini-cart-items" class="flex-1 overflow-y-auto p-6 space-y-4"></div>
      <div class="p-6 border-t border-white/10 bg-[#050505] space-y-4">
        <div class="flex justify-between items-center font-outfit text-sm">
          <span class="text-gray-400 uppercase tracking-widest text-xs font-semibold">Subtotal</span>
          <span id="mini-cart-subtotal" class="font-bold text-white text-lg">$0.00</span>
        </div>
        <p class="text-xs text-gray-500">Taxes and shipping calculated at checkout.</p>
        <div class="grid grid-cols-2 gap-3 pt-2">
          <a href="cart.html" class="btn-secondary text-center text-xs py-3 w-full block">View Bag</a>
          <a href="checkout.html" class="btn-primary text-center text-xs py-3 w-full block">Checkout</a>
        </div>
      </div>
    </aside>
  `;

  document.body.insertAdjacentHTML("beforeend", drawerHtml);

  document.getElementById("mini-cart-backdrop").addEventListener("click", closeMiniCart);
  document.getElementById("close-mini-cart").addEventListener("click", closeMiniCart);
}

function openMiniCart() {
  renderMiniCart();
  const drawer = document.getElementById("mini-cart-drawer");
  const backdrop = document.getElementById("mini-cart-backdrop");
  if (drawer && backdrop) {
    // Make visible and interactive before animating
    drawer.style.visibility = "visible";
    drawer.style.pointerEvents = "auto";
    backdrop.classList.remove("hidden");
    setTimeout(() => {
      backdrop.classList.add("opacity-100");
      drawer.style.transform = "translateX(0)";
    }, 10);
    document.body.style.overflow = "hidden";
  }
}

function closeMiniCart() {
  const drawer = document.getElementById("mini-cart-drawer");
  const backdrop = document.getElementById("mini-cart-backdrop");
  if (drawer && backdrop) {
    drawer.style.transform = "translateX(100%)";
    backdrop.classList.remove("opacity-100");
    // Hide and block interactions after animation completes
    setTimeout(() => {
      backdrop.classList.add("hidden");
      drawer.style.visibility = "hidden";
      drawer.style.pointerEvents = "none";
    }, 300);
    document.body.style.overflow = "";
  }
}

function renderMiniCart() {
  const store = window.styleHubStore;
  const itemsContainer = document.getElementById("mini-cart-items");
  const subtotalEl = document.getElementById("mini-cart-subtotal");
  if (!itemsContainer || !store) return;

  const cartItems = store.getCart();

  if (cartItems.length === 0) {
    itemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
        <span class="material-symbols-outlined text-6xl text-gray-700">shopping_bag</span>
        <p class="font-display text-lg font-semibold text-white">Your bag is currently empty.</p>
        <p class="text-xs text-gray-400">Explore our latest collection to add luxury pieces.</p>
        <a href="collection.html" onclick="closeMiniCart()" class="btn-primary mt-2">Shop Collection</a>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = formatCurrency(0);
    return;
  }

  itemsContainer.innerHTML = cartItems.map((item, idx) => `
    <div class="flex gap-4 p-3 bg-white/5 border border-white/10 rounded-xl relative group">
      <img src="${item.product.image}" alt="${item.product.title}" loading="lazy" class="w-20 h-24 object-cover rounded bg-black shrink-0"/>
      <div class="flex-1 flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-start">
            <h4 class="font-display text-sm font-bold text-white pr-4">${item.product.title}</h4>
            <button onclick="window.styleHubStore.removeFromCart(${idx})" class="text-gray-400 hover:text-[#E91E63] transition-colors p-1">
              <span class="material-symbols-outlined text-base">close</span>
            </button>
          </div>
          <p class="text-xs text-gray-400 mt-0.5">${item.selectedColor} | Size: ${item.selectedSize}</p>
        </div>
        <div class="flex justify-between items-center mt-3">
          <div class="flex items-center border border-white/20 rounded-full bg-black">
            <button onclick="window.styleHubStore.updateCartQuantity(${idx}, ${item.quantity - 1})" class="px-2.5 py-0.5 text-xs text-gray-400 hover:text-white">-</button>
            <span class="px-2 text-xs font-semibold text-white">${item.quantity}</span>
            <button onclick="window.styleHubStore.updateCartQuantity(${idx}, ${item.quantity + 1})" class="px-2.5 py-0.5 text-xs text-gray-400 hover:text-white">+</button>
          </div>
          <span class="font-bold text-sm text-[#E91E63]">${formatCurrency(item.product.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  `).join("");

  if (subtotalEl) subtotalEl.textContent = formatCurrency(store.getCartSubtotal());
}

// Full-Screen Search Modal
function initSearchModal() {
  if (document.getElementById("search-modal-backdrop")) return;

  const searchHtml = `
    <div id="search-modal-backdrop" class="fixed inset-0 bg-black/90 z-[100] hidden backdrop-blur-xl transition-opacity duration-300 opacity-0 flex flex-col justify-between p-8 md:p-16">
      <div class="flex justify-between items-center">
        <span class="font-display text-2xl font-bold text-white tracking-tighter">StyleHub</span>
        <button id="close-search-modal" class="p-3 text-gray-400 hover:text-white rounded-full bg-white/10 hover:bg-white/20">
          <span class="material-symbols-outlined text-xl">close</span>
        </button>
      </div>

      <div class="max-w-4xl mx-auto w-full space-y-8">
        <h2 class="font-display text-3xl md:text-5xl font-bold text-center text-white tracking-tight">WHAT ARE YOU LOOKING FOR?</h2>
        
        <div class="relative flex items-center border-b-2 border-white/30 focus-within:border-[#E91E63] transition-colors pb-3">
          <span class="material-symbols-outlined text-[#E91E63] text-3xl mr-4">search</span>
          <input id="search-input" type="text" placeholder="Search dresses, coats, blazers, accessories..." class="w-full bg-transparent border-none text-2xl md:text-3xl text-white placeholder-gray-500 focus:ring-0 outline-none font-display"/>
        </div>

        <div class="space-y-4">
          <span class="text-xs uppercase font-bold tracking-widest text-gray-400 block">Popular Searches</span>
          <div class="flex flex-wrap gap-3">
            <button onclick="performSearch('Dresses')" class="px-5 py-2 bg-white/5 border border-white/10 hover:border-[#E91E63] hover:text-[#E91E63] rounded-full text-xs font-semibold uppercase tracking-wider text-white transition-colors">Dresses</button>
            <button onclick="performSearch('Blazers')" class="px-5 py-2 bg-white/5 border border-white/10 hover:border-[#E91E63] hover:text-[#E91E63] rounded-full text-xs font-semibold uppercase tracking-wider text-white transition-colors">Blazers</button>
            <button onclick="performSearch('Trench Coat')" class="px-5 py-2 bg-white/5 border border-white/10 hover:border-[#E91E63] hover:text-[#E91E63] rounded-full text-xs font-semibold uppercase tracking-wider text-white transition-colors">Trench Coat</button>
            <button onclick="performSearch('Handbags')" class="px-5 py-2 bg-white/5 border border-white/10 hover:border-[#E91E63] hover:text-[#E91E63] rounded-full text-xs font-semibold uppercase tracking-wider text-white transition-colors">Handbags</button>
          </div>
        </div>

        <div id="search-results-list" class="max-h-80 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 pr-2"></div>
      </div>

      <div class="text-center text-xs text-gray-600 font-outfit uppercase tracking-widest">
        Press ESC to close
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", searchHtml);

  document.getElementById("search-modal-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "search-modal-backdrop") closeSearchModal();
  });
  document.getElementById("close-search-modal").addEventListener("click", closeSearchModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSearchModal();
  });

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    let searchDebounce = null;
    searchInput.addEventListener("input", (e) => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => performSearch(e.target.value), 200);
    });
  }
}

function openSearchModal() {
  const backdrop = document.getElementById("search-modal-backdrop");
  const input = document.getElementById("search-input");
  if (backdrop) {
    backdrop.classList.remove("hidden");
    setTimeout(() => {
      backdrop.classList.add("opacity-100");
      if (input) input.focus();
    }, 10);
  }
}

function closeSearchModal() {
  const backdrop = document.getElementById("search-modal-backdrop");
  if (backdrop) {
    backdrop.classList.remove("opacity-100");
    setTimeout(() => backdrop.classList.add("hidden"), 300);
  }
}

function performSearch(query) {
  const resultsContainer = document.getElementById("search-results-list");
  const input = document.getElementById("search-input");
  if (input && input.value !== query) input.value = query;

  if (!query || query.trim().length === 0) {
    if (resultsContainer) resultsContainer.innerHTML = "";
    return;
  }

  const store = window.styleHubStore;
  const products = store.getProducts();
  const q = query.toLowerCase();

  const filtered = products.filter(p => 
    p.title.toLowerCase().includes(q) || 
    p.brand.toLowerCase().includes(q) || 
    p.subCategory.toLowerCase().includes(q)
  );

  if (!resultsContainer) return;

  if (filtered.length === 0) {
    resultsContainer.innerHTML = `<p class="col-span-full text-sm text-gray-400 py-4 text-center">No products matching "${query}".</p>`;
    return;
  }

  resultsContainer.innerHTML = filtered.map(p => `
    <a href="product.html?id=${p.id}" class="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#E91E63] transition-colors">
      <img src="${p.image}" alt="${p.title}" class="w-14 h-16 object-cover rounded bg-black"/>
      <div class="flex-1">
        <span class="text-[10px] text-gray-400 uppercase tracking-widest block">${p.brand}</span>
        <h5 class="font-display text-sm font-bold text-white">${p.title}</h5>
      </div>
      <span class="font-bold text-sm text-[#E91E63]">${formatCurrency(p.price)}</span>
    </a>
  `).join("");
}

// Quick View Modal
function initQuickViewModal() {
  if (document.getElementById("quick-view-backdrop")) return;

  const modalHtml = `
    <div id="quick-view-backdrop" class="fixed inset-0 bg-black/85 z-[100] hidden backdrop-blur-md transition-opacity duration-300 opacity-0 flex items-center justify-center p-4">
      <div id="quick-view-card" class="bg-[#0D0D0F] border border-white/10 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden relative transform scale-95 transition-transform duration-300">
        <button id="close-quick-view" class="absolute top-4 right-4 z-10 p-2 bg-black/60 rounded-full text-white hover:bg-[#E91E63]">
          <span class="material-symbols-outlined">close</span>
        </button>
        <div id="quick-view-content" class="grid grid-cols-1 md:grid-cols-2"></div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHtml);

  document.getElementById("quick-view-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "quick-view-backdrop") closeQuickView();
  });
  document.getElementById("close-quick-view").addEventListener("click", closeQuickView);
}

function openQuickView(productId) {
  const store = window.styleHubStore;
  const product = store.getProductById(productId);
  const content = document.getElementById("quick-view-content");
  const backdrop = document.getElementById("quick-view-backdrop");
  const card = document.getElementById("quick-view-card");

  if (!product || !content) return;

  content.innerHTML = `
    <div class="h-80 md:h-full bg-black overflow-hidden relative">
      <img id="qv-modal-main-img" src="${product.image}" alt="${product.title}" class="w-full h-full object-cover opacity-90"/>
    </div>
    <div class="p-6 md:p-8 flex flex-col justify-between bg-[#0D0D0F]">
      <div>
        <span class="text-xs text-[#D4AF37] uppercase font-bold tracking-widest block mb-1">${product.brand}</span>
        <h3 class="font-display text-2xl font-bold text-white mb-2">${product.title}</h3>
        <div class="flex items-center space-x-2 text-sm text-gray-400 mb-3">
          <span class="text-[#D4AF37]">★ ${product.rating}</span>
          <span>(${product.reviewsCount} reviews)</span>
        </div>
        <div class="flex items-baseline space-x-3 mb-4">
          <span class="font-bold text-xl text-white">${formatCurrency(product.price)}</span>
          ${product.originalPrice ? `<span class="line-through text-sm text-gray-500">${formatCurrency(product.originalPrice)}</span>` : ""}
        </div>
        <p class="text-sm text-gray-400 mb-6 line-clamp-3">${product.description}</p>
      </div>
      <div class="space-y-3">
        <button onclick="window.styleHubStore.addToCart('${product.id}', 1); showToast('Added to bag!'); closeQuickView();" class="btn-primary w-full">Add to Bag</button>
        <a href="product.html?id=${product.id}" class="btn-secondary w-full text-center block">View Piece Details</a>
      </div>
    </div>
  `;

  backdrop.classList.remove("hidden");
  setTimeout(() => {
    backdrop.classList.add("opacity-100");
    card.classList.remove("scale-95");
    card.classList.add("scale-100");
  }, 10);
}

function closeQuickView() {
  const backdrop = document.getElementById("quick-view-backdrop");
  const card = document.getElementById("quick-view-card");
  if (backdrop && card) {
    card.classList.add("scale-95");
    backdrop.classList.remove("opacity-100");
    setTimeout(() => backdrop.classList.add("hidden"), 300);
  }
}

// Toast Container & Trigger
function initToastContainer() {
  if (!document.getElementById("toast-container")) {
    const toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    document.body.appendChild(toastContainer);
  }
}

function showToast(message, icon = "check_circle") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span class="material-symbols-outlined text-[#E91E63] text-xl">${icon}</span>
    <span class="font-body text-sm font-semibold text-white">${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 10);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Global Exports
window.openMiniCart = openMiniCart;
window.closeMiniCart = closeMiniCart;
window.openSearchModal = openSearchModal;
window.closeSearchModal = closeSearchModal;
window.performSearch = performSearch;
window.openQuickView = openQuickView;
window.closeQuickView = closeQuickView;
window.showToast = showToast;
window.initRevealAnimations = initRevealAnimations;
window.initBrandIntro = initBrandIntro;

// Premium Brand Opening Animation & Showroom Intro
function initBrandIntro() {
  const introEl = document.getElementById("brand-intro-overlay");
  if (!introEl) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const introSeen = sessionStorage.getItem("stylehub_intro_seen");

  // If already seen in this session or reduced motion preferred, dismiss immediately
  if (introSeen === "true" || prefersReducedMotion) {
    introEl.classList.add("intro-hidden");
    introEl.remove();
    document.body.classList.add("homepage-revealed");
    return;
  }

  // Active intro state on body
  document.body.classList.add('intro-active');

  let introTimeout = null;
  let isFinished = false;

  // Trigger logo glow-pulse class after logo reveals (~1.1s)
  setTimeout(() => {
    const logoEl = document.querySelector('.intro-brand-logo');
    if (logoEl) logoEl.classList.add('logo-glow-pulse');
  }, 1100);

  function finishIntro(fast = false) {
    if (isFinished) return;
    isFinished = true;
    if (introTimeout) clearTimeout(introTimeout);

    try {
      sessionStorage.setItem("stylehub_intro_seen", "true");
    } catch(e) {}

    document.body.classList.remove('intro-active');
    document.body.classList.add("homepage-revealed");

    if (fast) {
      introEl.classList.add("intro-exit-fast");
    } else {
      introEl.classList.add("intro-exit");
    }

    // Trigger homepage headline word-by-word reveal once intro starts exiting
    if (window.initRevealAnimations) {
      window.initRevealAnimations();
    }

    setTimeout(() => {
      introEl.classList.add("intro-hidden");
      introEl.remove();
    }, fast ? 200 : 500);
  }

  // Cinematic opening duration (~4.5s) before smooth dissolve into homepage
  introTimeout = setTimeout(() => {
    finishIntro(false);
  }, 4500);
}

// ImageScatter Interactive Visual Component Engine
function initImageScatter() {
  const container = document.getElementById("scatter-canvas-inner");
  const headingsContainer = document.getElementById("scatter-headings-list");
  if (!container || !headingsContainer) return;

  const data = [
    {
      heading: "Haute Couture 2026",
      tagline: "Custom-fitted silk evening gowns & sculptural draping",
      images: [
        "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBd3-hBe8Oi03uzxdCPjfcc2e251z-2JKP83X-TIHZz2VgmvaUfQcVh0KeE06T6FotjDp-jwceuRBulE_vUnyYkaPGKnid6ynZqugG4QAhX3srkqNNgdMjL0Td6AzIiLn-JqRuxxGiJzET4C6Kina3JIRVuo7EKX9LlEAF0KgfdFkm466TshlmpieUUvxxfVYYUTgGG-lMQ2rPjzr2jc1lhhSJNxUui0JQv-heGldobwJr4kw7-l50J",
        "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&auto=format&fit=crop&q=80"
      ]
    },
    {
      heading: "Runway & Tailoring",
      tagline: "Sharp Italian wool suiting & architectural silhouettes",
      images: [
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80"
      ]
    },
    {
      heading: "Silk & Satin Minimalist",
      tagline: "Fluid slip dresses & effortless summer loungewear",
      images: [
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=800&auto=format&fit=crop&q=80"
      ]
    },
    {
      heading: "Junior Petite Luxury",
      tagline: "Luxe velvet party dresses & miniature gala tuxedos",
      images: [
        "images/kids-dress-1.png",
        "images/yellow-ballgown-kids.png",
        "images/kids-tuxedo-2.png",
        "images/kids-overcoat.png"
      ]
    }
  ];

  // Scattering coordinate presets relative to container
  const scatterPositions = [
    { top: "10%", left: "8%", rotate: -13, scale: 0.96, zIndex: 2 },
    { top: "6%", right: "10%", rotate: 15, scale: 1.03, zIndex: 4 },
    { bottom: "8%", left: "20%", rotate: -7, scale: 0.98, zIndex: 1 },
    { bottom: "12%", right: "16%", rotate: 9, scale: 1.04, zIndex: 3 }
  ];

  let activeIndex = 0;

  function renderScatter(index) {
    activeIndex = index;
    
    // Update active heading UI state
    const headingEls = headingsContainer.querySelectorAll(".scatter-heading-item");
    headingEls.forEach((el, i) => {
      if (i === index) el.classList.add("active");
      else el.classList.remove("active");
    });

    const item = data[index];
    container.innerHTML = "";

    item.images.forEach((imgUrl, i) => {
      const pos = scatterPositions[i % scatterPositions.length];
      const card = document.createElement("div");
      card.className = "scatter-card group";
      
      let styleStr = `z-index: ${pos.zIndex};`;
      if (pos.top) styleStr += `top: ${pos.top};`;
      if (pos.bottom) styleStr += `bottom: ${pos.bottom};`;
      if (pos.left) styleStr += `left: ${pos.left};`;
      if (pos.right) styleStr += `right: ${pos.right};`;
      
      card.style.cssText = styleStr + `transform: scale(0.6) rotate(0deg); opacity: 0;`;
      
      const isLocalPath = !imgUrl.startsWith("http");
      const relativeImgUrl = isLocalPath && imgUrl.startsWith("frontend/") ? imgUrl.replace(/^frontend\//, "") : imgUrl;
      const remoteFallback = [
        "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&auto=format&fit=crop&q=80"
      ][i % 4];

      card.innerHTML = `
        <img src="${relativeImgUrl}" alt="${item.heading} Look ${i + 1}" onerror="if(this.src!=='${remoteFallback}'){this.src='${remoteFallback}';}" loading="lazy"/>
        <div class="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
          <span class="text-[10px] font-outfit uppercase tracking-widest text-pink font-bold">LOOK 0${i + 1}</span>
          <span class="text-xs text-white font-medium">${item.heading}</span>
        </div>
      `;

      container.appendChild(card);

      // Staggered burst effect animation
      setTimeout(() => {
        card.style.transform = `scale(${pos.scale}) rotate(${pos.rotate}deg)`;
        card.style.opacity = "1";
      }, 60 * i + 40);
    });
  }

  // Generate interactive section headings
  headingsContainer.innerHTML = "";
  data.forEach((item, index) => {
    const headEl = document.createElement("div");
    headEl.className = `scatter-heading-item ${index === 0 ? "active" : ""}`;
    headEl.innerHTML = `
      <div class="active-indicator"></div>
      <div class="flex justify-between items-center">
        <div>
          <span class="text-[10px] font-outfit uppercase tracking-[0.25em] text-pink font-bold block mb-1">SECTION 0${index + 1}</span>
          <h3 class="font-display text-xl md:text-2xl font-bold text-white transition-colors">${item.heading}</h3>
          <p class="text-xs text-gray-400 mt-1 font-body">${item.tagline}</p>
        </div>
        <span class="material-symbols-outlined text-gray-500 hover:text-white transition-colors">arrow_forward</span>
      </div>
    `;

    headEl.addEventListener("mouseenter", () => renderScatter(index));
    headEl.addEventListener("click", () => renderScatter(index));
    headingsContainer.appendChild(headEl);
  });

  // Initial scatter layout render
  renderScatter(0);

  // Smooth mouse tilt parallax inside canvas
  const canvasArea = container.parentElement;
  if (canvasArea) {
    canvasArea.addEventListener("mousemove", (e) => {
      const rect = canvasArea.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const cards = container.querySelectorAll(".scatter-card");
      cards.forEach((card, i) => {
        if (!card.matches(":hover")) {
          const factor = (i + 1) * 7;
          const baseRotate = scatterPositions[i % scatterPositions.length].rotate;
          const baseScale = scatterPositions[i % scatterPositions.length].scale;
          card.style.transform = `translate(${x * factor}px, ${y * factor}px) scale(${baseScale}) rotate(${baseRotate + x * 4}deg)`;
        }
      });
    });

    canvasArea.addEventListener("mouseleave", () => {
      const cards = container.querySelectorAll(".scatter-card");
      cards.forEach((card, i) => {
        const pos = scatterPositions[i % scatterPositions.length];
        card.style.transform = `scale(${pos.scale}) rotate(${pos.rotate}deg)`;
      });
    });
  }
}

// FlipText Component Effect Engine
function initFlipText() {
  const elements = document.querySelectorAll(".flip-text");
  elements.forEach((el) => {
    const text = el.dataset.flipText || el.textContent.trim();
    el.innerHTML = "";
    
    [...text].forEach((char, index) => {
      const span = document.createElement("span");
      span.className = "flip-text-char";
      span.textContent = char === " " ? "\u00A0" : char;
      span.style.transitionDelay = `${index * 0.045}s`;
      el.appendChild(span);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("flipped");
        }
      });
    }, { threshold: 0.2 });

    observer.observe(el);
  });
}

// LiquidOcean Animated Fluid Waves Background Engine
function initLiquidOcean() {
  const canvases = document.querySelectorAll(".liquid-ocean-canvas");
  if (!canvases.length) return;

  canvases.forEach((canvas) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement.offsetWidth || 800);
    let height = (canvas.height = canvas.parentElement.offsetHeight || 500);

    const handleResize = () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
    };
    window.addEventListener("resize", handleResize);

    const waveLayers = [
      { amplitude: 22, frequency: 0.008, speed: 0.025, color: "rgba(14, 165, 233, 0.35)", offset: 0 },
      { amplitude: 30, frequency: 0.006, speed: 0.018, color: "rgba(3, 105, 161, 0.4)", offset: 80 },
      { amplitude: 18, frequency: 0.012, speed: 0.035, color: "rgba(56, 189, 248, 0.25)", offset: 40 },
      { amplitude: 38, frequency: 0.004, speed: 0.012, color: "rgba(2, 132, 199, 0.3)", offset: 120 }
    ];

    let time = 0;
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener("mousemove", (e) => {
        const rect = parent.getBoundingClientRect();
        targetMouseX = e.clientX - rect.left;
        targetMouseY = e.clientY - rect.top;
      });
    }

    function draw() {
      time += 0.025;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Deep luxury ocean gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, "#020B18");
      bgGrad.addColorStop(0.5, "#081B38");
      bgGrad.addColorStop(1, "#030E20");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Caustics & mouse glow
      const radialGlow = ctx.createRadialGradient(mouseX, mouseY, 10, mouseX, mouseY, 280);
      radialGlow.addColorStop(0, "rgba(56, 189, 248, 0.28)");
      radialGlow.addColorStop(0.5, "rgba(14, 165, 233, 0.09)");
      radialGlow.addColorStop(1, "transparent");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Wave layers rendering
      waveLayers.forEach((wave, i) => {
        ctx.beginPath();
        ctx.moveTo(0, height);

        const baseHeight = height * 0.45 + wave.offset;

        for (let x = 0; x <= width; x += 5) {
          const mouseDist = Math.abs(x - mouseX);
          const mouseInfluence = Math.max(0, 1 - mouseDist / 250) * 14;
          const y = baseHeight + Math.sin(x * wave.frequency + time * wave.speed + i) * wave.amplitude + Math.cos((x + time * 10) * 0.01) * 8 + mouseInfluence;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = wave.color;
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    draw();
  });
}

// Fly-to-Cart Floating Thumbnail & Modern Selection Animation Engine
function triggerFlyToCart(imgSrc, event) {
  const bagBtn = document.querySelector(".btn-open-cart");
  
  if (imgSrc) {
    const flyImg = document.createElement("img");
    flyImg.src = imgSrc;
    flyImg.className = "fly-to-cart-thumbnail";
    
    let startX = window.innerWidth / 2;
    let startY = window.innerHeight / 2;

    if (event && event.clientX && event.clientY) {
      startX = event.clientX;
      startY = event.clientY;
    }

    const startWidth = 90;
    const startHeight = 120;

    flyImg.style.left = `${startX - startWidth / 2}px`;
    flyImg.style.top = `${startY - startHeight / 2}px`;
    flyImg.style.width = `${startWidth}px`;
    flyImg.style.height = `${startHeight}px`;

    document.body.appendChild(flyImg);

    let targetX = window.innerWidth - 60;
    let targetY = 30;

    if (bagBtn) {
      const rect = bagBtn.getBoundingClientRect();
      targetX = rect.left + rect.width / 2;
      targetY = rect.top + rect.height / 2;
    }

    const deltaX = targetX - startX;
    const deltaY = targetY - startY;

    setTimeout(() => {
      flyImg.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.15) rotate(20deg)`;
      flyImg.style.opacity = "0.2";
    }, 10);

    setTimeout(() => {
      flyImg.remove();
      if (bagBtn) {
        bagBtn.classList.add("bag-pulse-anim");
        setTimeout(() => bagBtn.classList.remove("bag-pulse-anim"), 550);
      }
    }, 750);
  }
}

function triggerHeartBurst(event) {
  if (!event || !event.clientX) return;
  const particle = document.createElement("span");
  particle.className = "material-symbols-outlined heart-burst-particle icon-fill";
  particle.textContent = "favorite";
  particle.style.left = `${event.clientX}px`;
  particle.style.top = `${event.clientY}px`;
  document.body.appendChild(particle);

  setTimeout(() => particle.remove(), 750);
}

function triggerCardSelectAnim(cardEl) {
  if (!cardEl) return;
  cardEl.classList.add("card-select-anim");
  setTimeout(() => cardEl.classList.remove("card-select-anim"), 450);
}

window.triggerFlyToCart = triggerFlyToCart;
window.triggerHeartBurst = triggerHeartBurst;
window.triggerCardSelectAnim = triggerCardSelectAnim;

// Universal Scroll Text Animation Engine for Every Font & Text Element Across ALL Pages
function initScrollTextAnimation() {
  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -20px 0px",
    threshold: 0.05
  };

  const textObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      } else {
        // Repeat animation every time element leaves viewport when scrolling up or down
        entry.target.classList.remove("in-view");
      }
    });
  }, observerOptions);

  function applyScrollAnimationsToElements() {
    const textSelectors = [
      "main h1, main h2, main h3, main h4, main h5, main h6",
      "main p",
      "section h1, section h2, section h3, section h4, section h5, section h6",
      "section p",
      "footer h1, footer h2, footer h3, footer h4, footer p",
      ".glass-card h2, .glass-card h3, .glass-card h4, .glass-card p",
      ".product-grid h3, .product-grid p",
      ".hero-btn, .pink-accent-line"
    ].join(", ");

    const elements = document.querySelectorAll(textSelectors);
    const windowH = window.innerHeight;
    let delayCounter = 0;

    elements.forEach((el) => {
      // Skip icons, svg, script tags, form controls, or elements handled by reveal-word-mask / reveal-letter-mask
      if (
        el.classList.contains("material-symbols-outlined") ||
        el.classList.contains("fa") ||
        el.classList.contains("fa-solid") ||
        el.classList.contains("word-wrapper") ||
        el.classList.contains("word-inner") ||
        el.classList.contains("letter-wrapper") ||
        el.classList.contains("letter-inner") ||
        el.classList.contains("reveal-word-mask") ||
        el.classList.contains("reveal-letter-mask") ||
        el.closest(".reveal-word-mask") ||
        el.closest(".reveal-letter-mask") ||
        el.tagName === "INPUT" ||
        el.tagName === "SELECT" ||
        el.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (!el.classList.contains("scroll-text-reveal")) {
        el.classList.add("scroll-text-reveal");
        const delayClass = `scroll-delay-${(delayCounter % 5) + 1}`;
        el.classList.add(delayClass);
        delayCounter++;

        // Immediately check if element is already within the viewport on initial render to prevent flash/glitch
        const rect = el.getBoundingClientRect();
        if (rect.top < windowH && rect.bottom > 0) {
          el.classList.add("in-view");
        }

        textObserver.observe(el);
      }
    });
  }

  // Initial apply
  applyScrollAnimationsToElements();

  // Re-apply when dynamic content changes — debounced to avoid thrashing
  let mutationDebounce = null;
  const mutationObserver = new MutationObserver(() => {
    if (mutationDebounce) clearTimeout(mutationDebounce);
    mutationDebounce = setTimeout(applyScrollAnimationsToElements, 100);
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Parallax Scroll Effect for Hero and Large Editorial Headlines
  window.addEventListener("scroll", () => {
    document.querySelectorAll("h1.reveal-word-mask, h2.reveal-letter-mask").forEach((heading) => {
      const rect = heading.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (window.innerHeight / 2 - rect.top) * 0.05;
        heading.style.transform = `translateY(${offset}px)`;
      }
    });
  }, { passive: true });
}

// Oversized Brand Statement Kinetic Scroll & Parallax Engine
function initBrandKineticScrollAnimation() {
  const section = document.getElementById("brand-scroll-experience");
  const title = document.getElementById("brand-kinetic-title");
  const glow = document.getElementById("brand-glow-effect");
  if (!section || !title) return;

  let ticking = false;

  function updateScrollKinetic() {
    const rect = section.getBoundingClientRect();
    const windowH = window.innerHeight;

    // Trigger calculations when within viewport or approaching
    if (rect.bottom > -100 && rect.top < windowH + 100) {
      // Progress from 0 (entering from bottom) to 1 (leaving top)
      const totalDist = windowH + rect.height;
      const currentPos = windowH - rect.top;
      const progress = Math.max(0, Math.min(1, currentPos / totalDist));

      // Kinetic letter-spacing expansion: smoothly spreads out letters as you scroll
      const letterSpacingEm = -0.02 + progress * 0.12;

      // Scale zoom effect: expands subtly from 0.95 to 1.08
      const scale = 0.95 + progress * 0.13;

      // Parallax vertical translation: floats against the scroll direction
      const translateY = (progress - 0.5) * -70;

      // Subtle lateral drift: shifts horizontally
      const translateX = (progress - 0.5) * 35;

      title.style.transform = `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
      title.style.letterSpacing = `${letterSpacingEm.toFixed(4)}em`;

      // Ambient dynamic glow back-illumination
      if (glow) {
        // Peak glow intensity at the center of viewport
        const centerFactor = Math.sin(progress * Math.PI);
        const glowOpacity = centerFactor * 0.9 + 0.1;
        const glowScale = 0.85 + centerFactor * 0.45;
        glow.style.opacity = glowOpacity.toFixed(2);
        glow.style.transform = `translate(-50%, -50%) scale(${glowScale.toFixed(2)})`;
      }
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollKinetic);
      ticking = true;
    }
  }, { passive: true });

  // Interactive mouse illumination effect on hover
  title.addEventListener("mousemove", (e) => {
    const rect = title.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    title.style.textShadow = `${-x * 0.08}px ${-y * 0.08}px 35px rgba(233, 30, 99, 0.5), 0 10px 40px rgba(0, 0, 0, 0.9)`;
  });

  title.addEventListener("mouseleave", () => {
    title.style.textShadow = "0 10px 40px rgba(0, 0, 0, 0.8)";
  });

  // Initial calculation
  updateScrollKinetic();
}

window.initScrollTextAnimation = initScrollTextAnimation;
window.initBrandKineticScrollAnimation = initBrandKineticScrollAnimation;

// Premium Animated Luxury Fashion Background System
function initLuxuryBackgroundSystem() {
  if (document.getElementById("luxury-bg-root")) return;

  const bgMarkup = `
    <div id="luxury-bg-root" class="luxury-bg-system" aria-hidden="true">
      <!-- Film Grain Overlay -->
      <div class="editorial-film-grain"></div>

      <!-- Floating Ambient Mesh Gradient Orbs -->
      <div class="luxury-orb orb-champagne"></div>
      <div class="luxury-orb orb-rose"></div>
      <div class="luxury-orb orb-alabaster"></div>
      <div class="luxury-orb orb-obsidian"></div>

      <!-- Hairline Editorial Grid Lines -->
      <div class="editorial-grid-lines">
        <div class="editorial-line-v left">
          <span class="editorial-tag-mark" style="top: 25vh;">STYLEHUB / ATELIER</span>
        </div>
        <div class="editorial-line-v right">
          <span class="editorial-tag-mark" style="top: 60vh;">PARIS • MILAN • 2026</span>
        </div>
      </div>

      <!-- Editorial Floating Watermark Typography Behind Content -->
      <div class="editorial-watermark-layer">
        <div class="editorial-watermark watermark-style" id="bg-wm-style">STYLE</div>
        <div class="editorial-watermark watermark-collection" id="bg-wm-collection">NEW COLLECTION</div>
        <div class="editorial-watermark watermark-year" id="bg-wm-year">2026</div>
      </div>

      <!-- Ambient Interactive Spotlight -->
      <div id="luxury-cursor-spotlight"></div>
    </div>
  `;

  document.body.insertAdjacentHTML("afterbegin", bgMarkup);

  // Smooth LERP Cursor Follower for Ambient Glow (No Sudden Movements)
  const spotlight = document.getElementById("luxury-cursor-spotlight");
  if (spotlight && window.matchMedia("(pointer: fine)").matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let isMoving = false;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isMoving) {
        spotlight.style.opacity = "1";
        isMoving = true;
      }
    }, { passive: true });

    window.addEventListener("mouseleave", () => {
      spotlight.style.opacity = "0";
      isMoving = false;
    }, { passive: true });

    function animateSpotlight() {
      currentX += (mouseX - currentX) * 0.045;
      currentY += (mouseY - currentY) * 0.045;
      spotlight.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      requestAnimationFrame(animateSpotlight);
    }
    requestAnimationFrame(animateSpotlight);
  }

  // Smooth High-Performance Parallax Engine for Background Typography & Orbs
  const wmStyle = document.getElementById("bg-wm-style");
  const wmCollection = document.getElementById("bg-wm-collection");
  const wmYear = document.getElementById("bg-wm-year");

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        if (wmStyle) wmStyle.style.transform = `translate3d(0, ${scrollY * -0.08}px, 0)`;
        if (wmCollection) wmCollection.style.transform = `translate3d(${scrollY * 0.035}px, ${scrollY * -0.06}px, 0)`;
        if (wmYear) wmYear.style.transform = `translate3d(0, ${scrollY * -0.11}px, 0)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

window.initLuxuryBackgroundSystem = initLuxuryBackgroundSystem;


