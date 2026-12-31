const products = loadProducts();
let lang = getLang();
const params = new URLSearchParams(window.location.search);
const product = products.find((p) => p.id === params.get('id')) || products[0];

let selected = {
  volume: product.volumes[0] || '100ml',
  concentration: product.concentrations[0] || 'EDP',
  boxColor: product.boxColors[0] || 'أخضر زيتوني'
};

function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langBtn').textContent = lang === 'ar' ? 'FR' : 'AR';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  renderProductPage();
}

function toggleLanguage() {
  lang = lang === 'ar' ? 'fr' : 'ar';
  setLang(lang);
  applyLanguage();
}

function renderProductPage() {
  document.getElementById('prodTitle').textContent = product.name[lang] || product.name.ar;
  document.getElementById('prodDesc').textContent = product.desc[lang] || product.desc.ar;

  const imgs = product.images.length ? product.images : ['https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80'];
  document.getElementById('mainImg').src = imgs[0];
  document.getElementById('thumbsRow').innerHTML = imgs.map((src, i) => `
    <button type="button" class="thumb-btn ${i === 0 ? 'active' : ''}" onclick="setMainImg(this,'${src}')"><img src="${src}" alt="" /></button>
  `).join('');

  renderChips('volumeChips', product.volumes, 'volume');
  renderChips('concChips', product.concentrations, 'concentration');
  renderColorChips(product.boxColors);

  const wSel = document.getElementById('wilayaSelect');
  const prevW = wSel.value;
  wSel.innerHTML = DZ_WILAYAS.map((w) => `<option value="${w.code}">${w.code} - ${w[lang] || w.ar}</option>`).join('');
  if (prevW) wSel.value = prevW;

  const mSel = document.getElementById('deliveryMode');
  const prevM = mSel.value || 'home';
  mSel.innerHTML = Object.keys(DELIVERY_MODES).map((k) => `<option value="${k}">${DELIVERY_MODES[k][lang]}</option>`).join('');
  mSel.value = prevM;

  updateSummary();
}

function setMainImg(btn, src) {
  document.getElementById('mainImg').src = src;
  document.querySelectorAll('#thumbsRow .thumb-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
}

function renderChips(id, list, key) {
  document.getElementById(id).innerHTML = list.map((v) => `
    <button type="button" class="option-chip ${selected[key] === v ? 'active' : ''}" onclick="pickOpt('${key}','${v}',this)">${v}</button>
  `).join('');
}

function renderColorChips(list) {
  document.getElementById('colorChips').innerHTML = list.map((v) => `
    <button type="button" class="option-chip swatch-chip ${selected.boxColor === v ? 'active' : ''}" onclick="pickOpt('boxColor','${v}',this)">
      <span class="swatch-dot" style="background:${COLOR_SWATCHES[v] || '#3D4A3A'}"></span><span>${v}</span>
    </button>
  `).join('');
}

function pickOpt(key, val, btn) {
  selected[key] = val;
  btn.parentElement.querySelectorAll('.option-chip').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  updateSummary();
}

function updateSummary() {
  const qty = Math.max(1, Number(document.getElementById('qtyInput').value) || 1);
  const unit = calcVariantUnitPrice(product.price, selected.volume, selected.concentration);
  const subtotal = unit * qty;
  const w = DZ_WILAYAS.find((x) => x.code === document.getElementById('wilayaSelect').value) || DZ_WILAYAS[0];
  const mode = document.getElementById('deliveryMode').value || 'home';
  const shipping = mode === 'desk' ? w.desk : w.home;

  document.getElementById('subtotalDisplay').textContent = `${subtotal} ${I18N[lang].currency}`;
  document.getElementById('shippingDisplay').textContent = `${shipping} ${I18N[lang].currency}`;
  document.getElementById('totalDisplay').textContent = `${subtotal + shipping} ${I18N[lang].currency}`;
}

function addCurrentToCart() {
  const qty = Math.max(1, Number(document.getElementById('qtyInput').value) || 1);
  const cart = loadCart();
  cart.push({
    id: product.id,
    name: product.name[lang] || product.name.ar,
    volume: selected.volume,
    concentration: selected.concentration,
    boxColor: selected.boxColor,
    qty,
    unitPrice: calcVariantUnitPrice(product.price, selected.volume, selected.concentration)
  });
  saveCart(cart);
  showToast(I18N[lang].toastCartAdded);
}

function submitDirectCod(e) {
  e.preventDefault();
  const qty = Math.max(1, Number(document.getElementById('qtyInput').value) || 1);
  const unit = calcVariantUnitPrice(product.price, selected.volume, selected.concentration);
  const subtotal = unit * qty;
  const w = DZ_WILAYAS.find((x) => x.code === document.getElementById('wilayaSelect').value) || DZ_WILAYAS[0];
  const mode = document.getElementById('deliveryMode').value || 'home';
  const shipping = mode === 'desk' ? w.desk : w.home;
  const name = product.name[lang] || product.name.ar;

  const orders = loadOrders();
  orders.unshift({
    id: 'DZ-' + Math.floor(1000 + Math.random() * 8999),
    customer: document.getElementById('custName').value.trim(),
    phone: document.getElementById('custPhone').value.trim(),
    wilaya: w[lang] || w.ar,
    deliveryMode: mode,
    itemsSummary: `${name} (${selected.volume} · ${selected.concentration} · ${selected.boxColor} ×${qty})`,
    shipping,
    total: subtotal + shipping,
    status: 'pending'
  });
  saveOrders(orders);
  document.getElementById('codForm').reset();
  showToast(I18N[lang].toastOrderSaved);
}

applyLanguage();