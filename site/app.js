(() => {
  const { products, sets, lookbook, charms } = window.CAZZY_DATA;
  const PHONE_BRANDS = {
    'iPhone': [
      'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16 Plus', 'iPhone 16',
      'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15',
      'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14',
      'iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13'
    ],
    'Samsung': [
      'Galaxy S25 Ultra', 'Galaxy S25+', 'Galaxy S25',
      'Galaxy S24 Ultra', 'Galaxy S24+', 'Galaxy S24',
      'Galaxy S23 Ultra', 'Galaxy S23',
      'Galaxy Z Flip 6', 'Galaxy Z Fold 6',
      'Galaxy A55', 'Galaxy A35'
    ],
    'Xiaomi': [
      'Xiaomi 15 Ultra', 'Xiaomi 15 Pro', 'Xiaomi 15',
      'Xiaomi 14 Ultra', 'Xiaomi 14T Pro', 'Xiaomi 14',
      'Xiaomi 13T Pro', 'Redmi Note 14 Pro+', 'Redmi Note 13 Pro'
    ],
    'Google Pixel': [
      'Pixel 9 Pro XL', 'Pixel 9 Pro', 'Pixel 9', 'Pixel 8 Pro', 'Pixel 8'
    ],
    'Huawei / Oppo': [
      'Huawei Pura 70 Pro', 'Huawei Mate 60 Pro', 'Oppo Find X8 Pro', 'Oppo Reno 12 Pro'
    ]
  };
  const ALL_MODELS = Object.values(PHONE_BRANDS).flat();

  const state = {
    category: 'all',
    material: 'all',
    sort: 'featured',
    search: '',
    bag: loadBag(),
    selectedBrand: 'iPhone',
    selectedModel: PHONE_BRANDS['iPhone'][0],
    selectedCharmId: 'none',
    selectedCharmLetter: ''
  };

  function loadBag() {
    try {
      const raw = localStorage.getItem('cazzy_bag_v2');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem('cazzy_bag_v2', JSON.stringify(state.bag));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getCharm(charmId) {
    return charms.find(c => c.id === charmId) || charms[0];
  }

  function getDiscountedPrice(item) {
    if (item.discountPercent && item.discountPercent > 0) {
      return +(item.originalPrice * (1 - item.discountPercent / 100)).toFixed(2);
    }
    return item.originalPrice;
  }

  function fmt(num) {
    const val = Number(num);
    return Number.isInteger(val) ? `$${val}` : `$${val.toFixed(2)}`;
  }

  function categoryLabel(cat) {
    switch (cat) {
      case 'phone-case': return 'Phone Case';
      case 'airpods': return 'AirPods Case';
      case 'cardholder': return 'Cardholder';
      case 'lifestyle': return 'Charm Set';
      default: return 'Atelier';
    }
  }

  // DOM References
  const productGrid = document.getElementById('productGrid');
  const emptyState = document.getElementById('emptyState');
  const setsGrid = document.getElementById('setsGrid');
  const lookbookGrid = document.getElementById('lookbookGrid');

  const countAll = document.getElementById('countAll');
  const countPhone = document.getElementById('countPhone');
  const countAirpods = document.getElementById('countAirpods');
  const countWallet = document.getElementById('countWallet');
  const countLifestyle = document.getElementById('countLifestyle');

  const bagCountEl = document.getElementById('bagCount');
  const bagBackdrop = document.getElementById('bagBackdrop');
  const bagItemsEl = document.getElementById('bagItems');
  const bagCharmCardsEl = document.getElementById('bagCharmCards');
  const bagFooterEl = document.getElementById('bagFooter');
  const catalogBrandSelect = document.getElementById('catalogBrandSelect');
  const catalogModelSelect = document.getElementById('catalogModelSelect');
  const savingsRow = document.getElementById('savingsRow');
  const bagSavingsEl = document.getElementById('bagSavings');
  const bagSubtotalEl = document.getElementById('bagSubtotal');
  const checkoutFeedback = document.getElementById('checkoutFeedback');

  const productModalBackdrop = document.getElementById('productModalBackdrop');
  const modalBody = document.getElementById('modalBody');
  const lookbookModalBackdrop = document.getElementById('lookbookModalBackdrop');
  const lookbookModalBody = document.getElementById('lookbookModalBody');

  function renderCatalogDeviceBar() {
    if (!catalogBrandSelect || !catalogModelSelect) return;
    catalogBrandSelect.innerHTML = Object.keys(PHONE_BRANDS)
      .map(b => `<option value="${b}" ${b === state.selectedBrand ? 'selected' : ''}>${b}</option>`)
      .join('');
    catalogModelSelect.innerHTML = PHONE_BRANDS[state.selectedBrand]
      .map(m => `<option value="${m}" ${m === state.selectedModel ? 'selected' : ''}>${m}</option>`)
      .join('');
  }

  function renderBagCharmDrawer() {
    if (!bagCharmCardsEl) return;
    const paidCharms = charms.filter(c => c.price > 0);
    bagCharmCardsEl.innerHTML = paidCharms.map(c => `
      <button type="button" class="bag-charm-pill" data-add-standalone-charm="${c.id}">
        <span>+ ${c.name}</span>
        <strong>${fmt(c.price)}</strong>
      </button>
    `).join('');
  }

  function updateCounts() {
    countAll.textContent = products.length;
    countPhone.textContent = products.filter(p => p.category === 'phone-case').length;
    countAirpods.textContent = products.filter(p => p.category === 'airpods').length;
    countWallet.textContent = products.filter(p => p.category === 'cardholder').length;
    countLifestyle.textContent = products.filter(p => p.category === 'lifestyle').length;
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = products.filter(p => {
      const matchCat = state.category === 'all' || p.category === state.category;
      const matchMat = state.material === 'all' || p.material === state.material;
      const matchSearch = !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.materialLabel.toLowerCase().includes(q) ||
        categoryLabel(p.category).toLowerCase().includes(q);
      return matchCat && matchMat && matchSearch;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => getDiscountedPrice(a) - getDiscountedPrice(b));
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => getDiscountedPrice(b) - getDiscountedPrice(a));
    } else if (state.sort === 'name-asc') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }

  function renderProducts() {
    const list = getFilteredProducts();
    if (!list.length) {
      productGrid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    productGrid.innerHTML = list.map(p => {
      const now = getDiscountedPrice(p);
      const isPhone = p.discountPercent > 0;
      return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-thumb" data-open-product="${p.id}">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
            ${isPhone ? `<span class="discount-badge">${p.discountPercent}% OFF</span>` : ''}
            <span class="category-chip">${categoryLabel(p.category)}</span>
          </div>
          <div class="product-info">
            <span class="product-material">${p.materialLabel}</span>
            <h3 class="product-title" data-open-product="${p.id}">${p.title}</h3>
            <p class="product-subtitle">${p.subtitle}</p>
            <div class="product-bottom">
              <div class="price-wrap">
                ${isPhone ? `<span class="price-old">${fmt(p.originalPrice)}</span>` : ''}
                <span class="price-now ${isPhone ? 'discounted' : ''}">${fmt(now)}</span>
              </div>
              <button class="quick-add-btn" type="button" data-quick-add="${p.id}">Quick Add</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderSets() {
    setsGrid.innerHTML = sets.map(s => `
      <article class="set-card">
        <div class="set-img-wrap">
          <img src="${s.image}" alt="${s.title}" loading="lazy" />
          <span class="promo-ribbon">INCLUDES 20% OFF CASE</span>
          <span class="set-pieces-badge">${s.piecesBadge}</span>
        </div>
        <div class="set-body">
          <h3>${s.title}</h3>
          <ul class="set-includes">
            ${s.includes.map(item => `<li>${item}</li>`).join('')}
          </ul>
          <div class="set-footer">
            <div class="price-wrap">
              <span class="price-old">${fmt(s.originalTotal)}</span>
              <span class="price-now discounted">${fmt(s.setPrice)}</span>
            </div>
            <button class="quick-add-btn" type="button" data-add-set="${s.id}">Add Set</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderLookbook() {
    lookbookGrid.innerHTML = lookbook.map(l => `
      <article class="look-card" data-open-look="${l.id}">
        <img src="${l.image}" alt="${l.title}" loading="lazy" />
        <div class="look-overlay">
          <span>${l.kicker}</span>
          <strong>${l.title}</strong>
        </div>
      </article>
    `).join('');
  }

  // Bag Management with Charm Customization
  function addToBag(itemPayload) {
    const charmId = itemPayload.charmId || 'none';
    const charmLetter = (itemPayload.charmLetter || '').toUpperCase().trim();
    const existing = state.bag.find(
      i => i.id === itemPayload.id &&
           i.variant === itemPayload.variant &&
           i.charmId === charmId &&
           (i.charmLetter || '') === charmLetter
    );
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({ ...itemPayload, charmId, charmLetter, qty: 1 });
    }
    saveBag();
    renderBag();
    openBag();
  }

  function addProductToBag(productId, modelChoice, charmIdChoice, charmLetterChoice) {
    const p = products.find(item => item.id === productId);
    if (!p) return;
    const finalPrice = getDiscountedPrice(p);
    const chosenModel = modelChoice || state.selectedModel;
    const variant = p.category === 'phone-case' ? chosenModel : p.materialLabel;
    addToBag({
      id: p.id,
      category: p.category,
      title: p.title,
      image: p.image,
      variant,
      phoneModel: chosenModel,
      originalPrice: p.originalPrice,
      price: finalPrice,
      charmId: charmIdChoice || 'none',
      charmLetter: charmLetterChoice || ''
    });
  }

  function addSetToBag(setId) {
    const s = sets.find(item => item.id === setId);
    if (!s) return;
    addToBag({
      id: s.id,
      category: 'set',
      title: s.title,
      image: s.image,
      variant: `${s.piecesBadge} (${state.selectedModel})`,
      phoneModel: state.selectedModel,
      originalPrice: s.originalTotal,
      price: s.setPrice,
      charmId: 'none',
      charmLetter: ''
    });
  }

  function renderBag() {
    const totalCount = state.bag.reduce((sum, i) => sum + i.qty, 0);
    bagCountEl.textContent = totalCount;

    if (!state.bag.length) {
      bagItemsEl.innerHTML = `
        <div class="bag-empty">
          <p>Your CAZZY boutique bag is currently empty.</p>
          <p style="font-size:13px;">Explore our coordinated denim &amp; saddle-leather pieces—all phone cases enjoy 20% off.</p>
        </div>
      `;
      bagFooterEl.hidden = true;
      return;
    }

    bagFooterEl.hidden = false;
    bagItemsEl.innerHTML = state.bag.map((item, idx) => {
      const charm = getCharm(item.charmId);
      const unitNow = item.price + charm.price;
      const unitOrig = item.originalPrice + charm.price;
      const canCustomizeCharm = item.category !== 'lifestyle' && item.category !== 'charm-addon';
      const canAddLetters = item.category !== 'lifestyle';

      return `
        <div class="bag-item">
          <img src="${item.image}" alt="${item.title}" />
          <div>
            <h4 class="bag-item-title">${item.title}</h4>
            <div class="bag-item-variant">${item.variant}</div>
            <div class="bag-item-controls">
              <div class="qty-box">
                <button type="button" data-qty-dec="${idx}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <div class="price-wrap">
                ${unitOrig > unitNow ? `<span class="price-old">${fmt(unitOrig * item.qty)}</span>` : ''}
                <span class="price-now">${fmt(unitNow * item.qty)}</span>
              </div>
              <button class="remove-item-btn" type="button" data-remove-idx="${idx}">Remove</button>
            </div>
            ${(item.category === 'phone-case' || item.category === 'set') ? `
              <div class="bag-charm-box" style="margin-top:8px;">
                <label class="bag-charm-label" for="bagModel-${idx}">Phone Model</label>
                <select class="bag-charm-select" id="bagModel-${idx}" data-bag-model="${idx}">
                  ${Object.entries(PHONE_BRANDS).map(([brand, models]) => `
                    <optgroup label="${brand}">
                      ${models.map(m => `<option value="${m}" ${item.phoneModel === m || item.variant === m ? 'selected' : ''}>${m}</option>`).join('')}
                    </optgroup>
                  `).join('')}
                </select>
              </div>
            ` : ''}
            ${canCustomizeCharm ? `
              <div class="bag-charm-box">
                <label class="bag-charm-label">Select Add-On Charm &amp; Letters</label>
                <div class="bag-item-charms-chips">
                  ${charms.map(c => `
                    <button type="button" class="bag-chip-btn ${c.id === item.charmId ? 'active' : ''}" data-bag-charm-chip="${idx}:${c.id}">
                      ${c.id === 'none' ? 'Standard' : c.name.replace(' Charm', '')}${c.price > 0 ? ` (+$${c.price})` : ''}
                    </button>
                  `).join('')}
                </div>
                <div class="bag-charm-row">
                  <input type="text" class="bag-letter-input" maxlength="8" placeholder="Type charm letters (e.g. EM)" value="${item.charmLetter || ''}" data-bag-letter="${idx}" aria-label="Custom charm letters for ${item.title}" />
                </div>
              </div>
            ` : (canAddLetters ? `
              <div class="bag-charm-box">
                <label class="bag-charm-label">Custom Charm Letters</label>
                <div class="bag-charm-row">
                  <input type="text" class="bag-letter-input" maxlength="8" placeholder="Type charm letters (e.g. EM)" value="${item.charmLetter || ''}" data-bag-letter="${idx}" aria-label="Custom charm letters for ${item.title}" />
                </div>
              </div>
            ` : '')}
          </div>
        </div>
      `;
    }).join('');

    const subtotal = state.bag.reduce((sum, i) => sum + (i.price + getCharm(i.charmId).price) * i.qty, 0);
    const originalTotal = state.bag.reduce((sum, i) => sum + (i.originalPrice + getCharm(i.charmId).price) * i.qty, 0);
    const savings = Math.max(0, originalTotal - subtotal);

    if (savings > 0) {
      savingsRow.hidden = false;
      bagSavingsEl.textContent = `-${fmt(savings)}`;
    } else {
      savingsRow.hidden = true;
    }
    bagSubtotalEl.textContent = fmt(subtotal);
  }

  function openBag() {
    checkoutFeedback.hidden = true;
    bagBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBag() {
    bagBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  // Quick View Product Modal
  function openProductModal(productId) {
    const p = products.find(item => item.id === productId);
    if (!p) return;
    state.selectedCharmId = 'none';
    state.selectedCharmLetter = '';

    const now = getDiscountedPrice(p);
    const isPhone = p.discountPercent > 0;
    const images = [p.image, ...(p.altImages || [])];

    modalBody.innerHTML = `
      <div>
        <div class="modal-img-wrap">
          <img id="modalMainImg" src="${images[0]}" alt="${p.title}" />
        </div>
        ${images.length > 1 ? `
          <div style="display:flex;gap:8px;margin-top:10px;">
            ${images.map((src, i) => `
              <button type="button" class="frame-thumb ${i === 0 ? 'active' : ''}" style="width:58px;height:70px;padding:0;overflow:hidden;" data-modal-swap="${src}">
                <img src="${src}" alt="View ${i + 1}" style="width:100%;height:100%;object-fit:cover;" />
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>
      <div class="modal-details">
        <span class="section-kicker">${categoryLabel(p.category)} • ${p.materialLabel}</span>
        <h2 id="modalTitle">${p.title}</h2>
        <div class="price-wrap" style="margin-bottom:14px;">
          ${isPhone ? `<span class="price-old" style="font-size:16px;">${fmt(p.originalPrice)}</span>` : ''}
          <span class="price-now ${isPhone ? 'discounted' : ''}" style="font-size:22px;" id="modalDynamicPrice">${fmt(now)}</span>
          ${isPhone ? `<span class="discount-mini" style="font-size:11px;padding:4px 10px;">20% OFF APPLIED</span>` : ''}
        </div>
        <p style="color:var(--ink-muted);margin-bottom:14px;">${p.details}</p>
        ${p.category === 'phone-case' ? `
          <div class="model-selector">
            <label>Select Phone Brand &amp; Model</label>
            <div class="brand-tabs" id="modalBrandTabs">
              ${Object.keys(PHONE_BRANDS).map(brand => `
                <button type="button" class="brand-tab ${brand === state.selectedBrand ? 'active' : ''}" data-select-brand="${brand}">${brand}</button>
              `).join('')}
            </div>
            <div class="model-chips" id="modalModelChips">
              ${PHONE_BRANDS[state.selectedBrand].map(m => `
                <button type="button" class="model-chip ${m === state.selectedModel ? 'active' : ''}" data-select-model="${m}">${m}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}
        ${p.category !== 'lifestyle' ? `
          <div class="model-selector">
            <label>Select Add-On Charm</label>
            <div class="model-chips" id="modalCharmChips">
              ${charms.map(c => `
                <button type="button" class="model-chip ${c.id === state.selectedCharmId ? 'active' : ''}" data-select-charm="${c.id}">
                  ${c.name}${c.price > 0 ? ` (+$${c.price})` : ''}
                </button>
              `).join('')}
            </div>
            <div id="modalLetterWrap" style="margin-top:10px;">
              <label for="modalLetterInput">Custom Charm Letters (Optional)</label>
              <input id="modalLetterInput" type="text" class="bag-letter-input" maxlength="6" placeholder="Type letters to add to charm (e.g. EM)" />
            </div>
          </div>
        ` : ''}
        <button class="btn btn-primary btn-full" id="modalAddBtn" type="button" data-modal-add="${p.id}" data-base-price="${now}">
          Add to Bag — ${fmt(now)}
        </button>
        <p style="font-size:12px;color:var(--ink-muted);margin-top:12px;">
          ✦ Compatible with CAZZY detachable star &amp; chain charms • Complimentary ivory gift pouch
        </p>
      </div>
    `;
    productModalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    productModalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  // Lookbook Lightbox Modal
  function openLookbookModal(lookId) {
    const look = lookbook.find(l => l.id === lookId);
    if (!look) return;
    const linkedProducts = look.productIds
      .map(id => products.find(p => p.id === id))
      .filter(Boolean);

    lookbookModalBody.innerHTML = `
      <div class="modal-img-wrap">
        <img src="${look.image}" alt="${look.title}" />
      </div>
      <div class="modal-details">
        <span class="section-kicker">${look.kicker}</span>
        <h2 id="lookbookModalTitle">${look.title}</h2>
        <p style="color:var(--ink-muted);">${look.caption}</p>
        <div class="look-shop-list">
          ${linkedProducts.map(p => {
            const now = getDiscountedPrice(p);
            return `
              <div class="look-shop-item">
                <img src="${p.image}" alt="${p.title}" />
                <div class="look-shop-item-meta">
                  <strong>${p.title}</strong>
                  <span style="font-size:12.5px;color:var(--ink-muted);">
                    ${p.discountPercent ? `<s>${fmt(p.originalPrice)}</s> <b style="color:var(--burgundy);">${fmt(now)} (20% Off)</b>` : fmt(now)}
                  </span>
                </div>
                <button class="quick-add-btn" type="button" data-quick-add="${p.id}">Add</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    lookbookModalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLookbookModal() {
    lookbookModalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function setCategory(cat, shouldScroll = false) {
    state.category = cat;
    document.querySelectorAll('.cat-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === cat);
    });
    renderProducts();
    if (shouldScroll) {
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Hero Campaign Frame Switcher
  document.getElementById('heroFrameThumbs').addEventListener('click', e => {
    const btn = e.target.closest('.frame-thumb');
    if (!btn) return;
    document.querySelectorAll('#heroFrameThumbs .frame-thumb').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('heroMainImage').src = btn.dataset.main;
    document.getElementById('heroInsetImage').src = btn.dataset.inset;
    document.getElementById('heroInsetTag').textContent = btn.dataset.tag;
  });

  // Craftsmanship Accordion Switcher
  document.getElementById('craftPillars').addEventListener('click', e => {
    const btn = e.target.closest('.craft-pillar');
    if (!btn) return;
    document.querySelectorAll('.craft-pillar').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('craftPreviewImg').src = btn.dataset.img;
    document.getElementById('craftCaption').innerHTML = `
      <span>${btn.dataset.label}</span>
      <strong>${btn.dataset.title}</strong>
    `;
  });

  // Category Tabs, Material Pills & Sort
  document.getElementById('categoryTabs').addEventListener('click', e => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    setCategory(btn.dataset.category, false);
  });

  document.getElementById('materialPills').addEventListener('click', e => {
    const btn = e.target.closest('.mat-pill');
    if (!btn) return;
    state.material = btn.dataset.material;
    document.querySelectorAll('.mat-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts();
  });

  document.getElementById('sortSelect').addEventListener('change', e => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.category = 'all';
    state.material = 'all';
    state.search = '';
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.cat-tab').forEach(b => b.classList.toggle('active', b.dataset.category === 'all'));
    document.querySelectorAll('.mat-pill').forEach(b => b.classList.toggle('active', b.dataset.material === 'all'));
    renderProducts();
  });

  document.querySelectorAll('[data-category-jump]').forEach(card => {
    card.addEventListener('click', () => setCategory(card.dataset.categoryJump, true));
  });

  document.querySelectorAll('[data-filter-nav]').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('mobileNav').hidden = true;
      setCategory(link.dataset.filterNav, false);
    });
  });

  // Search Toggle & Input
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchDrawer = document.getElementById('searchDrawer');
  const searchInput = document.getElementById('searchInput');

  searchToggleBtn.addEventListener('click', () => {
    searchDrawer.hidden = !searchDrawer.hidden;
    if (!searchDrawer.hidden) searchInput.focus();
  });

  searchInput.addEventListener('input', e => {
    state.search = e.target.value;
    renderProducts();
    if (state.search.trim().length > 1) {
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  document.getElementById('searchClearBtn').addEventListener('click', () => {
    searchInput.value = '';
    state.search = '';
    renderProducts();
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    const nav = document.getElementById('mobileNav');
    nav.hidden = !nav.hidden;
  });

  // Delegated Click Events
  document.addEventListener('click', e => {
    const openProd = e.target.closest('[data-open-product]');
    if (openProd) {
      openProductModal(openProd.dataset.openProduct);
      return;
    }

    const quickAdd = e.target.closest('[data-quick-add]');
    if (quickAdd) {
      addProductToBag(quickAdd.dataset.quickAdd);
      return;
    }

    const addSet = e.target.closest('[data-add-set]');
    if (addSet) {
      addSetToBag(addSet.dataset.addSet);
      return;
    }

    const openLook = e.target.closest('[data-open-look]');
    if (openLook) {
      openLookbookModal(openLook.dataset.openLook);
      return;
    }

    const addStandaloneCharm = e.target.closest('[data-add-standalone-charm]');
    if (addStandaloneCharm) {
      const charm = getCharm(addStandaloneCharm.dataset.addStandaloneCharm);
      addToBag({
        id: `charm-${charm.id}`,
        category: 'charm-addon',
        title: charm.name,
        image: 'assets/crops/charms_gold_dish.jpg',
        variant: 'Standalone Charm',
        originalPrice: charm.price,
        price: charm.price,
        charmId: 'none',
        charmLetter: ''
      });
      return;
    }

    const bagCharmChip = e.target.closest('[data-bag-charm-chip]');
    if (bagCharmChip) {
      const [idxStr, cId] = bagCharmChip.dataset.bagCharmChip.split(':');
      const idx = Number(idxStr);
      if (state.bag[idx]) {
        state.bag[idx].charmId = cId;
        saveBag();
        renderBag();
      }
      return;
    }

    const selectBrand = e.target.closest('[data-select-brand]');
    if (selectBrand) {
      state.selectedBrand = selectBrand.dataset.selectBrand;
      state.selectedModel = PHONE_BRANDS[state.selectedBrand][0];
      renderCatalogDeviceBar();
      document.querySelectorAll('#modalBrandTabs .brand-tab').forEach(b => {
        b.classList.toggle('active', b.dataset.selectBrand === state.selectedBrand);
      });
      const chipsWrap = document.getElementById('modalModelChips');
      if (chipsWrap) {
        chipsWrap.innerHTML = PHONE_BRANDS[state.selectedBrand].map(m => `
          <button type="button" class="model-chip ${m === state.selectedModel ? 'active' : ''}" data-select-model="${m}">${m}</button>
        `).join('');
      }
      return;
    }

    const selectModel = e.target.closest('[data-select-model]');
    if (selectModel) {
      state.selectedModel = selectModel.dataset.selectModel;
      renderCatalogDeviceBar();
      document.querySelectorAll('#modalModelChips .model-chip').forEach(c => {
        c.classList.toggle('active', c.dataset.selectModel === state.selectedModel);
      });
      return;
    }

    const selectCharm = e.target.closest('[data-select-charm]');
    if (selectCharm) {
      state.selectedCharmId = selectCharm.dataset.selectCharm;
      document.querySelectorAll('#modalCharmChips .model-chip').forEach(c => {
        c.classList.toggle('active', c.dataset.selectCharm === state.selectedCharmId);
      });
      const charm = getCharm(state.selectedCharmId);

      const addBtn = document.getElementById('modalAddBtn');
      const dynPrice = document.getElementById('modalDynamicPrice');
      if (addBtn && dynPrice) {
        const total = Number(addBtn.dataset.basePrice) + charm.price;
        dynPrice.textContent = fmt(total);
        addBtn.textContent = `Add to Bag — ${fmt(total)}`;
      }
      return;
    }

    const modalSwap = e.target.closest('[data-modal-swap]');
    if (modalSwap) {
      document.getElementById('modalMainImg').src = modalSwap.dataset.modalSwap;
      modalSwap.parentElement.querySelectorAll('.frame-thumb').forEach(b => b.classList.remove('active'));
      modalSwap.classList.add('active');
      return;
    }

    const modalAdd = e.target.closest('[data-modal-add]');
    if (modalAdd) {
      const letterInp = document.getElementById('modalLetterInput');
      const letter = letterInp ? letterInp.value.toUpperCase().trim() : '';
      addProductToBag(modalAdd.dataset.modalAdd, state.selectedModel, state.selectedCharmId, letter);
      closeProductModal();
      return;
    }

    const inc = e.target.closest('[data-qty-inc]');
    if (inc) {
      state.bag[Number(inc.dataset.qtyInc)].qty += 1;
      saveBag();
      renderBag();
      return;
    }

    const dec = e.target.closest('[data-qty-dec]');
    if (dec) {
      const idx = Number(dec.dataset.qtyDec);
      if (state.bag[idx].qty > 1) {
        state.bag[idx].qty -= 1;
      } else {
        state.bag.splice(idx, 1);
      }
      saveBag();
      renderBag();
      return;
    }

    const rem = e.target.closest('[data-remove-idx]');
    if (rem) {
      state.bag.splice(Number(rem.dataset.removeIdx), 1);
      saveBag();
      renderBag();
    }
  });

  // Delegated Change & Input Events for Bag Model, Charm Selectors & Letters
  document.addEventListener('change', e => {
    if (e.target.matches('[data-bag-model]')) {
      const idx = Number(e.target.dataset.bagModel);
      if (state.bag[idx]) {
        state.bag[idx].phoneModel = e.target.value;
        if (state.bag[idx].category === 'phone-case') {
          state.bag[idx].variant = e.target.value;
        } else {
          state.bag[idx].variant = state.bag[idx].variant.replace(/\([^)]*\)$/, `(${e.target.value})`);
        }
        saveBag();
        renderBag();
      }
      return;
    }
    if (e.target.matches('[data-bag-charm]')) {
      const idx = Number(e.target.dataset.bagCharm);
      if (state.bag[idx]) {
        state.bag[idx].charmId = e.target.value;
        saveBag();
        renderBag();
      }
    }
  });

  document.addEventListener('input', e => {
    if (e.target.matches('[data-bag-letter]')) {
      const idx = Number(e.target.dataset.bagLetter);
      if (state.bag[idx]) {
        state.bag[idx].charmLetter = e.target.value.toUpperCase();
        saveBag();
      }
    }
  });

  // Bag & Modal Close Controls
  document.getElementById('bagTriggerBtn').addEventListener('click', openBag);
  document.getElementById('bagCloseBtn').addEventListener('click', closeBag);
  bagBackdrop.addEventListener('click', e => {
    if (e.target === bagBackdrop) closeBag();
  });

  document.getElementById('modalCloseBtn').addEventListener('click', closeProductModal);
  productModalBackdrop.addEventListener('click', e => {
    if (e.target === productModalBackdrop) closeProductModal();
  });

  document.getElementById('lookbookCloseBtn').addEventListener('click', closeLookbookModal);
  lookbookModalBackdrop.addEventListener('click', e => {
    if (e.target === lookbookModalBackdrop) closeLookbookModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeBag();
      closeProductModal();
      closeLookbookModal();
    }
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    const gift = document.getElementById('giftWrapToggle').checked
      ? 'with complimentary Ivory & Gold Gift Box'
      : 'in signature atelier pouch';
    const orderLetters = document.getElementById('orderCharmLetters').value.trim().toUpperCase();
    const itemLetters = state.bag
      .map(i => (i.charmLetter || '').trim())
      .filter(Boolean);
    const allLetters = [orderLetters, ...itemLetters].filter(Boolean).join(', ');
    const letterNote = allLetters ? ` Custom charm letters noted: "${allLetters}".` : '';
    checkoutFeedback.textContent = `Thank you for your CAZZY Atelier order (${gift}). Your 20% Phone Case Event savings have been confirmed.${letterNote}`;
    checkoutFeedback.hidden = false;
  });

  document.getElementById('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!email) return;
    document.getElementById('newsletterStatus').textContent =
      `Welcome to the CAZZY Club, ${email}. Watch your inbox for our next denim & gold charm release.`;
    e.target.reset();
  });

  if (catalogBrandSelect) {
    catalogBrandSelect.addEventListener('change', e => {
      state.selectedBrand = e.target.value;
      state.selectedModel = PHONE_BRANDS[state.selectedBrand][0];
      renderCatalogDeviceBar();
    });
  }

  if (catalogModelSelect) {
    catalogModelSelect.addEventListener('change', e => {
      state.selectedModel = e.target.value;
    });
  }

  // Initialize
  renderCatalogDeviceBar();
  renderBagCharmDrawer();
  updateCounts();
  renderProducts();
  renderSets();
  renderLookbook();
  renderBag();
})();
