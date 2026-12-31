const S=DB.get('settings');
let products=DB.get('products'), cart={}, cat='الكل';
try{cart=JSON.parse(localStorage.getItem('shop_cart'))||{}}catch(e){}
const money=n=>`${n.toLocaleString('ar-EG')} ${esc(S.currency)}`;
const find=id=>products.find(p=>p.id===id);

document.title=S.name;
$('#bar').textContent=S.bar;
$('#brand').textContent=S.name;
$('#title').textContent=S.title;
$('#text').textContent=S.text;
$('#foot').textContent=S.name+(S.phone?' | للتواصل: '+S.phone:'');

function render(){
  const cats=['الكل',...new Set(products.map(p=>p.cat))];
  $('#cats').innerHTML=cats.map(c=>`<button class="ghost ${c===cat?'on':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  const q=$('#q').value.trim(), dir=+$('#sort').value;
  let list=products.filter(p=>(cat==='الكل'||p.cat===cat)&&(p.name+p.desc).includes(q));
  if(dir)list.sort((a,b)=>(a.price-b.price)*dir);
  $('#grid').innerHTML=list.map(p=>`<article class="card">
    <div class="pic" data-view="${esc(p.id)}">${pic(p)}</div>
    <h3>${esc(p.name)}</h3><div class="price">${money(p.price)}</div>
    <button data-add="${esc(p.id)}" ${p.stock<1?'disabled':''}>${p.stock<1?'نفدت الكمية':'أضف للسلة'}</button>
  </article>`).join('')||'<p>لا توجد نتائج، جرّب كلمة أخرى.</p>';
}
function saveCart(){
  for(const id in cart){
    const p=find(id);
    if(!p||p.stock<1||cart[id]<1)delete cart[id];
    else cart[id]=Math.min(cart[id],p.stock);
  }
  DB.set('cart',cart);
  $('#count').textContent=Object.values(cart).reduce((a,b)=>a+b,0);
}
function totals(){
  const sub=Object.entries(cart).reduce((t,[id,n])=>t+find(id).price*n,0);
  const ship=sub>=S.free?0:S.shipping;
  return {sub,ship,total:sub+ship};
}
function open(html){
  $('#dlg').innerHTML=`<button class="ghost" data-close>إغلاق</button>${html}`;
  if(!$('#dlg').open)$('#dlg').showModal();
}
function showCart(){
  const items=Object.entries(cart);
  if(!items.length)return open('<h2>السلة فارغة</h2><p>أضف عطراً لتبدأ طلبك.</p>');
  const t=totals();
  open(`<h2>سلتك</h2>${items.map(([id,n])=>`<div class="row"><b>${esc(find(id).name)}</b>
    <span><button class="ghost" data-qty="${esc(id)}" data-d="-1">−</button> ${n}
    <button class="ghost" data-qty="${esc(id)}" data-d="1">+</button></span></div>`).join('')}
    <div class="row">الشحن<span>${t.ship?money(t.ship):'مجاني'}</span></div>
    <div class="row price">الإجمالي<span>${money(t.total)}</span></div>
    <form class="stack" id="order">
      <input name="name" placeholder="الاسم الكامل" required>
      <input name="phone" type="tel" placeholder="رقم الجوال" pattern="[0-9+]{8,15}" required>
      <input name="city" placeholder="المدينة" required>
      <textarea name="address" placeholder="العنوان بالتفصيل" required></textarea>
      <button>تأكيد الطلب (الدفع عند الاستلام)</button>
    </form>`);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-cat],[data-add],[data-view],[data-qty],[data-close],#cartBtn');
  if(!el)return;
  const d=el.dataset;
  if(d.cat){cat=d.cat;render()}
  else if(d.add){cart[d.add]=(cart[d.add]||0)+1;saveCart();showCart()}
  else if(d.view){
    const p=find(d.view);
    open(`<div class="pic">${pic(p)}</div><h2>${esc(p.name)}</h2><p>${esc(p.desc)}</p>
    <div class="row"><span class="price">${money(p.price)}</span>
    <button data-add="${esc(p.id)}" ${p.stock<1?'disabled':''}>أضف للسلة</button></div>`);
  }
  else if(d.qty){cart[d.qty]+=+d.d;saveCart();showCart()}
  else if('close' in d)$('#dlg').close();
  else showCart();
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  products=DB.get('products');saveCart();
  if(!Object.keys(cart).length)return showCart();
  const order={...Object.fromEntries(new FormData(e.target)),id:Date.now().toString().slice(-8),
    date:new Date().toLocaleString('ar-EG'),status:'جديد',total:totals().total,
    items:Object.entries(cart).map(([id,n])=>`${find(id).name} × ${n}`)};
  if(!DB.set('orders',[order,...DB.get('orders')]))return;
  for(const id in cart)find(id).stock-=cart[id];
  DB.set('products',products);
  cart={};saveCart();render();
  open(`<h2>تم استلام طلبك</h2><p>رقم الطلب: ${order.id}. سنتواصل معك لتأكيد التوصيل.</p>`);
});
$('#q').oninput=$('#sort').onchange=render;
render();saveCart();