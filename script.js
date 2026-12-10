<<<<<<< HEAD
"use strict";
(function(){
const WHATSAPP="917706028867";
const PAGE=12;

/* ---- DESIGN PHOTOS ----
   Each category lists its photos. To use your own photographs, put the image files in an
   "images" folder next to this page and add entries like "images/saree-01.jpg".
   Entries that are only an ID are sample photos loaded from Unsplash. */
const U=id=>"https://images.unsplash.com/photo-"+id+"?auto=format&fit=crop&w=360&h=480&q=60";
const DESIGNS={
"Saree": [
"1618901185975-d59f7091bcfe",
"1727430228383-aa1fb59db8bf",
"1769275061202-cf3ef67d7279",
"1679006831648-7c9ea12e5807",
"1617627143750-d86bc21e42bb",
"1610030469983-98e550d6193c",
"1769275061721-bb6439d24ebc",
"1641699862936-be9f49b1c38d",
"1610030469668-8e9f641aaf27",
"1609748340041-f5d61e061ebc",
"1761125135357-99cbe52a6271",
"1770838447151-05a876cdee3d",
"1739429942851-9083ee185d3d",
"1692992193981-d3d92fabd9cb",
"1572470176170-98fa8abcb741",
"1710967075806-327bc44da2cb",
"1693023656257-87c142566ad3",
"1610189012906-4c0aa9b9781e",
"1710967074923-2b3ebe6171c3",
"1628477116196-48afe0d209e0",
"1597897569252-9df44c7de0db",
"1742287724816-4a8a1cc7ad5c",
"1678705730064-a7ecbab4b3fb",
"1624214390234-2849d6a888c0",
"1619516388835-2b60acc4049e",
"1610047614301-13c63f00c032",
"1610047614256-023d7c028d0b",
"1610047520958-b42ebcd2f6cb",
"1610047881689-fc68ff7b2a89",
"1597983073540-684a10b15ab1",
"1615573678157-69c7fce87d54",
"1603124552830-30ee98dfe342",
"1706943262454-84ee74854346",
"1617633150878-7df1d12a9a57",
"1729146768775-3662af38016e"
],
"Lehenga": [
"1746372283841-dbb3838f9935",
"1767955694884-d4bf352c23c2",
"1759906760638-eeffcb471e53",
"1794893552686-6dcb717f20df",
"1601432093209-8af1fd74b054",
"1733937140732-2cc70a1d7017",
"1733937111165-36efb3ded769",
"1733937108021-d5db469f2216",
"1733937110329-7bfb323fc567",
"1737042026292-d17b925975eb",
"1756483488645-5973a1a92e33",
"1722627813009-f1169e6334bc",
"1707576618343-26a1b377ca7a",
"1707665231479-69e9fd2d4a7f",
"1662714802102-9825504458ca",
"1629118477133-b8b1499f2b8a",
"1610047614222-d33c39abfab2",
"1668371679302-a8ec781e876e",
"1571908599538-7e1e6e92b064",
"1612595391900-29390866733a",
"1574847872646-abff244bbd87",
"1602210901882-071c6b9e239d",
"1601571115502-83ca3095735b",
"1649930055986-ca57250a7fd4",
"1619715613791-89d35b51ff81"
],
"Salwar Suits": [
"1759840278381-bf7d5e332050",
"1790499401365-24d8268efe7f",
"1759840278862-ef629e9b0f64",
"1780504863283-3157e6d141e1",
"1776436817748-f8e10a7e75b0",
"1780247585190-343fbb738c67",
"1780247723311-2dae151784d1",
"1597983073750-16f5ded1321f",
"1583391733981-8b530b760347",
"1583391734039-1c611b6d9bd0",
"1708534419572-6e6614a53ca1",
"1708534246055-d7b149acb731",
"1708534246051-7f47b279e94b",
"1617310490327-7ccc880ca34a",
"1625798219420-ec6191ecdc84",
"1625798219422-9a3344939510",
"1706943262117-b35de4ba50b4",
"1632745994322-ac4f4bb36792"
],
"Anarkali & Indo-Western": [
"1571908599407-cdb918ed83bf",
"1610202631408-fa6ba0f39ca3",
"1610048869310-d889ff25c374",
"1616583936499-d4116e7e2e76",
"1759840278326-73f26ae8c5c7",
"1706943262500-491131a6877a",
"1706943262459-3ef6ce03305c",
"1479812627010-aa5bd9d173b1",
"1756483509254-3cc48a5a15b2",
"1571587289339-cb7da03fb5a6",
"1706943262473-fc393f495501",
"1745313452052-0e4e341f326c",
"1741847639057-b51a25d42892",
"1764928947261-f5687e0faa4a",
"1762777777819-4d9aa5529368",
"1768033976371-0e4ef195dfa2",
"1765529374927-052599af9c82",
"1767785829347-cc13bd969514",
"1779060052635-a8e6b6dc0366",
"1743750176861-d8e360c2e1ba",
"1687825496176-1f881ebb6697"
],
"Bridal": [
"1654764746225-e63f5e90facd",
"1610173827043-9db50e0d8ef9",
"1600685890506-593fdf55949b",
"1684868268327-7e5590bcfbd6",
"1631549424057-403e75d68e2f",
"1684868265714-fd2300637c23",
"1684868265715-03e19a3e0e00",
"1774814305054-3f411d69211a",
"1788156343796-ec36cf6d7694",
"1596181243306-e02a1897afb1",
"1631233999975-3d559f0526e1",
"1710090411619-69da74080191",
"1673347603300-2d3fedbeb199",
"1677691257363-eebd2abeafec",
"1740674570259-a47d713a2976",
"1721324807083-e9ddaa99310e",
"1737514996852-e5c32a8d5987",
"1677691257005-9d69ab23f485",
"1722952908681-944d47e45853",
"1677691257001-8bfd91e288ff",
"1737515024776-03fed700028b"
],
"Designer Gowns": [
"1568252542512-9fe8fe9c87bb",
"1760893107461-baee57948240",
"1623580674393-edf6eb7090f8",
"1568251188392-ae32f898cb3b",
"1765229277457-dd2f9f259f17",
"1765871421513-452fe03d15cc",
"1617258856138-402b60da4e2a",
"1765229277389-3a4a0de325c2",
"1746025241709-0fb2528687e2",
"1583039949165-96ee24b0d8de",
"1547697933-66bcb20f114a",
"1763959952596-1512ebea8eb1",
"1612336307429-8a898d10e223",
"1631234764568-996fab371596",
"1763336016192-c7b62602e993",
"1762740646316-57edde19a0c6",
"1763029803944-648ed8638219",
"1765229279946-f265fa703385",
"1765229278111-75e6f77ddfde",
"1765229288526-5ab32d61d73b",
"1765229279330-7f906ef241a5",
"1770460620287-1fb3b3e1a392",
"1765229279829-2d761e6cc816",
"1765229282509-0dab73ed6547"
],
"Party Wear": [
"1534534665817-8493579d3fde",
"1699729589505-d1791e32d925",
"1622079400125-5b6679552976",
"1729168114832-cf16cb0df2fa",
"1622080159549-11537bf939e6",
"1534534734151-83bc15801803",
"1622079401116-8317808352d9",
"1772615071677-6441340349fd",
"1579450887429-b86059844ac6",
"1784174135236-a745082ca52a",
"1664515226058-03952a19bd76",
"1653152707179-125e4e184a0b",
"1551113006-731674fbb3ff",
"1630888314374-48df708b48de",
"1556914249-863ba0ec162d",
"1594739033447-80ab21e24b4c"
],
"Western Dresses": [
"1496747611176-843222e1e57c",
"1726608870576-3cb08f5617b8",
"1502716119720-b23a93e5fe1b",
"1502868354157-ec2edd2a1651",
"1737188550207-df877c6392dc",
"1590343104492-972a3169bc98",
"1520026582657-4daf5bb60adb",
"1717337680237-157e89c64a22",
"1627489108809-143dbf921060",
"1597070009347-5c981f5d811d",
"1617277636244-096222054deb",
"1616415852242-2d061343d9a1",
"1582738509941-360b28c941ea",
"1659522761084-79196b64abe4",
"1718698156008-dfa76d43e6d8",
"1682183948920-16d882bd786d",
"1610048616025-11a3dcc9fd0b",
"1591221662157-6f62de5508eb",
"1763604996066-73160867c1fc",
"1783595468354-7f5543c947b9",
"1532675432006-329c6fed7045",
"1496217590455-aa63a8350eea",
"1542295669297-4d352b042bca"
],
"Casual Wear": [
"1475178626620-a4d074967452",
"1578693082747-50c396cacd81",
"1608370946545-7d93571b5593",
"1533825828907-94649041aa67",
"1598554747436-c9293d6a588f",
"1626879210826-c953d2dfa15f",
"1522593494131-af72c0413ee8",
"1619216910014-1fdb7a8e98e9",
"1578835187997-017d9952f020",
"1604422350799-99c9ef3ebc11",
"1717095896816-1b7e7ed0132f",
"1598978192227-08faca0eff3a",
"1613473350016-1fe047d6d360",
"1709701576123-8caf91ac5996",
"1746793945178-3a0cb6280fc1",
"1709701576157-a9a982aa1741",
"1658932447761-8a59cd02d201",
"1561052876-b9dc9f9b1556",
"1613552465135-e5bdaada10bc",
"1627117204847-ec306fe712bb"
],
"Office Wear": [
"1573497019940-1c28c88b4f3e",
"1781888681811-332968760c2a",
"1573496359142-b8d87734a5a2",
"1758518729466-827cd8293992",
"1614786269829-d24616faf56d",
"1616065297556-f05bc00c9a3e",
"1758691737605-69a0e78bd193",
"1573497019236-17f8177b81e8",
"1758518727888-ffa196002e59",
"1585240975858-7264fd020798",
"1604904612715-47bf9d9bc670",
"1582896911227-c966f6e7fb93",
"1637589267610-6c66fc2a086b",
"1696960190591-60d693f4d50d",
"1760543998147-117ae5649c5c",
"1584273143981-41c073dfe8f8",
"1677246791501-85875b1ab187",
"1601611900876-391151003440",
"1581065178047-8ee15951ede6",
"1588189408846-30ad110a0f4c",
"1751399566412-ad1194241c5c",
"1611432579402-7037e3e2c1e4",
"1529232356377-57971f020a94",
"1754315052701-0b98f6ba786b"
],
"Summer Collection": [
"1613966570650-add3cf83aa83",
"1609695813802-3c443be34359",
"1602303894456-398ce544d90b",
"1762154057377-cc9d3dd6900c",
"1700064990923-b1af57cf58db",
"1576572093163-83b5ad089423",
"1562137369-1a1a0bc66744",
"1562292817-58d294c3a7e3",
"1595570981046-dbbb4d2afe99",
"1625158244883-08c331ec9f4b",
"1611338687460-20881d00fe53",
"1495543950194-0d30125ba897",
"1786365424894-dabf4eb0d5e4",
"1763604996042-d5ac7b72ead4",
"1764037047975-0b6112a307e1",
"1513055911718-30fb8b9c0081"
]
};
const src=v=>/\//.test(v)?v:U(v);

const cats=Object.keys(DESIGNS);
const store={get(k){try{return sessionStorage.getItem(k)||localStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v);localStorage.setItem(k,v)}catch(e){}}};
const slug=c=>c.toLowerCase().replace(/[^a-z]+/g,"-");
const fromHash=()=>{const m=location.hash.match(/^#designs-([a-z-]+)/);return m&&cats.find(c=>slug(c)===m[1])};
let active=fromHash()||(cats.includes(store.get("wfs_tab"))?store.get("wfs_tab"):cats[0]),shown=PAGE,picked="";
if("scrollRestoration" in history)history.scrollRestoration="manual";
const tabs=document.getElementById("tabs"),grid=document.getElementById("gallery"),
      more=document.getElementById("more"),count=document.getElementById("count"),
      typeSel=document.getElementById("type");

cats.forEach(c=>{
  const b=document.createElement("button");b.className="tab"+(c===active?" on":"");b.textContent=c;b.setAttribute("role","tab");b.setAttribute("aria-selected",c===active);
  b.onclick=()=>{active=c;shown=PAGE;store.set("wfs_tab",c);store.set("wfs_shown",PAGE);try{history.replaceState(null,"","#designs-"+slug(c))}catch(e){}document.querySelectorAll(".tab").forEach(t=>{t.classList.toggle("on",t===b);t.setAttribute("aria-selected",t===b)});render()};
  tabs.appendChild(b);
});
["Saree","Lehenga","Salwar Suit","Anarkali / Indo-Western","Bridal Wear","Gown","Party Wear","Western Dress","Casual Wear","Office Wear","Summer Dress","Other"].forEach(t=>{const o=document.createElement("option");o.textContent=t;typeSel.appendChild(o)});

function mk(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function checkAll(){const imgs=grid.querySelectorAll("img");const bad=grid.querySelectorAll(".noimg").length;document.getElementById("imgnote").classList.toggle("hidden",!(imgs.length&&bad===imgs.length))}
function render(){
  const list=DESIGNS[active];
  count.textContent=list.length+" designs in "+active;
  grid.textContent="";
  list.slice(0,shown).forEach((v,i)=>{
    const n=String(i+1).padStart(2,"0");
    const el=mk("div","item"),ph=mk("div","ph"),img=document.createElement("img");
    img.alt=active+" design "+n;img.width=360;img.height=480;img.decoding="async";img.loading="eager";img.fetchPriority=i<8?"high":"auto"
    let tries=0;
    img.onerror=()=>{
      tries++;
      if(tries===1&&/^https:\/\/images\.unsplash\.com\//.test(img.src)){img.src=img.src.split("?")[0]+"?w=360&q=55";return}
      img.onerror=null;img.removeAttribute("src");ph.classList.add("noimg");checkAll();
    };
    img.src=src(v);
    ph.appendChild(img);
    const cap=mk("div","cap"),label=mk("span","",active+" "),num=mk("em","","No. "+n),btn=mk("button","","Enquire");
    btn.type="button";btn.onclick=()=>choose(active,n,v);
    label.appendChild(num);cap.append(label,btn);el.append(ph,cap);grid.appendChild(el);
  });
  more.classList.toggle("hidden",shown>=list.length);
  const nxt=list.slice(shown,shown+PAGE),warm=()=>nxt.forEach(v=>{const im=new Image();im.decoding="async";im.src=src(v)});
  (window.requestIdleCallback||setTimeout)(warm,1200);
}
more.onclick=()=>{shown+=PAGE;store.set("wfs_shown",shown);render()};

function choose(cat,n,v){
  const map={"Saree":"Saree","Lehenga":"Lehenga","Salwar Suits":"Salwar Suit","Anarkali & Indo-Western":"Anarkali / Indo-Western","Bridal":"Bridal Wear","Designer Gowns":"Gown","Party Wear":"Party Wear","Western Dresses":"Western Dress","Casual Wear":"Casual Wear","Office Wear":"Office Wear","Summer Collection":"Summer Dress"};
  if(map[cat])typeSel.value=map[cat];
  picked=cat+" design No. "+n;
  document.getElementById("picked").textContent="Selected: "+cat+" design No. "+n;
  document.getElementById("enquiry").scrollIntoView({behavior:"smooth"});
  document.getElementById("customer").focus({preventScroll:true});
}

const form=document.getElementById("enquiryForm");
const clean=(t,max)=>String(t).replace(/[\u0000-\u001f\u007f]+/g," ").replace(/\s+/g," ").trim().slice(0,max);
let sending=false;
form.addEventListener("submit",e=>{
  e.preventDefault();
  if(sending)return;
  const g=(id,max)=>clean(document.getElementById(id).value,max);
  const phoneDigits=g("phone",16).replace(/\D/g,"");
  if(phoneDigits.length<10||phoneDigits.length>13){alert("Please enter a valid mobile number.");return}
  if(!g("customer",60)||!typeSel.value){alert("Please enter your name and choose an outfit type.");return}
  const lines=["*New enquiry from website*","","Name: "+g("customer",60),"Mobile: "+g("phone",16),"Outfit: "+typeSel.value];
  if(g("occasion",60))lines.push("Occasion: "+g("occasion",60));
  if(picked)lines.push("Selected design: "+picked);
  if(g("details",500))lines.push("Details: "+g("details",500));
  sending=true;const sb=form.querySelector("button[type=submit]");sb.disabled=true;
  const a=document.createElement("a");
  a.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(lines.join("\n"));
  a.target="_blank";a.rel="noopener noreferrer";document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>{sending=false;sb.disabled=false},3000);
});
const saved=parseInt(store.get("wfs_shown"),10);
if(saved>PAGE&&fromHash()===undefined||saved>PAGE)shown=Math.min(saved,DESIGNS[active].length);
render();
requestAnimationFrame(()=>{
  let y=0;try{y=parseInt(sessionStorage.getItem("wfs_y"),10)}catch(e){}
  if(location.hash.indexOf("#designs-")===0&&!(y>0))document.getElementById("designs").scrollIntoView();
  else if(y>0)window.scrollTo(0,y);
});
let t;addEventListener("scroll",()=>{clearTimeout(t);t=setTimeout(()=>{try{sessionStorage.setItem("wfs_y",String(scrollY))}catch(e){}},150)},{passive:true});
})();
=======
/* =========================================================
   Savora - script.js
   Every image uses a chain of sources and ends with a
   built-in illustration, so nothing can ever show as broken.
   ========================================================= */

/* ---------- Data ---------- */
const MENU = [
  { id: 1, name: "Margherita Pizza", cat: "mains", price: 349, badge: "Bestseller",
    desc: "Wood-fired crust, fresh mozzarella, basil and San Marzano tomato.",
    emoji: "🍕", c1: "#ffd29d", c2: "#e63946",
    srcs: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
      "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=600"
    ] },
  { id: 2, name: "Classic Beef Burger", cat: "mains", price: 299, badge: "",
    desc: "Juicy patty, cheddar, caramelised onions and house sauce.",
    emoji: "🍔", c1: "#ffc971", c2: "#c1440e",
    srcs: [
      "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=600&q=80",
      "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=600"
    ] },
  { id: 3, name: "Creamy Alfredo Pasta", cat: "mains", price: 329, badge: "Chef's Pick",
    desc: "Fettuccine tossed in parmesan cream with garlic and herbs.",
    emoji: "🍝", c1: "#ffe3a3", c2: "#e09f3e",
    srcs: [
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80"
    ] },
  { id: 4, name: "Grilled Tandoori Skewers", cat: "starters", price: 259, badge: "Spicy",
    desc: "Smoky marinated chunks grilled to perfection with mint chutney.",
    emoji: "🍢", c1: "#ffb88c", c2: "#d62828",
    srcs: [
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
    ] },
  { id: 5, name: "Garden Fresh Salad", cat: "starters", price: 199, badge: "Vegan",
    desc: "Crisp greens, cherry tomatoes, avocado and citrus dressing.",
    emoji: "🥗", c1: "#c7f0a8", c2: "#2a9d8f",
    srcs: [
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600"
    ] },
  { id: 6, name: "Rainbow Power Bowl", cat: "starters", price: 279, badge: "Healthy",
    desc: "Quinoa, roasted veggies, chickpeas and tahini drizzle.",
    emoji: "🥙", c1: "#ffe08a", c2: "#52b788",
    srcs: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
    ] },
  { id: 7, name: "Fluffy Berry Pancakes", cat: "breakfast", price: 229, badge: "",
    desc: "Stack of pancakes with fresh berries and maple syrup.",
    emoji: "🥞", c1: "#ffe3b3", c2: "#b5651d",
    srcs: [
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
      "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600"
    ] },
  { id: 8, name: "Avocado Egg Toast", cat: "breakfast", price: 219, badge: "New",
    desc: "Sourdough, smashed avocado, poached egg and chilli flakes.",
    emoji: "🥑", c1: "#d9f2b4", c2: "#6a994e",
    srcs: [
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80"
    ] },
  { id: 9, name: "Molten Chocolate Cake", cat: "desserts", price: 189, badge: "Must Try",
    desc: "Warm gooey centre served with vanilla bean ice cream.",
    emoji: "🍫", c1: "#c08552", c2: "#4b2e1e",
    srcs: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
      "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600"
    ] },
  { id: 10, name: "Artisan Ice Cream", cat: "desserts", price: 149, badge: "",
    desc: "Three scoops of small-batch gelato in seasonal flavours.",
    emoji: "🍨", c1: "#ffd6e8", c2: "#e879a8",
    srcs: [
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"
    ] }
];

/* ---------- Helpers ---------- */
const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => "₹" + n.toLocaleString("en-IN");
const safeGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const safeSet = (k, v) => { try { localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v)); } catch {} };

/* =========================================================
   BULLETPROOF IMAGE LOADER
   ========================================================= */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));

/* Built-in illustration: always works, no network needed */
function makeFallback(emoji, label, c1, c2) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
      </linearGradient></defs>
      <rect width="800" height="800" fill="url(#g)"/>
      <circle cx="400" cy="350" r="250" fill="rgba(255,255,255,0.22)"/>
      <circle cx="400" cy="350" r="190" fill="rgba(255,255,255,0.18)"/>
      <text x="400" y="360" font-size="240" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="400" y="700" font-size="46" font-family="Georgia, serif" font-style="italic"
            fill="#ffffff" text-anchor="middle">${esc(label)}</text>
    </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const resolvedSrc = {};          // remembers which source worked for each image key
const LOAD_TIMEOUT = 10000;      // ms to wait before trying the next source

/* Tries each source in order; last one is the built-in illustration */
function hydrate(img) {
  if (img.dataset.hydrated === "1") return;
  img.dataset.hydrated = "1";

  const list = (img.dataset.srcs || "").split("|").map(s => s.trim()).filter(Boolean);
  list.push(makeFallback(
    img.dataset.emoji || "🍽️",
    img.dataset.label || img.alt || "",
    img.dataset.c1 || "#ffb88c",
    img.dataset.c2 || "#ff6b35"
  ));

  let i = -1, timer = null, done = false;

  const next = () => {
    clearTimeout(timer);
    if (done) return;
    i++;
    if (i >= list.length) return;
    img.src = list[i];
    if (i < list.length - 1) timer = setTimeout(next, LOAD_TIMEOUT);
  };

  img.addEventListener("load", () => {
    clearTimeout(timer);
    done = true;
    if (img.dataset.key) resolvedSrc[img.dataset.key] = img.currentSrc || img.src;
  });
  img.addEventListener("error", next);

  next();
}

function hydrateAll(root = document) {
  $$("img[data-srcs]", root).forEach(hydrate);
}

/* Builds an <img> tag string for a menu item */
function menuImgTag(m, extraClass = "") {
  const first = resolvedSrc["m" + m.id];
  const sources = (first ? [first, ...m.srcs.filter(s => s !== first)] : m.srcs).join("|");
  return `<img class="${extraClass}" alt="${esc(m.name)}" referrerpolicy="no-referrer"
    data-key="m${m.id}" data-srcs="${sources}"
    data-emoji="${m.emoji}" data-label="${esc(m.name)}" data-c1="${m.c1}" data-c2="${m.c2}" />`;
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Menu rendering ---------- */
function renderMenu(filter = "all") {
  const grid = $("#menuGrid");
  const items = filter === "all" ? MENU : MENU.filter(i => i.cat === filter);
  grid.innerHTML = items.map((i, idx) => `
    <article class="card" style="animation-delay:${idx * 70}ms">
      <div class="card-img">
        ${menuImgTag(i)}
        ${i.badge ? `<span class="badge">${i.badge}</span>` : ""}
      </div>
      <div class="card-body">
        <h3>${i.name}</h3>
        <p>${i.desc}</p>
        <div class="card-foot">
          <span class="price">${money(i.price)}</span>
          <button class="add-btn" data-id="${i.id}">+ Add</button>
        </div>
      </div>
    </article>`).join("");
  hydrateAll(grid);
}

$("#filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  $$(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderMenu(btn.dataset.filter);
});

$("#menuGrid").addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  addToCart(+btn.dataset.id);
});

/* ---------- Cart ---------- */
let cart = safeGet("savora-cart", []).filter(c => MENU.some(m => m.id === c.id));
const saveCart = () => safeSet("savora-cart", cart);

function addToCart(id) {
  const found = cart.find(c => c.id === id);
  found ? found.qty++ : cart.push({ id, qty: 1 });
  saveCart(); renderCart();
  toast(`${MENU.find(m => m.id === id).name} added 🎉`);
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  saveCart(); renderCart();
}

function renderCart() {
  const box = $("#drawerItems");
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const total = cart.reduce((s, c) => s + c.qty * MENU.find(m => m.id === c.id).price, 0);

  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = money(total);

  if (!cart.length) {
    box.innerHTML = `<p class="empty">Your order is empty 🍽️<br/>Add something tasty!</p>`;
    return;
  }
  box.innerHTML = cart.map(c => {
    const m = MENU.find(x => x.id === c.id);
    return `
      <div class="item">
        ${menuImgTag(m)}
        <div class="item-info"><h4>${m.name}</h4><span>${money(m.price * c.qty)}</span></div>
        <div class="qty">
          <button data-act="dec" data-id="${m.id}" aria-label="Decrease">−</button>
          <b>${c.qty}</b>
          <button data-act="inc" data-id="${m.id}" aria-label="Increase">+</button>
        </div>
      </div>`;
  }).join("");
  hydrateAll(box);
}

$("#drawerItems").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  changeQty(+b.dataset.id, b.dataset.act === "inc" ? 1 : -1);
});

const drawer = $("#drawer"), overlay = $("#overlay");
function toggleDrawer(open) {
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
  document.body.classList.toggle("no-scroll", open);
}
$("#cartBtn").addEventListener("click", () => toggleDrawer(true));
$("#closeDrawer").addEventListener("click", () => toggleDrawer(false));
overlay.addEventListener("click", () => toggleDrawer(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") toggleDrawer(false); });

$("#checkout").addEventListener("click", () => {
  if (!cart.length) return toast("Your order is empty!");
  cart = []; saveCart(); renderCart(); toggleDrawer(false);
  toast("Order placed! Your food is on the way 🚴");
});

/* ---------- Header, nav, scroll ---------- */
const header = $("#header"), toTop = $("#toTop");
const sections = $$("section[id]");
const links = $$(".nav-links a");

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 30);
  toTop.classList.toggle("show", y > 600);

  let current = "home";
  sections.forEach(s => { if (y >= s.offsetTop - 140) current = s.id; });
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const hamburger = $("#hamburger"), navLinks = $("#navLinks");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
links.forEach(a => a.addEventListener("click", () => {
  hamburger.classList.remove("open");
  navLinks.classList.remove("open");
}));

/* ---------- Dark mode ---------- */
const themeBtn = $("#themeToggle");
function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  safeSet("savora-theme", t);
}
let savedTheme = null;
try { savedTheme = localStorage.getItem("savora-theme"); } catch {}
setTheme(savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () =>
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));

/* ---------- Scroll reveal ---------- */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => io.observe(el));
} else {
  $$(".reveal").forEach(el => el.classList.add("visible"));
}

/* ---------- Animated counters ---------- */
function runCounter(el) {
  const target = +el.dataset.count;
  const t0 = performance.now(), dur = 1800;
  (function tick(now) {
    const p = Math.min((now - t0) / dur, 1);
    el.textContent = Math.floor(p * target).toLocaleString("en-IN") + (p === 1 ? "+" : "");
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}
if ("IntersectionObserver" in window) {
  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      runCounter(en.target);
      counterIO.unobserve(en.target);
    });
  }, { threshold: 0.5 });
  $$("[data-count]").forEach(el => counterIO.observe(el));
} else {
  $$("[data-count]").forEach(runCounter);
}

/* ---------- Testimonial slider ---------- */
const slides = $("#slides"), dotsBox = $("#dots");
const slideCount = $$(".slide").length;
let slideIdx = 0, slideTimer;

dotsBox.innerHTML = Array.from({ length: slideCount }, (_, i) =>
  `<button class="dot" data-i="${i}" aria-label="Slide ${i + 1}"></button>`).join("");

function goTo(i) {
  slideIdx = (i + slideCount) % slideCount;
  slides.style.transform = `translateX(-${slideIdx * 100}%)`;
  $$(".dot").forEach((d, k) => d.classList.toggle("active", k === slideIdx));
}
function autoPlay() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => goTo(slideIdx + 1), 5000);
}
dotsBox.addEventListener("click", e => {
  const d = e.target.closest(".dot");
  if (d) { goTo(+d.dataset.i); autoPlay(); }
});
goTo(0); autoPlay();

/* ---------- Reservation form ---------- */
const dateInput = $("#date");
(function setMinDate() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  dateInput.min = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // local date
})();

$("#reserveForm").addEventListener("submit", e => {
  e.preventDefault();
  const msg = $("#formMsg");
  const name = $("#name"), phone = $("#phone"), guests = $("#guests");
  let ok = true;

  [name, phone, dateInput, guests].forEach(f => f.parentElement.classList.remove("error"));

  if (name.value.trim().length < 2) { name.parentElement.classList.add("error"); ok = false; }
  if (!/^[0-9+\-\s]{8,15}$/.test(phone.value.trim())) { phone.parentElement.classList.add("error"); ok = false; }
  if (!dateInput.value || dateInput.value < dateInput.min) { dateInput.parentElement.classList.add("error"); ok = false; }
  if (!guests.value) { guests.parentElement.classList.add("error"); ok = false; }

  if (!ok) {
    msg.className = "form-msg err";
    msg.textContent = "Please fill in all required fields correctly.";
    return;
  }
  msg.className = "form-msg ok";
  msg.textContent = `Thank you, ${name.value.trim()}! Your table is reserved 🎉`;
  e.target.reset();
  toast("Reservation confirmed ✅");
});

/* ---------- Newsletter ---------- */
$("#newsForm").addEventListener("submit", e => {
  e.preventDefault();
  e.target.reset();
  toast("Subscribed! Welcome to the family 💌");
});

/* ---------- Init ---------- */
$("#year").textContent = new Date().getFullYear();
hydrateAll();   // hero + about images
renderMenu();   // menu images
renderCart();   // cart images
>>>>>>> c5884f338f4a75c8ecdb34204292337399500b8d
