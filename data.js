// طبقة البيانات: عند ربط قاعدة البيانات نعدّل هذا الملف أساساً
const DEFAULTS = {
  settings:{name:'عنبر',bar:'الدفع عند الاستلام',title:'عطرٌ يسبق حضورك',
    text:'عطور مختارة بعناية، تصلك إلى بابك وتدفع عند الاستلام.',
    currency:'ر.س',shipping:25,free:400,phone:''},
  products:[
    {id:'1',name:'عود ملكي',cat:'رجالي',price:320,stock:10,desc:'عود وعنبر وزعفران، 100 مل',img:''},
    {id:'2',name:'ورد الطائف',cat:'نسائي',price:260,stock:8,desc:'ورد طائفي ومسك أبيض، 75 مل',img:''},
    {id:'3',name:'مسك الصباح',cat:'للجنسين',price:180,stock:15,desc:'مسك وحمضيات منعشة، 50 مل',img:''}
  ],
  orders:[]
};
const DB = {
  get(k){
    try{const v=localStorage.getItem('shop_'+k);if(v)return JSON.parse(v)}catch(e){}
    return structuredClone(DEFAULTS[k]);
  },
  set(k,v){
    try{localStorage.setItem('shop_'+k,JSON.stringify(v));return true}
    catch(e){alert('تعذّر الحفظ: مساحة المتصفح ممتلئة أو محجوبة');return false}
  }
};
const $ = s=>document.querySelector(s);
const esc = s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pic = p=>p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">`:esc(p.name[0]);