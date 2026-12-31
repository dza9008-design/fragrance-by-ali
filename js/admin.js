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
    const k = el.getAttribute('data-i18n');
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  renderDashboard();
}

function toggleLanguage() { lang = lang === 'ar' ? 'fr' : 'ar'; setLang(lang); applyLanguage(); }

function switchAdminTab(tab) {
  document.getElementById('addProductPanel').classList.remove('active');
  document.getElementById('ordersPanel').style.display = tab === 'orders' ? 'block' : 'none';
  document.getElementById('productsPanel').style.display = tab === 'products' ? 'block' : 'none';
}

function openAddProductForm() {
  document.getElementById('ordersPanel').style.display = 'none';
  document.getElementById('productsPanel').style.display = 'none';
  document.getElementById('addProductPanel').classList.add('active');
}

function previewUploadedImages() {
  const files = Array.from(document.getElementById('newImageFiles').files || []);
  uploadedDataUrls = [];
  const box = document.getElementById('imagePreviews');
  box.innerHTML = '';
  files.forEach((f) => {
    const r = new FileReader();
    r.onload = (e) => {
      uploadedDataUrls.push(e.target.result);
      const img = document.createElement('img');
      img.src = e.target.result;
      box.appendChild(img);
    };
    r.readAsDataURL(f);
  });
}

function submitNewProduct(e) {
  e.preventDefault();
  const urls = document.getElementById('newImageUrls').value.split(',').map((s) => s.trim()).filter(Boolean);
  const images = [...uploadedDataUrls, ...urls];
  if (!images.length) images.push('https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80');
  const split = (id) => document.getElementById(id).value.split(',').map((s) => s.trim()).filter(Boolean);

  products = loadProducts();
  products.unshift({
    id: 'p_' + Date.now(),
    category: document.getElementById('newCategory').value,
    price: Number(document.getElementById('newPrice').value) || 4000,
    name: { ar: document.getElementById('newNameAr').value.trim(), fr: document.getElementById('newNameFr').value.trim() },
    desc: { ar: document.getElementById('newDescAr').value.trim(), fr: document.getElementById('newDescFr').value.trim() },
    volumes: split('newVolumes'),
    concentrations: split('newConcentrations'),
    boxColors: split('newBoxColors'),
    images
  });
  saveProducts(products);
  document.getElementById('addProductForm').reset();
  document.getElementById('imagePreviews').innerHTML = '';
  uploadedDataUrls = [];
  switchAdminTab('products');
  renderDashboard();
  showToast(I18N[lang].toastProductSaved);
}

function deleteProduct(id) {
  products = loadProducts().filter((p) => p.id !== id);
  saveProducts(products);
  renderDashboard();
  showToast(I18N[lang].toastProductDeleted);
}

function setStatusFilter(st) { activeStatusFilter = st; renderDashboard(); }

function updateOrderStatus(id, status) {
  orders = loadOrders();
  const o = orders.find((x) => x.id === id);
  if (!o) return;
  o.status = status;
  saveOrders(orders);
  renderDashboard();
  showToast(I18N[lang].toastStatusUpdated);
}

function exportOrdersCsv() {
  orders = loadOrders();
  const rows = [['ID', 'Customer', 'Phone', 'Wilaya', 'Delivery', 'Items', 'Total', 'Status']];
  orders.forEach((o) => rows.push([o.id, o.customer, o.phone, o.wilaya, o.deliveryMode, `"${o.itemsSummary}"`, o.total, o.status]));
  const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'maison-oliva-orders.csv';
  a.click();
}

function renderDashboard() {
  products = loadProducts();
  orders = loadOrders();
  const rev = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + Number(o.total || 0), 0);
  const pending = orders.filter((o) => o.status === 'pending').length;

  document.getElementById('kpiGrid').innerHTML = `
    <div class="kpi-card"><div>${I18N[lang].kpiRevenue}</div><div class="kpi-value">${rev} ${I18N[lang].currency}</div></div>
    <div class="kpi-card"><div>${I18N[lang].kpiOrders}</div><div class="kpi-value">${orders.length}</div></div>
    <div class="kpi-card"><div>${I18N[lang].kpiPending}</div><div class="kpi-value">${pending}</div></div>
    <div class="kpi-card"><div>${I18N[lang].kpiProducts}</div><div class="kpi-value">${products.length}</div></div>
  `;

  const tabs = ['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  document.getElementById('statusTabs').innerHTML = tabs.map((st) => `
    <button class="filter-tab ${activeStatusFilter === st ? 'active' : ''}" onclick="setStatusFilter('${st}')">${st === 'all' ? I18N[lang].statusAll : I18N[lang][STATUS_META[st].key]}</button>
  `).join('');

  const filtered = activeStatusFilter === 'all' ? orders : orders.filter((o) => o.status === activeStatusFilter);
  document.getElementById('ordersTableBody').innerHTML = filtered.map((o) => {
    const meta = STATUS_META[o.status] || STATUS_META.pending;
    return `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.customer}<br><small style="color:var(--muted);">${o.wilaya} · ${o.phone}</small></td>
        <td>${o.itemsSummary}</td>
        <td><strong>${o.total} ${I18N[lang].currency}</strong></td>
        <td><span class="status-badge ${meta.cls}">${I18N[lang][meta.key]}</span></td>
        <td>
          <select onchange="updateOrderStatus('${o.id}', this.value)" style="padding:6px;border-radius:6px;border:1px solid var(--border);background:var(--bg-beige);font-family:inherit;">
            ${Object.keys(STATUS_META).map((k) => `<option value="${k}" ${o.status === k ? 'selected' : ''}>${I18N[lang][STATUS_META[k].key]}</option>`).join('')}
          </select>
        </td>
      </tr>
    `;
  }).join('');

  const mapCat = { men: 'catMen', women: 'catWomen', unisex: 'catUnisex' };
  document.getElementById('productsTableBody').innerHTML = products.map((p) => `
    <tr>
      <td><strong>${p.name[lang] || p.name.ar}</strong></td>
      <td>${I18N[lang][mapCat[p.category]] || p.category}</td>
      <td>${p.price} ${I18N[lang].currency}</td>
      <td><button class="btn-danger-sm" onclick="deleteProduct('${p.id}')">${I18N[lang].colDelete}</button></td>
    </tr>
  `).join('');
}

applyLanguage();