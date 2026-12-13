/* BiteBridge app logic: filtering, notes parsing, views, events */

/* ===== Diet & allergen rules (from ingredient tags) ===== */
const KW={pork:"pork",ham:"pork",bacon:"pork",beef:"beef",chicken:"chicken",lamb:"lamb",shrimp:"shellfish",crab:"shellfish",fish:"sea",egg:"egg",milk:"milk",cheese:"milk"};
const tags=it=>{const s=new Set();it.ing.forEach(i=>{if(ING[i])ING[i].forEach(t=>s.add(t));else Object.keys(KW).forEach(k=>{if(new RegExp("\\b"+k).test(i))s.add(KW[k])})});return s};
const LAND=["pork","beef","lamb","chicken"],SEA=["sea","shellfish"];
function fit(it,r,d){const t=tags(it),has=a=>a.some(x=>t.has(x));
 if(d==="all")return true;
 if(d==="vegan")return!has([...LAND,...SEA,"egg","milk","honey","gelatin","broth","blood"]);
 if(d==="ovo")return!has([...LAND,...SEA,"gelatin","broth","blood"]);
 if(d==="pesc")return!has([...LAND,"gelatin","blood"]);
 if(d==="halal"){if(has(["pork","blood","alcohol","gelatin"]))return false;if(has(["beef","lamb","chicken"])&&!r.halal)return false;return true;}}
const algOf=it=>{const t=tags(it);return ALG.filter(a=>t.has(a.id))};
const heat=it=>{const n=(it.en.match(/\u{1F336}/gu)||[]).length;return Math.max(n,it.ing.some(i=>/chili|sichuan pepper|kimchi/.test(i))?1:0)};

/* ===== Notes understanding: ingredients · budget · distance ===== */
function parseNote(raw){
 let t=" "+(raw||"").toLowerCase().replace(/[，。、；]/g,",")+" ";const o={budget:null,walk:null,avoid:[],unknown:[]};
 let m=t.match(/(\d{1,2})\s*(?:-|\s)?(?:min|mins|minute|minutes)\b/);
 if(m){o.walk=+m[1];t=t.replace(m[0]," ")}
 else if(/\b(on|in|inside) campus\b/.test(t))o.walk=2;
 else if(/\b(nearby|close by|close to campus|near)\b/.test(t))o.walk=5;
 m=t.match(/(?:nt\$|ntd|\$)\s*(\d{2,4})|(\d{2,4})\s*(?:nt\b|ntd|元|dollars|bucks)|(?:under|below|less than|max|budget|cheaper than|within)\s*(\d{2,4})/);
 if(m)o.budget=+(m[1]||m[2]||m[3]);
 const re=/\b(?:no|without|avoid|hold the|allergic to|don'?t (?:eat|want|add|like)|not)\s+([a-z][a-z ]*?)(?=\s*(?:[,.;!·/]|\bplease\b|\bunder\b|\bwithin\b|\bbelow\b|$))/g;
 let x;const seen=new Set();
 while((x=re.exec(t))){x[1].split(/\s*(?:\band\b|\bor\b|&)\s*/).forEach(w=>{w=w.replace(/^(no|without|avoid|not|also)\s+/,"").replace(/\b(any|the|too|much|food|please)\b/g,"").trim();if(!w||w.length>20||seen.has(w))return;seen.add(w);
   if(w==="spicy"||w==="spice")w="chili";
   o.avoid.push({w,zh:ZH[w]||null,tags:KTAG[w]||[]})})}
 return o}
function avoidHits(it,o){if(!o.avoid.length)return[];const t=tags(it);
 return o.avoid.filter(a=>a.tags.some(g=>t.has(g))||it.ing.some(i=>i.includes(a.w)||i.includes(a.w.replace(/s$/,""))))}
const price=it=>{const n=+((it.pr.match(/\d+/)||[0])[0]);return it.u==="一顆"?n*10:n};
function undHTML(P){const o=parseNote(P.note);if(!P.note.trim())return `Understands: ingredients to avoid · budget · walking distance`;
 const k=[];o.avoid.forEach(a=>k.push(`<span class="k x">🚫 ${esc(a.w)}${a.zh?" "+a.zh:""}</span>`));
 if(o.budget)k.push(`<span class="k">💰 ≤ NT$${o.budget}</span>`);if(o.walk)k.push(`<span class="k">🚶 ≤ ${o.walk} min</span>`);
 return k.length?"We understood: "+k.join(""):`<span class="k q">Try “no egg”, “under NT$100” or “within 5 min”</span>`}

/* ===== State ===== */
const S={view:"pref",rid:null,tab:"all",mt:"menu",tr:{dir:"en",text:"",res:null,back:null,busy:false,err:""},feat:0,from:"list",
 protein:new Set(),cuisine:new Set(),spice:null,diet:new Set(),alg:new Set(),note:"",seed:0};
/* Personal profile: saved on this device */
const PROF={name:"",protein:new Set(),cuisine:new Set(),spice:null,diet:new Set(),alg:new Set(),note:""};
try{const j=JSON.parse(localStorage.getItem("bb_profile")||"null");if(j){PROF.name=j.name||"";PROF.spice=j.spice||null;PROF.note=j.note||"";["protein","cuisine","diet","alg"].forEach(k=>PROF[k]=new Set(j[k]||[]))}}catch(e){}
/* Auto-restore saved Allergies & restrictions into the current session on startup */
S.diet=new Set(PROF.diet);
S.alg=new Set(PROF.alg);

function saveProf(){try{localStorage.setItem("bb_profile",JSON.stringify({name:PROF.name,spice:PROF.spice,note:PROF.note,protein:[...PROF.protein],cuisine:[...PROF.cuisine],diet:[...PROF.diet],alg:[...PROF.alg]}))}catch(e){}}
function loadProfInto(){["protein","cuisine","diet","alg"].forEach(k=>S[k]=new Set(PROF[k]));S.spice=PROF.spice;S.note=PROF.note}
const PROTEIN={"Pork":"pork","Beef":"beef","Chicken":"chicken","Seafood":"seafood","Vegetarian":"veg"};
const CUISINE=["Taiwanese","Japanese","Hot pot","Korean","Western"];

/* ===== Helpers ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const all=r=>r.cats.flatMap(c=>c.items);
const rest=id=>R.find(r=>r.id===id);
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("show"),1600)}
function speak(z){try{if(!("speechSynthesis"in window))throw 0;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(z);u.lang="zh-TW";u.rate=.85;
 const v=speechSynthesis.getVoices();const m=v.find(x=>/zh[-_]TW/i.test(x.lang))||v.find(x=>/^zh/i.test(x.lang));if(m)u.voice=m;speechSynthesis.speak(u);toast("🔊 Playing in Mandarin")}catch(e){toast("Audio not supported — show the card instead")}}
const play='<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>';
function protOk(it,P=S){if(!P.protein.size)return true;const t=tags(it);if(![...LAND,...SEA].some(x=>t.has(x)))return true;
 return [...P.protein].some(p=>{const k=PROTEIN[p];if(k==="veg")return fit(it,null,"ovo");if(k==="seafood")return t.has("sea")||t.has("shellfish");return t.has(k)})}
function safe(it,r,P=S){if(P.spice==="Not spicy"&&heat(it)>0)return false;if(P.spice==="A little"&&heat(it)>1)return false;if([...P.alg].some(a=>tags(it).has(a)))return false;const o=parseNote(P.note);if(avoidHits(it,o).length)return false;if(o.budget&&price(it)>o.budget)return false;return [...P.diet].every(d=>fit(it,r,d))}
function matches(r,P=S){if(P.cuisine.size&&!P.cuisine.has(r.cuisine))return[];const o=parseNote(P.note);if(o.walk&&r.walk>o.walk)return[];return all(r).filter(it=>safe(it,r,P)&&protOk(it,P))}
function sign(r,h){return `<div class="board" style="background:${r.sign.bg};color:${r.sign.fg}"><b class="zh">${r.zh}</b><small>${r.sub}</small></div>`}
function prog(n){$("#prog").innerHTML=[1,2,3,4].map(i=>`<s class="${i===n?"on":""}"></s>`).join("")+`&nbsp;${n}/4`}

/* ===== Shared preference form (Lunch page + Profile page) ===== */
function prefForm(P,o){
 const iChip=(x,key,cls)=>`<button class="ichip ${cls} ${P[key].has(x.id)?"on":""}" data-o="${o}" data-tog="${key}" data-v="${x.id}"><span class="ic" style="background:${x.bg}">${x.icon}</span>${x.name}</button>`;
 return `<div class="half">Food preferences</div>
 <div class="grp"><div class="gh"><b>Protein</b><small>Pick any</small></div><div class="chips">${Object.keys(PROTEIN).map(p=>`<button class="chip ${P.protein.has(p)?"on":""}" data-o="${o}" data-tog="protein" data-v="${p}">${p}</button>`).join("")}</div></div>
 <div class="grp"><div class="gh"><b>Cuisine</b><small>Pick any</small></div><div class="chips">${CUISINE.map(p=>`<button class="chip ${P.cuisine.has(p)?"on":""}" data-o="${o}" data-tog="cuisine" data-v="${p}">${p}</button>`).join("")}</div></div>
 <div class="grp"><div class="gh"><b>Spice level</b><small>Choose one</small></div><div class="chips">${["Not spicy","A little","Spicy","Either is fine"].map(p=>`<button class="chip ${P.spice===p?"on":""}" data-o="${o}" data-spice="${p}">${p}</button>`).join("")}</div></div>
 <div class="half">Allergies & restrictions</div>
 <div class="grp"><div class="gh"><b>Diet / religion</b><small>Same icons as the menu tabs</small></div><div class="irow">${DIET.slice(1).map(d=>iChip(d,"diet","")).join("")}</div></div>
 <div class="grp"><div class="gh"><b>Allergens</b><small>Marked under every dish</small></div><div class="irow">${ALG.map(a=>iChip(a,"alg","al")).join("")}</div></div>
 <div class="grp"><div class="gh"><b>Notes</b><small>Optional</small></div><textarea class="note" data-o="${o}" placeholder="e.g. No cilantro and no egg · Under NT$100 · Within 5 min walk">${esc(P.note)}</textarea><div class="und" id="und-${o}">${undHTML(P)}</div></div>`}

/* ===== 1. Preferences ===== */
function vPref(){
 return `<div class="eyebrow">A few picks, a lunch that feels like you</div>
 <h1>What sounds good today?</h1>
 <button class="idea" data-act="today"><span class="e">🎲</span><span><b>No idea today? Pick for me</b><small>Uses ${PROF.name?esc(PROF.name)+"'s":"your"} saved profile</small></span><span class="arr">→</span></button>
 <div class="hero"><svg viewBox="0 0 350 150" preserveAspectRatio="xMidYMid slice">
  <rect width="350" height="150" fill="#9AA3A0"/><path d="M0 150L60 0h60L80 150z" fill="#B5BCB8"/><path d="M0 0h350v18H0z" fill="#3B3B3B"/><path d="M0 0h20l-8 18H-8zM40 0h20l-8 18H32zM80 0h20l-8 18H72zM120 0h20l-8 18h-20zM160 0h20l-8 18h-20z" fill="#F2D15A"/>
  <circle cx="320" cy="40" r="70" fill="#7DAA5C"/><circle cx="290" cy="20" r="40" fill="#8DBB6A"/>
  <g stroke="#3A2E28" stroke-width="2" stroke-linejoin="round">
   <path d="M256 108C240 99 220 100 210 108C202 115 202 136 210 143C220 150 240 150 256 144" fill="#F3E6D8"/>
   <path d="M252 108H352V144H252z" fill="#F3E6D8" stroke="none"/><path d="M255 108H320M255 144H320" fill="none"/>
   <path d="M210 117h11M208 126h13M210 135h11" fill="none" stroke-linecap="round"/><path d="M243 102c-7-6-20-7-29 1" fill="none" stroke-linecap="round"/>
   <path d="M318 100H352V150H318z" fill="#5E7F9E"/><path d="M318 100v50" stroke-width="2.4"/>
   <rect x="262" y="103" width="18" height="44" rx="3" fill="#6B4A33"/><circle cx="271" cy="125" r="13" fill="#fff" stroke-width="2.4"/><rect x="269" y="108" width="4" height="4" fill="#C9C2B4" stroke-width="1.2"/>
   <path d="M271 125v-8M271 125h6" stroke="#C96A3B" stroke-width="2" stroke-linecap="round"/></g>
  <g transform="rotate(-18 125 85)"><path d="M100 40h56l-7 88h-42z" fill="#F0A54A" fill-opacity=".85" stroke="#3A2E28" stroke-width="2.4"/><path d="M98 40h60" stroke="#3A2E28" stroke-width="3"/><rect x="132" y="2" width="7" height="48" fill="#C96A3B" stroke="#3A2E28" stroke-width="2"/>
   <circle cx="114" cy="112" r="5" fill="#3A2213"/><circle cx="126" cy="117" r="5" fill="#3A2213"/><circle cx="139" cy="111" r="5" fill="#3A2213"/><circle cx="120" cy="103" r="5" fill="#3A2213"/><circle cx="134" cy="102" r="5" fill="#3A2213"/>
   <circle cx="128" cy="70" r="12" fill="#fff" stroke="#3A2E28" stroke-width="2"/><path d="M122 70h12" stroke="#C96A3B" stroke-width="3"/></g>
  <path d="M70 150c5-30 20-48 40-52l28 6c10 4 8 16-2 16l-16-2 4 32z" fill="#F3E6D8" stroke="#3A2E28" stroke-width="2"/></svg></div>

 ${prefForm(S,'cur')}
 <button class="cta" data-go="list">Find lunch <span>→</span></button>
 <p class="fine">Preferences guide suggestions, not dietary safety. Check ingredients with the restaurant.</p>`}

/* ===== 2. Shortlist + map ===== */
function vList(){
 const L=R.map(r=>({r,m:matches(r)})).filter(x=>x.m.length).sort((a,b)=>b.m.length-a.m.length);
 const ids=new Set(L.map(x=>x.r.id));
 const picked=[...S.protein,...S.cuisine,...[...S.diet].map(d=>DIET.find(x=>x.id===d).icon+" "+DIET.find(x=>x.id===d).name),...[...S.alg].map(a=>"No "+ALG.find(x=>x.id===a).name.toLowerCase())];
 const map=`<div class="map"><svg viewBox="0 0 350 205">
  <rect width="350" height="205" fill="#EEF0E6"/>
  <path d="M0 175C80 160 140 190 220 178S330 150 350 158V205H0z" fill="#CFE0EA"/><text x="300" y="190" font-size="8" fill="#6D8EA0" font-family="Inter">Jingmei River</text>
  <path d="M60 100h290v80H60z" fill="#DCE9CF"/><path d="M95 112h120v40H95z" fill="#C9DDB9"/>
  <text x="265" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#3D5E3A" font-family="Inter">NCCU 國立政治大學</text>
  <rect x="0" y="82" width="350" height="12" fill="#fff"/><text x="12" y="91" font-size="7.5" fill="#8A8F86" font-family="Inter">Zhinan Rd. Sec. 2 指南路二段</text>
  <rect x="190" y="0" width="10" height="100" fill="#fff"/><rect x="70" y="0" width="8" height="82" fill="#fff"/>
  <path d="M150 94v12" stroke="#3D5E3A" stroke-width="2"/><rect x="138" y="100" width="24" height="8" rx="2" fill="#3D5E3A"/><text x="150" y="106" text-anchor="middle" font-size="5.5" fill="#fff" font-family="Inter">GATE</text>
  ${R.map((r,i)=>ids.has(r.id)?`<g class="pin" data-pin="${r.id}"><path d="M${r.x} ${r.y}c-9 0-14-7-14-13a14 14 0 0 1 28 0c0 6-5 13-14 13z" transform="translate(0 -6)" fill="#3D5E3A" stroke="#fff" stroke-width="2"/><text x="${r.x}" y="${r.y-15}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="Inter">${L.findIndex(x=>x.r.id===r.id)+1}</text><rect x="${r.x+12}" y="${r.y-30}" width="${r.en.length*4.6+10}" height="14" rx="7" fill="#fff" stroke="#D5D2C7"/><text x="${r.x+17}" y="${r.y-20}" font-size="8" font-weight="600" fill="#1E2A1E" font-family="Inter">${r.en}</text></g>`:"").join("")}
  <circle cx="150" cy="120" r="0"/></svg></div>`;
 return `<button class="back" data-go="pref">← Edit preferences</button><div class="eyebrow">Your lunch shortlist</div><h1>Find your next favorite.</h1>
 <p class="sub">Tap a card to see its menu, tap the photo to open Google Maps.</p>
 <div class="picked">${picked.map(p=>`<span class="chip on">${esc(p)}</span>`).join("")}<button class="edit" data-go="pref">Edit</button></div>
 ${S.note.trim()?`<div class="und" style="margin:-4px 0 10px">📝 ${undHTML(S).replace("We understood: ","")}</div>`:""}
 ${window.initMap&&window.L&&window.L.map?'<div class="map" id="leafmap"></div>':map}
 ${L.length?L.map(({r,m},i)=>`<div class="rcard" id="rc-${r.id}">
   <a class="sign" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.q)}" target="_blank" rel="noopener" style="background:linear-gradient(#5b5f63,#2f3134)">${i===0?'<span class="match">✓ A match for your picks</span>':""}${sign(r)}<span class="gm">📍 Google Maps ↗</span></a>
   <button class="rb" data-r="${r.id}"><div><h3>${r.en}</h3><p>🚶 ${r.walk} min from NCCU · ${r.desc}</p><div class="tags">${r.tags}</div><p>${m.length} dish${m.length>1?"es":""} fit your picks</p></div><span class="go">Menu ›</span></button></div>`).join("")
 :`<div class="empty">No restaurant fits every pick.<br>Try removing a protein or cuisine.</div>`}`}

/* ===== 3. English menu ===== */
function itemCard(it,r,P){const hit=algOf(it).filter(a=>P.alg.has(a.id));const nd=[...P.diet].filter(x=>!fit(it,r,x)).map(x=>DIET.find(y=>y.id===x).name);
 const no=parseNote(P.note),av=avoidHits(it,no);
 const w=[hit.length?`Contains your allergen: ${hit.map(h=>h.name).join(", ")}`:"",nd.length?`Not ${nd.join(" / ")}`:"",av.length?`Has ${av.map(a=>a.w).join(", ")} (your note)`:"",no.budget&&price(it)>no.budget?`Over your NT$${no.budget} budget`:"",(P.spice==="Not spicy"&&heat(it)>0)||(P.spice==="A little"&&heat(it)>1)?"Too spicy for you":"",P.protein.size&&!protOk(it,P)?"Not one of your protein picks":""].filter(Boolean).join(" · ");
 return `<div class="item ${w?"flag":""}">${it.must?`<span class="must">必吃</span>`:""}<div class="photo" style="background:${it.bg}">${it.e}<span class="unit zh">${it.u}</span></div>
   <div class="it"><h4>${esc(it.en)}</h4><div class="cz"><span class="zh">${it.zh}</span> <i>(${it.py})</i></div>
   <div class="pr">${it.pr}, Ingredients:</div><div class="ing">${esc(it.ing.join(", "))}</div>${algRow(it,P)}${w?`<div class="yw">⚠ Doesn't fit you: ${esc(w)}</div>`:""}</div></div>`}
function algRow(it,P=S){const a=algOf(it);if(!a.length)return `<div class="algs"><span class="alg none">✓ No listed allergens</span></div>`;
 return `<div class="algs">${a.map(x=>`<span class="alg ${P.alg.has(x.id)?"hit":""}"><i>${x.icon}</i>${x.name}</span>`).join("")}</div>`}
function vMenu(){
 const r=rest(S.rid),d=DIET.find(x=>x.id===S.tab);
 let note="";
 if(S.tab!=="all")note=`<div class="dnote"><span>${d.icon}</span><span><b>${d.name}:</b> ${d.desc}</span></div>`;
 if(S.diet.has("halal")&&!r.halal)note+=`<div class="dnote warn"><span>⚠️</span><span><b>This store is not halal-certified.</b> Only dishes without pork, blood, alcohol or meat are listed; cookware may be shared with non-halal food.</span></div>`;
 const ok=new Set(matches(r)),must=S.mt==="must";
 const cats=r.cats.map(c=>({c:c.c,items:c.items.filter(it=>must?it.must:ok.has(it))})).filter(c=>c.items.length);
 const hid=must?[]:all(r).filter(it=>!ok.has(it));
const hidCats=r.cats.map(c=>({c:c.c,items:c.items.filter(it=>!ok.has(it))})).filter(c=>c.items.length);
const hidHTML=!hid.length?"":`<button class="ghostbtn" data-act="showhidden">${S.sh?"Hide":"Show"} ${hid.length} hidden dish${hid.length>1?"es":""}</button>`+(S.sh?`<div class="dnote warn"><span>⚠️</span><span>These dishes don't fit your picks. The reason is shown on each one.</span></div>`+hidCats.map(c=>`<div class="cat">${c.c}</div>${c.items.map(it=>itemCard(it,r,S)).join("")}`).join(""):"");
 const seg=`<div class="dtabs mtabs"><button class="dtab ${must?"":"on"}" data-mt="menu">🍽️ Menu for you</button><button class="dtab ${must?"on":""}" data-mt="must">🔥 Must eat</button></div>`;
 if(must)note=`<div class="dnote"><span>‼️</span><span><b>Must eat:</b> the dishes this shop is known for. Shown even if they don't fit your picks; check the warnings.</span></div>`;
 return `<button class="back" data-go="${S.from}">← ${S.from==="today"?"Today's picks":"All restaurants"}</button>
 <div class="mhead"><h1>${r.en}</h1><button class="helpdot" data-go="speak" aria-label="Audio help"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg></button></div>
 <div class="sign mbanner" style="background:linear-gradient(#5b5f63,#2f3134);border-radius:12px">${sign(r)}</div>
 <div class="avail">English Menu Available in Store: ✅</div>
 ${seg}<div class="mpanel">${note}
 ${cats.length?cats.map(c=>`<div class="cat">${c.c}</div>${c.items.map(it=>{
   return itemCard(it,r,S)}).join("")}`).join("")
  :must?`<div class="empty">Must-eat dishes for this shop are coming soon.</div>`:`<div class="empty">No dishes here fit your picks.<br>Try editing your preferences.</div>`}${hidHTML}</div>
 <p class="fine">Filters are a guide, not a guarantee. Always confirm ingredients and allergens with the restaurant.</p><div style="height:64px"></div>`}

/* ===== 4. Audio help ===== */
function notePhrase(){const o=parseNote(S.note);const a=o.avoid.filter(x=>x.zh);if(!a.length)return null;
 return {en:"Please don't add "+a.map(x=>x.w).join(" or ")+". Thank you!",zh:"請不要加"+a.map(x=>x.zh).join("、")+"，謝謝。",py:"from your notes"}}
/* Two-way translation: MyMemory (no key) + pinyin-pro for pinyin.
   Default English → Chinese; tap ⇄ to switch to Chinese → English for the clerk. */
const phr=i=>i===-2?S.tr.res:i===-1?notePhrase():PHR[i];
async function translate(){const t=S.tr.text.trim();if(!t){toast("Type something first");return}if(S.tr.busy)return;
 S.tr.busy=true;S.tr.err="";render(true);
 const toEn=S.tr.dir==="zh",pyOf=z=>{try{return window.pinyinPro?pinyinPro.pinyin(z):""}catch(e){return""}};
 try{const r=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(t)+"&langpair="+(toEn?"zh-TW|en":"en|zh-TW"));const j=await r.json();
  const out=j&&j.responseData&&j.responseData.translatedText;if(+j.responseStatus!==200||!out)throw 0;
  if(toEn)S.tr.back={zh:t,py:pyOf(t),en:out};
  else{S.tr.back=null;S.tr.res={en:t,zh:out,py:pyOf(out)||"(pinyin unavailable)"};S.feat=-2}}
 catch(e){S.tr.err="Couldn't translate right now. Check your connection, or use a phrase below."}
 S.tr.busy=false;render(true)}
function vSpeak(){const np=notePhrase(),tr=S.tr.res;const f=S.feat===-2&&tr?tr:S.feat===-1&&np?np:PHR[Math.max(0,S.feat)];
 return `${S.prev==="menu"&&S.rid?`<button class="back" data-go="menu">← Back to menu</button>`:""}<div class="eyebrow">A little language confidence</div><h1>Let's say it together.</h1>
 <p class="sub">Show a phrase to staff, or use the play control.</p>
 ${(()=>{const zhIn=S.tr.dir==="zh",a=zhIn?"中文":"English",b=zhIn?"English":"中文";return `<div class="trbox"><div class="gh"><b>Translator</b><div class="trdir"><span>${a}</span><button class="swap" data-act="swap" aria-label="Switch translation direction">⇄</button><span>${b}</span></div></div>
  <textarea id="trin" maxlength="200" placeholder="${zhIn?"請輸入中文，會翻譯成英文給客人看":"e.g. Can I have less rice, please?"}">${esc(S.tr.text)}</textarea>
  <button class="trbtn" data-act="translate" ${S.tr.busy?"disabled":""}>${S.tr.busy?(zhIn?"翻譯中…":"Translating…"):(zhIn?"翻譯成英文":"Translate to Chinese")}</button>`})()}
  ${S.tr.err?`<div class="trerr">${esc(S.tr.err)}</div>`:""}
  ${S.tr.back?`<div class="trback"><div class="lbl">中文 → English · machine-translated</div><div class="en">${esc(S.tr.back.en)}</div><div class="zh">${esc(S.tr.back.zh)}</div>${S.tr.back.py?`<div class="py">${esc(S.tr.back.py)}</div>`:""}</div>`:""}</div>
 <div class="feat"><div class="t">${S.feat===-2&&tr?`<div class="mt">Machine-translated · may not be perfect</div>`:""}<div class="en">${esc(f.en)}</div><div class="zhb zh">${esc(f.zh)}</div><div class="py">${esc(f.py)}</div><button class="show" data-act="show">Show full screen ⤢</button></div>
  <div class="pb"><button data-play="${S.feat}" aria-label="Play">${play.replace('<svg','<svg style="fill:#3D5E3A;width:16px;height:16px"')}</button>Play</div></div>
 ${tr&&S.feat!==-2?`<div class="sec">Your translation</div><div class="ph" style="border-color:#7FA37A;background:#F4F8F1"><button class="t" data-feat="-2"><b>${esc(tr.en)}</b><div class="zh">${esc(tr.zh)}</div><div class="py">machine-translated</div></button><button class="pl" data-play="-2" aria-label="Play">${play}</button></div>`:""}
 ${np&&S.feat!==-1?`<div class="sec">From your notes</div><div class="ph" style="border-color:#C99A5B;background:#FFF8EC"><button class="t" data-feat="-1"><b>${esc(np.en)}</b><div class="zh">${np.zh}</div><div class="py">auto-made from your notes</div></button><button class="pl" data-play="-1" aria-label="Play">${play}</button></div><div class="sec">Common phrases</div>`:""}
 ${PHR.map((p,i)=>i===S.feat?"":`<div class="ph"><button class="t" data-feat="${i}"><b>${esc(p.en)}</b><div class="zh">${p.zh}</div><div class="py">${p.py}</div></button><button class="pl" data-play="${i}" aria-label="Play">${play}</button></div>`).join("")}`}

/* ===== Today's picks (from profile) ===== */
function shuffle(a,seed){a=a.slice();let s=seed+1;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const profSum=()=>[...[...PROF.diet].map(d=>DIET.find(x=>x.id===d).icon+" "+DIET.find(x=>x.id===d).name),...[...PROF.alg].map(a=>ALG.find(x=>x.id===a).icon+" No "+ALG.find(x=>x.id===a).name.toLowerCase()),...PROF.protein,...PROF.cuisine,...(PROF.spice?["🌶️ "+PROF.spice]:[])];
function vToday(){
 const pool=R.flatMap(r=>matches(r,PROF).map(it=>({r,it})));
 const byR={};shuffle(pool,S.seed).forEach(x=>{(byR[x.r.id]=byR[x.r.id]||[]).push(x)});
 const picks=Object.values(byR).map(a=>a[0]).slice(0,3);
 const sum=profSum();
 return `<button class="back" data-go="pref">← Back</button>
 <div class="eyebrow">Based on your profile</div><h1>Today's lunch for you.</h1>
 <div class="picked">${sum.map(p=>`<span class="chip on">${esc(p)}</span>`).join("")}<button class="edit" data-go="me">Edit profile</button></div>
 ${picks.length?picks.map(({r,it},i)=>`<div class="pick"><div class="from">${i===0?"⭐ Top pick · ":""}${r.en}<span>${r.desc.split(",")[0]}</span></div>
   ${itemCard(it,r,PROF)}<button class="open" data-r="${r.id}">Open ${r.en} menu ›</button></div>`).join("")
  :`<div class="empty">Nothing matches your profile yet.<br>Try loosening a preference.</div>`}
 <button class="cta" data-act="shuffle">Shuffle today's picks <span>🎲</span></button>
 <button class="ghostbtn" data-act="useprof">See all matching restaurants</button>`}

/* ===== Profile ===== */
function vMe(){
 const iChip=(x,key,cls)=>`<button class="ichip ${cls} ${PROF[key].has(x.id)?"on":""}" data-o="prof" data-tog="${key}" data-v="${x.id}"><span class="ic" style="background:${x.bg}">${x.icon}</span>${x.name}</button>`;
 const saved=[
  ...[...PROF.diet].map(d=>{const x=DIET.find(y=>y.id===d);return x?`${x.icon} ${x.name}`:""}),
  ...[...PROF.alg].map(a=>{const x=ALG.find(y=>y.id===a);return x?`${x.icon} No ${x.name.toLowerCase()}`:""})
 ].filter(Boolean);
 return `${S.prev==="today"?`<button class="back" data-go="today">← Back to today's picks</button>`:""}<div class="eyebrow">Your profile</div><h1>My food profile</h1>
 <div class="pcard"><span class="av">🙂</span><div style="flex:1"><input id="pname" placeholder="Your name" value="${esc(PROF.name)}"><small>Saved on this device · used for “Pick for me”</small></div></div>
 <div class="half">Saved allergies &amp; restrictions</div>
 ${saved.length
  ?`<div class="picked" style="margin-top:8px">${saved.map(p=>`<span class="chip on">${esc(p)}</span>`).join("")}</div>`
  :`<p class="fine" style="margin:6px 0 10px">None selected yet. Any diet or allergen you pick on the Lunch page will automatically appear here.</p>`}
 <div class="grp"><div class="gh"><b>Diet / religion</b><small>Auto-synced with Lunch</small></div><div class="irow">${DIET.slice(1).map(d=>iChip(d,"diet","")).join("")}</div></div>
 <div class="grp"><div class="gh"><b>Allergens</b><small>Auto-synced with Lunch</small></div><div class="irow">${ALG.map(a=>iChip(a,"alg","al")).join("")}</div></div>
 <p class="fine">Saved automatically on this device and applied every time you open BiteBridge.</p>`}

/* ===== Render ===== */
const STEP={pref:1,list:2,menu:3,speak:4,today:2,me:0};
function render(keep){const b=$("#body"),st=b.scrollTop;
 b.innerHTML={pref:vPref,list:vList,menu:vMenu,speak:vSpeak,today:vToday,me:vMe}[S.view]();
 if(S.view==="list"&&window.initMap)initMap();
 b.scrollTop=keep?st:0; if(STEP[S.view])prog(STEP[S.view]);else $("#prog").innerHTML="";
 const nv={pref:"pref",list:"list",menu:"list",speak:"speak",today:"pref",me:"me"}[S.view];
 document.querySelectorAll(".nav button").forEach(x=>x.classList.toggle("on",x.dataset.go===nv));
 $("#helpbar").style.display=S.view==="menu"?"flex":"none";
 document.querySelectorAll("textarea.note").forEach(n=>n.oninput=e=>{const P=n.dataset.o==="prof"?PROF:S;P.note=e.target.value;if(P===PROF)saveProf();const u=document.getElementById("und-"+n.dataset.o);if(u)u.innerHTML=undHTML(P)});
 const pn=$("#pname");if(pn)pn.oninput=e=>{PROF.name=e.target.value;saveProf()};
 const ti=$("#trin");if(ti){ti.oninput=e=>{S.tr.text=e.target.value};ti.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();translate()}}}}
function go(v){if(v!==S.view)S.prev=S.view;S.view=v;render()}

document.addEventListener("click",e=>{
 const pin=e.target.closest("[data-pin]");if(pin){const c=$("#rc-"+pin.dataset.pin);c.scrollIntoView({behavior:"smooth",block:"start"});c.classList.add("hl");setTimeout(()=>c.classList.remove("hl"),1400);return}
 const t=e.target.closest("button");if(!t)return;const d=t.dataset;
 if(d.tog){
  const P=d.o==="prof"?PROF:S;
  const s=P[d.tog];
  s.has(d.v)?s.delete(d.v):s.add(d.v);
  // Auto-sync Allergies & restrictions (diet & alg) between Lunch and Profile
  if(d.tog==="diet"||d.tog==="alg"){
   const other=P===PROF?S:PROF;
   other[d.tog]=new Set(s);
   saveProf();
  }else if(P===PROF){
   saveProf();
  }
  render(true);
  return;
 }
 if(d.spice){const P=d.o==="prof"?PROF:S;P.spice=d.spice;if(P===PROF)saveProf();render(true);return}
 if(d.act==="today"){S.seed=Math.floor(Math.random()*1000);go("today");return}
 if(d.act==="shuffle"){S.seed++;render();return}
 if(d.act==="useprof"){loadProfInto();go("list");return}
 if(d.go){if(d.go==="speak"&&S.view!=="speak")S.feat=notePhrase()?-1:(S.feat>0?S.feat:0);go(d.go);return}
 if(d.r){if(S.view==="today"||S.view==="me")loadProfInto();S.rid=d.r;S.tab="all";S.mt="menu";S.sh=false;S.from=S.view==="today"?"today":"list";go("menu");return}
 if(d.tab){S.tab=d.tab;render(true);return}
 if(d.mt){S.mt=d.mt;S.sh=false;render(true);return}  
 if(d.act==="showhidden"){S.sh=!S.sh;render(true);return}
 if(d.feat!==undefined){S.feat=+d.feat;render();return}
 if(d.play!==undefined){speak(phr(+d.play).zh);return}
 if(d.act==="translate"){translate();return}
 if(d.act==="swap"){S.tr.dir=S.tr.dir==="en"?"zh":"en";S.tr.text="";S.tr.err="";render(true);const ti=$("#trin");if(ti)ti.focus();return}
 if(d.act==="show"){const f=phr(S.feat);$("#bz").textContent=f.zh;$("#bp").textContent=f.py;$("#be").textContent=f.en;$("#big").classList.add("show");return}
 if(d.act==="bplay"){speak(phr(S.feat).zh);return}
 if(d.act==="bclose"){$("#big").classList.remove("show");return}
});
try{speechSynthesis.getVoices()}catch(e){}
render();
