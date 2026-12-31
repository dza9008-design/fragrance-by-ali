let products = loadProducts();
let orders = loadOrders();
let lang = getLang();
let activeCategory = 'all';
let currentProduct = null;
let selectedOptions = { volume: '', concentration: '', boxColor: '' };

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
}

function toggleLanguage() {
  lang = lang === 'ar' ? 'fr' : 'ar';
  setLang(lang);
  applyLanguage();
}

function getCategoryLabel(cat) {
  const map = { men: 'catMen', women: 'catWomen', unisex: 'catUnisex' };
  return I18N[lang][map[cat]] || cat;
}

function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('#categoryTabs .filter-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const list = activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory);

  grid.innerHTML = list.map((p) => `
    <article class="product-card">
      <div class="product-media">
        <span class="category-tag">${getCategoryLabel(p.category)}</span>
        <img src="${p.images[0] || ''}" alt="${p.name[lang] || p.name.ar}" />
      </div>
      <div class="product-body">
        <h3 class="product-title">${p.name[lang] || p.name.ar}</h3>
        <p class="product-desc">${p.desc[lang] || p.desc.ar}</p>
        <div class="product-meta">
          <span class="product-price">${p.price} ${I18N[lang].currency}</span>
          <button class="order-btn" onclick="openOrderModal('${p.id}')">${I18N[lang].orderNow}</button>
        </div>
      </div>
    </article>
  `).join('');
}

function openOrderModal(productId) {
  const p = products.find((item) => item.id === productId);
  if (!p) return;
  currentProduct = p;

  selectedOptions = {
    volume: p.volumes[0] || '100ml',
    concentration: p.concentrations[0] || 'EDP',
    boxColor: p.boxColors[0] || 'أخضر زيتوني'
  };

  document.getElementById('modalCategory').textContent = getCategoryLabel(p.category);
  document.getElementById('modalTitle').textContent = p.name[lang] || p.name.ar;
  document.getElementById('modalDesc').textContent = p.desc[lang] || p.desc.ar;
  document.getElementById('orderQty').value = 1;

  const imgs = p.images.length ? p.images : ['https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80'];
  document.getElementById('modalMainImg').src = imgs[0];
  document.getElementById('modalThumbs').innerHTML = imgs.map((src, idx) => `
    <button type="button" class="thumb-btn ${idx === 0 ? 'active' : ''}" onclick="selectThumb(this, '${src}')">
      <img src="${src}" alt="" />
    </button>
  `).join('');

  renderOptionChips('volumeChips', p.volumes, 'volume');
  renderOptionChips('concentrationChips', p.concentrations, 'concentration');
  renderBoxColorChips(p.boxColors);
  updateOrderTotal();

  document.getElementById('orderModal').classList.add('open');
}

function selectThumb(btn, src) {
  document.getElementById('modalMainImg').src = src;
  document.querySelectorAll('#modalThumbs .thumb-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
}

function renderOptionChips(containerId, values, key) {
  const el = document.getElementById(containerId);
  el.innerHTML = values.map((val) => `
    <button type="button" class="option-chip ${selectedOptions[key] === val ? 'active' : ''}" onclick="pickOption('${key}', '${val}', this)">
      ${val}
    </button>
  `).join('');
}

function renderBoxColorChips(values) {
  const el = document.getElementById('boxColorChips');
  el.innerHTML = values.map((val) => {
    const dotColor = COLOR_SWATCHES[val] || '#3D4A3A';
    return `
      <button type="button" class="option-chip swatch-chip ${selectedOptions.boxColor === val ? 'active' : ''}" onclick="pickOption('boxColor', '${val}', this)">
        <span class="swatch-dot" style="background:${dotColor};"></span>
        <span>${val}</span>
      </button>
    `;
  }).join('');
}

function pickOption(key, val, btn) {
  selectedOptions[key] = val;
  btn.parentElement.querySelectorAll('.option-chip').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  updateOrderTotal();
}

function computeUnitPrice() {
  if (!currentProduct) return 0;
  let price = Number(currentProduct.price) || 0;
  if (selectedOptions.volume.includes('150')) price += 45;
  else if (selectedOptions.volume.includes('100')) price += 20;
  if (selectedOptions.concentration.toLowerCase().includes('extrait')) price += 25;
  return price;
}

function updateOrderTotal() {
  const qty = Math.max(1, Number(document.getElementById('orderQty').value) || 1);
  document.getElementById('orderTotalDisplay').textContent = `${computeUnitPrice() * qty} ${I18N[lang].currency}`;
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('open');
}

function handleBackdropClick(e) {
  if (e.target.id === 'orderModal') closeOrderModal();
}

function submitOrder(e) {
  e.preventDefault();
  if (!currentProduct) return;
  const qty = Math.max(1, Number(document.getElementById('orderQty').value) || 1);
  const newOrder = {
    id: 'MO-' + Math.floor(1050 + Math.random() * 8900),
    customer: document.getElementById('custName').value.trim(),
    phone: document.getElementById('custPhone').value.trim(),
    city: document.getElementById('custCity').value.trim(),
    productName: currentProduct.name[lang] || currentProduct.name.ar,
    volume: selectedOptions.volume,
    concentration: selectedOptions.concentration,
    boxColor: selectedOptions.boxColor,
    qty,
    total: computeUnitPrice() * qty,
    status: 'pending'
  };

  orders = loadOrders();
  orders.unshift(newOrder);
  saveOrders(orders);
  document.getElementById('orderForm').reset();
  closeOrderModal();
  showToast(I18N[lang].toastOrderSaved);
}

applyLanguage();