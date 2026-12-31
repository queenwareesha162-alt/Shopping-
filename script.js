const products = [
 {id:1,name:"Everyday Tote Bag",category:"Fashion",price:2490,desc:"A simple carry-everywhere favourite",emoji:"👜",bg:"#eee3d8",tag:"BESTSELLER"},
 {id:2,name:"Classic Wrist Watch",category:"Fashion",price:3890,desc:"A timeless finishing touch",emoji:"⌚",bg:"#e2e8e6",tag:"POPULAR"},
 {id:3,name:"Wireless Headphones",category:"Electronics",price:5490,desc:"Made for your everyday soundtrack",emoji:"🎧",bg:"#e3e5ed",tag:"TRENDING"},
 {id:4,name:"Smart Desk Speaker",category:"Electronics",price:4290,desc:"Big sound, compact design",emoji:"🔊",bg:"#e8e3da",tag:"NEW"},
 {id:5,name:"Self-Care Gift Set",category:"Beauty",price:2990,desc:"A little time just for you",emoji:"🧴",bg:"#f0e2e5",tag:"LOVED"},
 {id:6,name:"Daily Glow Essentials",category:"Beauty",price:2190,desc:"Your simple beauty routine",emoji:"🧖",bg:"#e9e2ed",tag:"POPULAR"},
 {id:7,name:"Ceramic Coffee Mug",category:"Home",price:1290,desc:"Make slow mornings special",emoji:"☕",bg:"#e8e4d9",tag:"FAVOURITE"},
 {id:8,name:"Decorative Table Plant",category:"Home",price:1790,desc:"A fresh touch for your space",emoji:"🪴",bg:"#dfe9dc",tag:"NEW"}
];
let cart = [];
let activeFilter = "All";
const grid = document.getElementById("productGrid");
const money = n => "Rs. " + n.toLocaleString("en-PK");
function renderProducts(){
 const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
 const list = products.filter(p => (activeFilter==="All" || p.category===activeFilter) && (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
 grid.innerHTML = list.length ? list.map(p=>`<article class="product-card"><div class="product-visual" style="background:${p.bg}"><span class="tag">${p.tag}</span><span class="emoji" aria-hidden="true">${p.emoji}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div></div></article>`).join("") : '<p>No products found. Try another search.</p>';
}
function updateCart(){
 document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
 const area=document.getElementById("cartItems");
 area.innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div><strong>${x.name}</strong><small>${x.qty} × ${money(x.price)}</small></div><button class="remove-btn" data-remove="${x.id}">Remove</button></div>`).join(""):'<p class="empty-cart">Your bag is waiting for something lovely.</p>';
}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","true")}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const old=cart.find(x=>x.id===p.id);old?old.qty++:cart.push({...p,qty:1});updateCart();toast("Added to your shopping bag")});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(x=>x.id!==Number(b.dataset.remove));updateCart()});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>toast(cart.length?"Demo checkout is not connected yet.":"Your bag is empty."));
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()}));
document.querySelectorAll(".category-tile").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts();document.getElementById("products").scrollIntoView({behavior:"smooth"})}));
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchPanel").classList.toggle("show");document.getElementById("searchInput").focus()});
document.getElementById("searchClose").addEventListener("click",()=>{document.getElementById("searchPanel").classList.remove("show");document.getElementById("searchInput").value="";renderProducts()});
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mobileNav").classList.toggle("show"));
document.querySelectorAll(".mobile-nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mobileNav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();updateCart();