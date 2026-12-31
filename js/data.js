const STORAGE_KEYS = {
  products: 'maison_oliva_dz_products_v1',
  orders: 'maison_oliva_dz_orders_v1',
  cart: 'maison_oliva_dz_cart_v1',
  lang: 'maison_oliva_dz_lang_v1'
};

const COLOR_SWATCHES = {
  'أخضر زيتوني': '#3D4A3A',
  'Olive': '#3D4A3A',
  'بيج فاتح': '#EFEAE0',
  'Beige Clair': '#EFEAE0',
  'أسود مطفي': '#1E241D',
  'Noir Mat': '#1E241D',
  'ذهبي عتيق': '#A68A56'
};

const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    category: 'unisex',
    price: 4800,
    name: { ar: 'أوليفا نوار إكستريه', fr: 'Oliva Noir Extrait' },
    desc: {
      ar: 'مزيج راقٍ من أوراق الزيتون، البخور المدخن، والعنبر الدافئ بثبات طويل.',
      fr: 'Accord raffiné de feuille d’olivier, encens fumé et ambre chaud.'
    },
    volumes: ['50ml', '100ml', '150ml'],
    concentrations: ['EDP', 'Extrait'],
    boxColors: ['أخضر زيتوني', 'بيج فاتح', 'أسود مطفي'],
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'p2',
    category: 'men',
    price: 4200,
    name: { ar: 'سدر الأطلس الرجالي', fr: 'Cèdre de l’Atlas Homme' },
    desc: {
      ar: 'افتتاحية حمضية من البرغموت تتطور إلى قلب خشبي من الأرز والنجيل الهندي.',
      fr: 'Ouverture hespéridée de bergamote vers un cœur boisé de cèdre.'
    },
    volumes: ['50ml', '100ml', '150ml'],
    concentrations: ['EDT', 'EDP', 'Extrait'],
    boxColors: ['أخضر زيتوني', 'أسود مطفي', 'بيج فاتح'],
    images: [
      'https://images.unsplash.com/photo-1587017536413-d8e5b6f3f6c6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'p3',
    category: 'women',
    price: 4500,
    name: { ar: 'زهر اللوز والياسمين', fr: 'Fleur d’Amande & Jasmin' },
    desc: {
      ar: 'أنوثة ناعمة تجمع بين زهر اللوز الأبيض، الفانيليا الطبيعية، والمسك الكريمي.',
      fr: 'Féminité délicate mêlant fleur d’amande blanche, vanille et musc.'
    },
    volumes: ['50ml', '100ml'],
    concentrations: ['EDP', 'Extrait'],
    boxColors: ['بيج فاتح', 'أخضر زيتوني', 'ذهبي عتيق'],
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=80'
    ]
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'DZ-9041',
    customer: 'ياسين بن علي',
    phone: '0550123456',
    wilaya: 'الجزائر',
    deliveryMode: 'home',
    itemsSummary: 'أوليفا نوار إكستريه (100ml · Extrait · أخضر زيتوني ×1)',
    shipping: 600,
    total: 6600,
    status: 'pending'
  }
];

const STATUS_META = {
  pending: { key: 'statusPending', cls: 'st-pending' },
  confirmed: { key: 'statusConfirmed', cls: 'st-confirmed' },
  shipped: { key: 'statusShipped', cls: 'st-shipped' },
  delivered: { key: 'statusDelivered', cls: 'st-delivered' },
  cancelled: { key: 'statusCancelled', cls: 'st-cancelled' }
};

const I18N = {
  ar: {
    topbarCod: 'الدفع عند الاستلام (COD) · توصيل سريع إلى جميع الولايات',
    brandSub: 'دار أوليفا للعطور',
    heroTitle: 'عطور تُصاغ بهدوء وتبقى في الذاكرة',
    heroDesc: 'تجربة طلب مباشرة بأسلوب المتاجر الجزائرية مع اختيار السعة، التركيز، لون العلبة، وأسعار التوصيل حسب الولاية.',
    exploreCatalog: 'تصفح المجموعة',
    catalogTitle: 'المجموعة العطرية',
    catAll: 'الكل',
    catMen: 'عطور رجالية',
    catWomen: 'عطور نسائية',
    catUnisex: 'أونيساكس',
    orderNow: 'صفحة الطلب',
    cartBtn: 'السلة',
    chooseVolume: 'سعة العطر',
    chooseConcentration: 'درجة التركيز',
    chooseBoxColor: 'لون العلبة',
    chooseWilaya: 'الولاية',
    chooseDelivery: 'طريقة التوصيل',
    customerName: 'الاسم الكامل',
    customerPhone: 'رقم الهاتف',
    customerAddress: 'البلدية / العنوان',
    qty: 'الكمية',
    subtotal: 'سعر العطور',
    shipping: 'التوصيل',
    totalPrice: 'الإجمالي عند الاستلام',
    confirmOrder: 'تأكيد الطلب (COD)',
    addToCart: 'أضف إلى السلة',
    currency: 'د.ج',
    dashTitle: 'لوحة التحكم والمبيعات',
    ordersTab: 'الطلبات والمبيعات',
    productsTab: 'المنتجات',
    addProductBtn: '+ إضافة منتج',
    exportCsv: 'تصدير CSV',
    addProductTitle: 'إضافة عطر جديد',
    prodNameAr: 'اسم العطر (عربي)',
    prodNameFr: 'اسم العطر (فرنسي)',
    prodCategory: 'القسم',
    prodPrice: 'السعر الأساسي (د.ج)',
    prodVolumes: 'متغيرات السعة (مفصولة بفاصلة)',
    prodConcentrations: 'درجات التركيز (مفصولة بفاصلة)',
    prodBoxColors: 'ألوان العلبة (مفصولة بفاصلة)',
    prodImages: 'صور العطر (رفع عدة صور أو روابط)',
    prodDescAr: 'الوصف (عربي)',
    prodDescFr: 'الوصف (فرنسي)',
    saveProduct: 'حفظ المنتج',
    colOrder: '#',
    colCustomer: 'العميل',
    colPerfume: 'الطلب والتخصيص',
    colTotal: 'الإجمالي',
    colStatus: 'الحالة',
    colAction: 'تحديث الحالة',
    colProduct: 'العطر',
    colCategory: 'القسم',
    colPrice: 'السعر',
    colDelete: 'حذف',
    statusAll: 'الكل',
    statusPending: 'قيد الانتظار',
    statusConfirmed: 'مؤكد',
    statusShipped: 'قيد التوصيل',
    statusDelivered: 'تم التسليم',
    statusCancelled: 'ملغى',
    kpiRevenue: 'إجمالي المبيعات',
    kpiOrders: 'عدد الطلبات',
    kpiPending: 'قيد الانتظار',
    kpiProducts: 'عدد العطور',
    toastOrderSaved: 'تم تسجيل طلبك بنجاح',
    toastCartAdded: 'تمت إضافة العطر إلى السلة',
    toastProductSaved: 'تمت إضافة العطر',
    toastProductDeleted: 'تم حذف المنتج',
    toastStatusUpdated: 'تم تحديث الحالة'
  },
  fr: {
    topbarCod: 'Paiement à la livraison (COD) · Livraison rapide dans les wilayas',
    brandSub: 'Maison de Parfumerie',
    heroTitle: 'Des parfums composés avec calme, gravés dans la mémoire',
    heroDesc: 'Commande rapide avec choix de contenance, concentration, coffret et tarif de livraison par wilaya.',
    exploreCatalog: 'Découvrir la collection',
    catalogTitle: 'Collection Olfactive',
    catAll: 'Tous',
    catMen: 'Hommes',
    catWomen: 'Femmes',
    catUnisex: 'Unisexe',
    orderNow: 'Commander',
    cartBtn: 'Panier',
    chooseVolume: 'Contenance',
    chooseConcentration: 'Concentration',
    chooseBoxColor: 'Couleur du coffret',
    chooseWilaya: 'Wilaya',
    chooseDelivery: 'Mode de livraison',
    customerName: 'Nom complet',
    customerPhone: 'Téléphone',
    customerAddress: 'Commune / Adresse',
    qty: 'Quantité',
    subtotal: 'Sous-total',
    shipping: 'Livraison',
    totalPrice: 'Total à la livraison',
    confirmOrder: 'Confirmer (COD)',
    addToCart: 'Ajouter au panier',
    currency: 'DA',
    dashTitle: 'Tableau de bord & Ventes',
    ordersTab: 'Commandes',
    productsTab: 'Parfums',
    addProductBtn: '+ Ajouter un parfum',
    exportCsv: 'Export CSV',
    addProductTitle: 'Ajouter un nouveau parfum',
    prodNameAr: 'Nom (Arabe)',
    prodNameFr: 'Nom (Français)',
    prodCategory: 'Catégorie',
    prodPrice: 'Prix de base (DA)',
    prodVolumes: 'Contenances (virgule)',
    prodConcentrations: 'Concentrations (virgule)',
    prodBoxColors: 'Couleurs coffret (virgule)',
    prodImages: 'Photos (fichiers ou URLs)',
    prodDescAr: 'Description (Arabe)',
    prodDescFr: 'Description (Français)',
    saveProduct: 'Enregistrer',
    colOrder: '#',
    colCustomer: 'Client',
    colPerfume: 'Détails',
    colTotal: 'Total',
    colStatus: 'Statut',
    colAction: 'Action',
    colProduct: 'Parfum',
    colCategory: 'Catégorie',
    colPrice: 'Prix',
    colDelete: 'Supprimer',
    statusAll: 'Tous',
    statusPending: 'En attente',
    statusConfirmed: 'Confirmée',
    statusShipped: 'En livraison',
    statusDelivered: 'Livrée',
    statusCancelled: 'Annulée',
    kpiRevenue: 'Chiffre d’affaires',
    kpiOrders: 'Commandes',
    kpiPending: 'En attente',
    kpiProducts: 'Parfums',
    toastOrderSaved: 'Commande enregistrée',
    toastCartAdded: 'Ajouté au panier',
    toastProductSaved: 'Parfum ajouté',
    toastProductDeleted: 'Parfum supprimé',
    toastStatusUpdated: 'Statut mis à jour'
  }
};

function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
}
function loadProducts() { return readStorage(STORAGE_KEYS.products, DEFAULT_PRODUCTS); }
function loadOrders() { return readStorage(STORAGE_KEYS.orders, DEFAULT_ORDERS); }
function loadCart() { return readStorage(STORAGE_KEYS.cart, []); }
function saveProducts(v) { localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(v)); }
function saveOrders(v) { localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(v)); }
function saveCart(v) { localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(v)); }
function getLang() { return localStorage.getItem(STORAGE_KEYS.lang) || 'ar'; }
function setLang(v) { localStorage.setItem(STORAGE_KEYS.lang, v); }

function calcVariantUnitPrice(basePrice, volume, concentration) {
  let price = Number(basePrice) || 0;
  if (String(volume).includes('150')) price += 1800;
  else if (String(volume).includes('100')) price += 900;
  if (String(concentration).toLowerCase().includes('extrait')) price += 1100;
  return price;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2500);
}