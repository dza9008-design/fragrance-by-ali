let products = loadProducts();
let orders = loadOrders();
let lang = getLang();
let activeStatusFilter = 'all';
let uploadedDataUrls = [];

function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langBtn').textContent = lang === 'ar' ? 'FR' : 'AR';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  renderDashboard();
}

function toggleLanguage() {
  lang = lang === 'ar' ? 'fr' : 'ar';
  setLang(lang);
  applyLanguage();
}

function switchAdminTab(tab) {
  const addPanel = document.getElementById('addProductPanel');
  const ordersPanel = document.getElementById('ordersPanel');
  const productsPanel = document.getElementById('productsPanel');

  addPanel.classList.remove('active');
  ordersPanel.style.display = tab === 'orders' ? 'block' : 'none';
  productsPanel.style.display = tab === 'products' ? 'block' : 'none';
}

function openAddProductForm() {
  document.getElementById('ordersPanel').style.display = 'none';
  document.getElementById('productsPanel').style.display = 'none';
  document.getElementById('addProductPanel').classList.add('active');
}

function previewUploadedImages() {
  const files = Array.from(document.getElementById('newImageFiles').files || []);
  uploadedDataUrls = [];
  const previewEl = document.getElementById('imagePreviews');
  previewEl.innerHTML = '';

  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadedDataUrls.push(ev.target.result);
      const img = document.createElement('img');
      img.src = ev.target.result;
      previewEl.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}

function submitNewProduct(e) {
  e.preventDefault();
  const urlInput = document.getElementById('newImageUrls').value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const images = [...uploadedDataUrls, ...urlInput];
  if (!images.length) {
    images.push('https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80');
  }

  const splitList = (id) => document.getElementById(id).value.split(',').map((s) => s.trim()).filter(Boolean);

  const product = {
    id: 'p_' + Date.now(),
    category: document.getElementById('newCategory').value,
    price: Number(document.getElementById('newPrice').value) || 120,
    name: {
      ar: document.getElementById('newNameAr').value.trim(),
      fr: document.getElementById('newNameFr').value.trim()
    },
    desc: {
      ar: document.getElementById('newDescAr').value.trim(),
      fr: document.getElementById('newDescFr').value.trim()
    },
    volumes: splitList('newVolumes'),
    concentrations: splitList('newConcentrations'),
    boxColors: splitList('newBoxColors'),
    images
  };

  products = loadProducts();
  products.unshift(product);
  saveProducts(products);

  document.getElementById('addProductForm').reset();
  document.getElementById('imagePreviews').innerHTML = '';
  uploadedDataUrls = [];
  switchAdminTab('products');
  renderDashboard();
  showToast(I18N[lang].toastProductSaved);
}

function deleteProduct(productId) {
  products = loadProducts().filter((p) => p.id !== productId);
  saveProducts(products);
  renderDashboard();
  showToast(I18N[lang].toastProductDeleted);
}

function setStatusFilter(st) {
  activeStatusFilter = st;
  renderDashboard();
}

function updateOrderStatus(orderId, status) {
  orders = loadOrders();
  const ord = orders.find((o) => o.id === orderId);
  if (!ord) return;
  ord.status = status;
  saveOrders(orders);
  renderDashboard();
  showToast(I18N[lang].toastStatusUpdated);
}

function renderDashboard() {
  products = loadProducts();
  orders = loadOrders();

  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + Number(o.total || 0), 0);
  const pendingCount = orders.filter((o) => o.status === 'pending').length;

  document.getElementById('kpiGrid').innerHTML = `
    <div class="kpi-card"><div class="kpi-label">${I18N[lang].kpiRevenue}</div><div class="kpi-value">${revenue}</div></div>
    <div class="kpi-card"><div class="kpi-label">${I18N[lang].kpiOrders}</div><div class="kpi-value">${orders.length}</div></div>
    <div class="kpi-card"><div class="kpi-label">${I18N[lang].kpiPending}</div><div class="kpi-value">${pendingCount}</div></div>
    <div class="kpi-card"><div class="kpi-label">${I18N[lang].kpiProducts}</div><div class="kpi-value">${products.length}</div></div>
  `;

  const tabs = ['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  document.getElementById('statusTabs').innerHTML = tabs.map((st) => {
    const label = st === 'all' ? I18N[lang].statusAll : I18N[lang][STATUS_META[st].key];
    return `<button class="filter-tab ${activeStatusFilter === st ? 'active' : ''}" onclick="setStatusFilter('${st}')">${label}</button>`;
  }).join('');

  const filtered = activeStatusFilter === 'all' ? orders : orders.filter((o) => o.status === activeStatusFilter);
  document.getElementById('ordersTableBody').innerHTML = filtered.map((o) => {
    const meta = STATUS_META[o.status] || STATUS_META.pending;
    return `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.customer}<br><span style="color:var(--muted);font-size:0.8rem;">${o.city} · ${o.phone}</span></td>
        <td>${o.productName} (${o.qty})<br><span style="color:var(--muted);font-size:0.8rem;">${o.volume} · ${o.concentration} · ${o.boxColor}</span></td>
        <td><strong>${o.total}</strong></td>
        <td><span class="status-badge ${meta.cls}">${I18N[lang][meta.key]}</span></td>
        <td>
          <select onchange="updateOrderStatus('${o.id}', this.value)" style="padding:6px 8px;border-radius:6px;border:1px solid var(--border);background:var(--bg-beige);font-family:inherit;">
            ${Object.keys(STATUS_META).map((k) => `<option value="${k}" ${o.status === k ? 'selected' : ''}>${I18N[lang][STATUS_META[k].key]}</option>`).join('')}
          </select>
        </td>
      </tr>
    `;
  }).join('');

  const catMap = { men: 'catMen', women: 'catWomen', unisex: 'catUnisex' };
  document.getElementById('productsTableBody').innerHTML = products.map((p) => `
    <tr>
      <td><strong>${p.name[lang] || p.name.ar}</strong></td>
      <td>${I18N[lang][catMap[p.category]] || p.category}</td>
      <td>${p.price} ${I18N[lang].currency}</td>
      <td><button class="btn-danger-sm" onclick="deleteProduct('${p.id}')">${I18N[lang].colDelete}</button></td>
    </tr>
  `).join('');
}

applyLanguage();