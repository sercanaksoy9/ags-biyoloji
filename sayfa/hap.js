// Günlük hap bilgiler ve bilgi kartları. Kartlar uzun anlatımlardaki "Kendini yokla" sorularından, hap bilgiler "Dikkat" kutularından gelir.
function hapKur({$,esc,S,put,key,now,parse,add,W1,sinif,olcme,isReady,clone}){
const ARA=[1,3,7,14,30],ADET=5;let K=null,H=null;
const kur=()=>{if(K)return;K={};H=[];for(const d in KONU){let n=0,m=0;KONU[d].split('\n').forEach(s=>{if(s[0]==='?'){const[a,b]=s.slice(1).split('||');K[d+':'+n++]={d,s:a,c:b}}else if(s[0]==='!'&&s.length>50&&!/^!Toplamda 11/.test(s))H.push({d,k:d+'!'+m++,y:s.slice(1)})})}};
// Aynı gün aynı sıra çıksın diye güne bağlı karıştırma
const kar=(s,g)=>{let h=2166136261;for(const c of s+g)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return(h^h>>>15)>>>0};
const gunu=d=>key(add(W1,(+/\d+/.exec(d)[0]-1)*7+sinif.bul(d)[3]));
// 0: eksik çıkan konu, 1: son iki haftada işlenen, 2: bugünün dersi, 3: daha önce işlenen, 4: henüz gelmeyen
function sira(d,g,Z){const t=gunu(d);if(Z.has(d))return 0;if(t===g)return 2;if(t<g)return t>=key(add(parse(g),-14))?1:3;return S.ders[d]?.bitti?1:4+Math.round((parse(t)-parse(g))/6048e5)}
function sec(g,atla=[]){kur();const c=S.hap?.c||{},Z=new Set(olcme.zayif()),A=new Set(atla),R=[];
 Object.keys(c).filter(k=>K[k]&&!A.has(k)&&c[k].t&&c[k].t<=g).sort((a,b)=>c[a].n-c[b].n||(c[a].t<c[b].t?-1:1)).slice(0,3).forEach(k=>R.push(k));
 const L=Object.keys(K).filter(k=>!c[k]&&!A.has(k)).map(k=>[k,sira(K[k].d,g,Z),kar(k,g)]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]);
 // Beşte üçü Biyoloji: ÖABT ağırlığı. Aynı dersten ikinci kart ancak başka kart kalmazsa gelir.
 let zs=0;const dr=new Set([...R,...atla.filter(k=>K[k])].map(k=>K[k].d)),bio=k=>sinif.bul(K[k].d)[1]==='Biyoloji',al=(tek)=>{for(const[k,s]of L){if(R.length>=ADET)return;if(R.includes(k)||tek&&dr.has(K[k].d)||tek&&s===0&&zs>1||tek&&!bio(k)&&R.filter(x=>!bio(x)).length>1)continue;if(s===0)zs++;R.push(k);dr.add(K[k].d)}};al(true);al(false);return R}
// Eski kayıtta cevaplar sıralı dizi olarak duruyordu, kart adına göre çevrilir.
const duz=h=>Array.isArray(h.r)?{...h,r:Object.fromEntries(h.r.map((v,i)=>[h.s[i],v]))}:h;
const gun=()=>{const g=key(now()),h=S.hap&&duz(S.hap);return h&&h.g===g&&Array.isArray(h.s)&&h.s.every(k=>(kur(),K[k]))?h:{g,s:sec(g),r:{},c:h?.c||{}}};
function bilgiler(g,n){kur();const Z=new Set(olcme.zayif()),dr=new Set,R=[];const L=H.map(x=>[x,Math.min(sira(x.d,g,Z),5),kar(x.k,g)]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]);for(const[x]of L){if(R.length>=n)break;if(!dr.has(x.d)){dr.add(x.d);R.push(x)}}return R}
const ad=d=>{const x=sinif.bul(d);return`${x[1]} · ${esc(x[2])}`};
let imza='',L=[],yer=0,ac=new Set;
const cevap=(h)=>h.s.filter(k=>h.r[k]!==undefined).length;
function kart(x,h){const hz=isReady()?'':'disabled';
 if(x.y)return`<article class="hkr hk1"><p class="sm">Hap bilgi · ${ad(x.d)}</p><p class="hb">${esc(x.y)}</p><div class="row"><button class="q" data-ders="${x.d}">Derse git</button></div></article>`;
 if(x.son){const y=h.s.filter(k=>h.r[k]===0),bos=h.s.length-cevap(h),T=Object.values(h.c).filter(o=>o.n>0).length,D=[...new Set(y.map(k=>K[k].d))].slice(0,3);
  return`<article class="hkr hk2"><p class="sm">Günün özeti</p><p class="hs">${bos?`${bos} soru kartı seni bekliyor.`:`${h.s.length} karttan ${h.s.length-y.length} tanesini bildin.`}</p><p>${y.length?`Bilemediğin ${y.length} kart yarın yeniden gelecek. `:''}Şimdiye kadar hatırladığın kart: ${T} / ${Object.keys(K).length}.</p>${D.map(d=>`<button class="q hd" data-ders="${d}">Konuya dön: ${esc(sinif.bul(d)[2])}</button>`).join('')}<div class="row">${bos?'<button data-hap="bos">Kalan karta git</button>':`<button data-hap="daha" ${hz}>5 kart daha</button>`}</div></article>`}
 const q=K[x.k],r=h.r[x.k],es=h.c[x.k]&&r===undefined;
 return`<article class="hkr hk2"><p class="sm">Soru kartı · ${ad(q.d)}${es?' · tekrar':''}</p><p class="hs">${esc(q.s)}</p>`+(r!==undefined?`<p class="hc2">${esc(q.c)}</p><p class="sm hdr">${r?'✓ Bildin.':'Bilemedin, yarın yeniden gelecek.'}</p>`:ac.has(x.k)?`<p class="hc2">${esc(q.c)}</p><div class="row"><button data-hap="1" data-k="${x.k}" ${hz}>Bildim</button><button class="q" data-hap="0" data-k="${x.k}" ${hz}>Bilemedim</button></div>`:`<p class="sm">Önce cevabı kendi kendine söyle, sonra bak.</p><div class="row"><button data-hap="ac" data-k="${x.k}">Cevabı göster</button></div>`)+'</article>'}
const $r=()=>document.getElementById('hapray');
function dur(){const r=$r();if(!r)return;$('hapsay').textContent=`${yer+1} / ${L.length}`;$('hapon').disabled=yer===0;$('hapar').disabled=yer===L.length-1;[...r.children].forEach((c,i)=>{c.classList.toggle('simdi',i===yer)})}
function git(n,an){const r=$r();yer=Math.max(0,Math.min(n,L.length-1));if(r)r.scrollTo({left:yer*r.clientWidth,behavior:an&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'});dur()}
function tazele(i,h){const r=$r();if(!r?.children[i])return;r.children[i].outerHTML=kart(L[i],h);dur()}
function kisa(h){const c=cevap(h),b=bilgiler(h.g,1)[0];document.querySelectorAll('.hapyer').forEach(e=>e.innerHTML=`<h2>Günün hap bilgileri</h2><div class="hapk"><p class="hb">${esc(b.y)}</p><div class="row"><button data-go="hap">${c===h.s.length?'Kartları yeniden gör':c?'Kartlara devam et':'Kartları aç'}</button><span class="sm">${h.s.length} soru kartı, ${c} tanesi bitti</span></div></div>`)}
function ciz(){const el=$('hap');if(!el)return;const h=gun();kisa(h);const B=bilgiler(h.g,h.s.length),yeni=[h.g,isReady(),...h.s,...B.map(x=>x.k)].join();
 if(yeni===imza){L.forEach((x,i)=>{if(!x.y)tazele(i,h)});return}
 const ilk=!imza||!imza.startsWith(h.g),onc=L[yer];imza=yeni;L=h.s.flatMap((k,i)=>[...(B[i]?[B[i]]:[]),{k}]);L.push({son:1});
 el.innerHTML=`<h2>Günün hap bilgileri</h2><p>Kartı yana kaydır. Hap bilgiler okumalık, soru kartlarında önce cevabı söyle, sonra bak.</p><div class="hapray" id="hapray" tabindex="0" role="group" aria-label="Bilgi kartları">${L.map(x=>kart(x,h)).join('')}</div><div class="row hapk2"><button class="q" id="hapon" data-hap="on">Önceki</button><b id="hapsay" aria-live="polite"></b><button class="q" id="hapar" data-hap="ar">Sonraki</button></div>`;
 const b=L.findIndex(x=>x.k&&!x.y&&h.r[x.k]===undefined),o=onc&&!ilk?L.findIndex(x=>onc.son?x.son:x.k===onc.k):-1;yer=o>=0?o:cevap(h)?(b<0?L.length-1:b):0;
 let t;$r().addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{const r=$r();if(!r?.clientWidth)return;const n=Math.round(r.scrollLeft/r.clientWidth);if(n!==yer){yer=n;dur()}},60)},{passive:true});
 git(yer)}
addEventListener('resize',()=>git(yer));
document.addEventListener('keydown',e=>{if(!e.target.closest?.('#hap')||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();git(yer+(e.key==='ArrowRight'?1:-1),1)});
document.addEventListener('click',e=>{const t=e.target.closest('[data-hap]');if(!t)return;const s=t.dataset.hap,k=t.dataset.k;
 if(s==='on'||s==='ar')return git(yer+(s==='ar'?1:-1),1);
 const h=clone(gun());
 if(s==='ac'){ac.add(k);tazele(yer,h);$r().children[yer].querySelector('button')?.focus({preventScroll:true});return}
 if(s==='bos')return git(L.findIndex(x=>x.k&&!x.y&&h.r[x.k]===undefined),1);
 if(!isReady())return;
 if(s==='daha'){const n=L.length-1;h.s.push(...sec(h.g,h.s));S.hap=h;put('meta/hap',h);ciz();git(n,0);return}
 if(h.r[k]!==undefined)return;const ok=+s,n=ok?(h.c[k]?.n||0)+1:0;h.c[k]=n>ARA.length?{n}:{n,t:key(add(parse(h.g),ARA[Math.max(n-1,0)]))};h.r[k]=ok;ac.delete(k);
 S.hap=h;put('meta/hap',h);ciz();setTimeout(()=>git(yer+1,1),450)});
return{durum(){const g=gun();return{c:cevap(g),n:g.s.length}},ciz,goster:()=>git(yer),gecerli:v=>v&&typeof v.g==='string'&&Array.isArray(v.s)&&v.r&&typeof v.r==='object'&&v.c&&typeof v.c==='object'}}
