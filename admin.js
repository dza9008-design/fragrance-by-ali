let products=DB.get('products'), orders=DB.get('orders');
const S=DB.get('settings'), F=$('#product');
const labels={name:'اسم المتجر',bar:'الشريط العلوي',title:'العنوان الرئيسي',text:'النص التعريفي',
  currency:'العملة',shipping:'رسوم الشحن',free:'شحن مجاني من مبلغ',phone:'رقم التواصل'};
const nums=['shipping','free'];

$('#settings').innerHTML=Object.entries(labels).map(([k,l])=>
  `<label>${l}<input name="${k}" type="${nums.includes(k)?'number':'text'}" value="${esc(S[k])}"></label>`).join('')+'<button>حفظ المحتوى</button>';
$('#settings').onsubmit=e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(e.target));
  nums.forEach(k=>data[k]=+data[k]);
  if(DB.set('settings',data))alert('تم الحفظ');
};
// تصغير الصورة قبل حفظها
async function shrink(file){
  const img=await createImageBitmap(file), k=Math.min(1,700/img.width);
  const c=document.createElement('canvas');
  c.width=img.width*k;c.height=img.height*k;
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',.8);
}
F.onsubmit=async e=>{
  e.preventDefault();
  const {file,...p}=Object.fromEntries(new FormData(F));
  const old=products.find(x=>x.id===p.id);
  p.id=p.id||Date.now().toString();
  p.price=+p.price;p.stock=+p.stock;
  p.img=file.size?await shrink(file):(old?.img||'');
  const next=old?products.map(x=>x.id===p.id?p:x):[p,...products];
  if(!DB.set('products',next))return;
  products=next;F.reset();F.elements.id.value='';render();
};
function render(){
  $('#list').innerHTML=products.map(p=>`<div class="row">
    <span>${esc(p.name)} | ${p.price} | الكمية: ${p.stock}</span>
    <span><button class="ghost" data-edit="${esc(p.id)}">تعديل</button>
    <button data-del="${esc(p.id)}">حذف</button></span></div>`).join('');
  $('#orders').innerHTML=orders.map(o=>`<div class="box">
    <b>طلب ${esc(o.id)}</b> (${esc(o.date)})<br>
    ${esc(o.name)}، ${esc(o.phone)}<br>${esc(o.city)}، ${esc(o.address)}<br>
    ${o.items.map(esc).join('، ')}<div class="price">${o.total} ${esc(S.currency)}</div>
    <select data-status="${esc(o.id)}">${['جديد','قيد التجهيز','تم الشحن','تم التسليم','ملغي']
      .map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></div>`).join('')||'<p>لا توجد طلبات بعد.</p>';
}
document.addEventListener('click',e=>{
  const {edit,del}=e.target.dataset;
  if(edit){
    const p=products.find(x=>x.id===edit);
    ['id','name','cat','price','stock','desc'].forEach(k=>F.elements[k].value=p[k]);
    F.scrollIntoView({behavior:'smooth'});
  }
  if(del&&confirm('حذف هذا المنتج؟')){
    products=products.filter(x=>x.id!==del);DB.set('products',products);render();
  }
});
document.addEventListener('change',e=>{
  const id=e.target.dataset.status;
  if(id){orders.find(o=>o.id===id).status=e.target.value;DB.set('orders',orders)}
});
render();