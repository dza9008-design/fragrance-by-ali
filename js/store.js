let products = loadProducts();
let cart = loadCart();
let lang = getLang();
let activeCategory = 'all';

function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langBtn').textContent = lang === 'ar' ? 'FR' : 'AR';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  renderProducts();
  renderCartBadge();
}

function toggleLanguage() {
  lang = lang === 'ar' ? 'fr' : 'ar';
  setLang(lang);
  applyLanguage();
}

function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('#categoryTabs .filter-tab').forEach((b) => b.classList.toggle('active', b.dataset.cat === cat));
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const mapCat = { men: 'catMen', women: 'catWomen', unisex: 'catUnisex' };
  const list = activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory);

  grid.innerHTML = list.map((p) => `
    <article class="product-card">
      <div class="product-media">
        <span class="category-tag">${I18N[lang][mapCat[p.category]] || p.category}</span>
        <img src="${p.images[0] || ''}" alt="${p.name[lang] || p.name.ar}" />
      </div>
      <div class="product-body">
        <h3 class="product-title">${p.name[lang] || p.name.ar}</h3>
        <p class="product-desc">${p.desc[lang] || p.desc.ar}</p>
        <div class="product-meta">
          <span class="product-price">${p.price} ${I18N[lang].currency}</span>
          <a class="order-btn" href="product.html?id=${encodeURIComponent(p.id)}">${I18N[lang].orderNow}</a>
        </div>
      </div>
    </article>
  `).join('');
}

function toggleCartDrawer(force) {
  const drawer = document.getElementById('cartDrawer');
  const open = typeof force === 'boolean' ? force : !drawer.classList.contains('open');
  drawer.classList.toggle('open', open);
  if (open) renderCartItems();
}

function renderCartBadge() {
  cart = loadCart();
  const count = cart.reduce((s, i) => s + Number(i.qty || 1), 0);
  const el = document.getElementById('cartCount');
  if (el) el.textContent = count;
}

function renderCartItems() {
  cart = loadCart();
  const box = document.getElementById('cartItems');
  if (!cart.length) {
    box.innerHTML = `<p style="color:var(--muted);">${lang === 'ar' ? 'السلة فارغة حالياً.' : 'Panier vide.'}</p>`;
    return;
  }
  box.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong><br>
        <small style="color:var(--muted);">${item.volume} · ${item.concentration} · ${item.boxColor} ×${item.qty}</small>
      </div>
      <div style="text-align:end;">
        <strong>${item.unitPrice * item.qty} ${I18N[lang].currency}</strong><br>
        <button class="btn-danger-sm" onclick="removeCartItem(${idx})">×</button>
      </div>
    </div>
  `).join('');
}

function removeCartItem(idx) {
  cart = loadCart();
  cart.splice(idx, 1);
  saveCart(cart);
  renderCartBadge();
  renderCartItems();
}

function submitCartOrder(e) {
  e.preventDefault();
  cart = loadCart();
  if (!cart.length) return;
  const wilayaCode = document.getElementById('cartWilaya').value;
  const mode = document.getElementById('cartDeliveryMode').value;
  const w = DZ_WILAYAS.find((x) => x.code === wilayaCode) || DZ_WILAYAS[0];
  const shipping = mode === 'desk' ? w.desk : w.home;
  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);

  const orders = loadOrders();
  orders.unshift({
    id: 'DZ-' + Math.floor(1000 + Math.random() * 8999),
    customer: document.getElementById('cartName').value.trim(),
    phone: document.getElementById('cartPhone').value.trim(),
    wilaya: w[lang] || w.ar,
    deliveryMode: mode,
    itemsSummary: cart.map((i) => `${i.name} (${i.volume}·${i.concentration}·${i.boxColor} ×${i.qty})`).join(' | '),
    shipping,
    total: subtotal + shipping,
    status: 'pending'
  });
  saveOrders(orders);
  saveCart([]);
  renderCartBadge();
  renderCartItems();
  document.getElementById('cartOrderForm').reset();
  showToast(I18N[lang].toastOrderSaved);
}

function initWilayaSelects() {
  const sel = document.getElementById('cartWilaya');
  if (!sel) return;
  sel.innerHTML = DZ_WILAYAS.map((w) => `<option value="${w.code}">${w.code} - ${w[lang] || w.ar}</option>`).join('');
}

applyLanguage();
initWilayaSelects();