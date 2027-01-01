// Günlük hap bilgiler ve bilgi kartları. Kartlar uzun anlatımlardaki "Kendini yokla" sorularından, hap bilgiler "Dikkat" kutularından gelir.
function hapKur({$,esc,S,put,key,now,parse,add,W1,sinif,olcme,isReady,clone}){
const ARA=[1,3,7,14,30],ADET=5;let K=null,H=null,acik=false,hk=0;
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
const gun=()=>{const g=key(now()),h=S.hap;return h&&h.g===g&&Array.isArray(h.s)&&h.s.every(k=>(kur(),K[k]))?h:{g,s:sec(g),r:[],c:h?.c||{}}};
function bilgi(g){kur();const Z=new Set(olcme.zayif());const L=H.map(x=>[x,Math.min(sira(x.d,g,Z),5),kar(x.k,g)]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]);return L[hk%L.length][0]}
const ad=d=>{const x=sinif.bul(d);return`${x[1]} · ${esc(x[2])}`};
function ciz(){const E=document.querySelectorAll('.hapyer');if(!E.length)return;const h=gun(),n=h.r.length,b=bilgi(h.g),hz=isReady()?'':'disabled';let k;
 if(n<h.s.length){const x=K[h.s[n]],es=h.c[h.s[n]];k=`<p class="sm">Kart ${n+1} / ${h.s.length} · ${ad(x.d)}${es?' · tekrar':''}</p><p class="hs">${esc(x.s)}</p>`+(acik?`<p class="hc2">${esc(x.c)}</p><div class="row"><button data-hap="1" ${hz}>Bildim</button><button class="q" data-hap="0" ${hz}>Bilemedim</button></div>`:`<p class="sm">Önce cevabı kendi kendine söyle, sonra bak.</p><div class="row"><button data-hap="ac">Cevabı göster</button></div>`)}
 else{const y=h.s.filter((_,i)=>!h.r[i]),T=Object.values(h.c).filter(o=>o.n>0).length,D=[...new Set(y.map(k=>K[k].d))].slice(0,3);k=`<p class="sm">Bugünün kartları bitti</p><p class="hs">${h.s.length} karttan ${h.s.length-y.length} tanesini bildin.</p><p>${y.length?`Bilemediğin ${y.length} kart yarın yeniden gelecek.`:'Bildiğin kartlar artan aralıklarla yeniden sorulacak.'} Şimdiye kadar hatırladığın kart: ${T} / ${Object.keys(K).length}.</p>${D.map(d=>`<button class="q hd" data-ders="${d}">Konuya dön: ${esc(sinif.bul(d)[2])}</button>`).join('')}<div class="row"><button data-hap="daha" ${hz}>5 kart daha</button></div>`}
 E.forEach(e=>e.innerHTML=`<h2>Günün hap bilgileri</h2><div class="hapk"><div class="hk1"><p class="sm">Aklında kalsın · ${ad(b.d)}</p><p class="hb">${esc(b.y)}</p><div class="row"><button class="q" data-hap="bilgi">Başka bilgi</button><button class="q" data-ders="${b.d}">Derse git</button></div></div><div class="hk2">${k}</div></div>`)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-hap]');if(!t)return;const s=t.dataset.hap,yer=t.closest('.hapyer'),h=clone(gun());
 if(s==='bilgi')hk++;else if(s==='ac')acik=true;
 else{if(!isReady())return;if(s==='daha')h.s.push(...sec(h.g,h.s));
  else{const k=h.s[h.r.length];if(!k||!acik)return;const ok=+s,n=ok?(h.c[k]?.n||0)+1:0;h.c[k]=n>ARA.length?{n}:{n,t:key(add(parse(h.g),ARA[Math.max(n-1,0)]))};h.r.push(ok);acik=false}
  S.hap=h;put('meta/hap',h)}
 ciz();yer.querySelector(s==='bilgi'?'[data-hap=bilgi]':'.hk2 [data-hap]')?.focus({preventScroll:true})});
return{ciz,gecerli:v=>v&&typeof v.g==='string'&&Array.isArray(v.s)&&Array.isArray(v.r)&&v.c&&typeof v.c==='object'}}
