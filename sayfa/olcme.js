// Haftalık seviye sınavı, ders arası tekrarlar, haftalık ve aylık rapor
function olcmeKur({$,esc,S,put,key,now,parse,add,diff,W1,AGS,WK,sinif,wkOf,wdays,dd,blocks,saveDay,all,go,net,f1,short,long,isReady,sil}){
S.sinav={};let den=null,ac=null,i=0,bit=0,tekrar=null,tur='hafta',sec=null,kop='';
const DL=()=>sinif.hepsi(),ders=id=>DL().find(x=>x[0]===id),haftaDers=w=>DL().filter(x=>x[0].startsWith('w'+w+'-')).map(x=>x[0]);
const acilis=w=>add(W1,(w-1)*7+(w<14?5:4)),sinavGun=w=>add(W1,(w-1)*7+(w<14?6:4)),acik=w=>key(now())>=key(acilis(w));
const son=w=>{const r=S.sinav['h'+w];return r?.bitti?r:null};
// konu durumu: o sınavdaki 2 sorudan kaçı doğru
const konular=r=>{const g={};r.s.forEach(([id,n],k)=>{const o=g[id]??={id,d:0,y:0,b:0};const a=r.ans[k];a===SINAV[id][n][2]?o.d++:a<0?o.b++:o.y++});return Object.values(g)};
const topla=K=>K.reduce((a,k)=>({d:a.d+k.d,y:a.y+k.y,b:a.b+k.b}),{d:0,y:0,b:0});
const eksik=r=>konular(r).filter(k=>k.y+k.b).sort((a,b)=>a.d-b.d||(ders(b.id)[1]==='Biyoloji')-(ders(a.id)[1]==='Biyoloji'));
const kapandi=(id,at)=>{const t=S.sinav['t-'+id];return!!t&&t.ok&&t.at>at};
const sorular=w=>{if(w<14)return[0,1].flatMap(n=>haftaDers(w).map(id=>[id,n]));
 const e={};for(let h=1;h<w;h++){const r=son(h);if(r)konular(r).forEach(k=>{e[k.id]=k.d/(k.d+k.y+k.b)})}
 const z=DL().map((x,n)=>[x[0],(e[x[0]]??.6)+((n*37+w*53)%130)/400]).sort((a,b)=>a[1]-b[1]).slice(0,20).map(x=>[x[0],w%2]);return z};
// Takvim: her eksik konu sınavdan sonraki ders günlerine 10 dakikalık tekrar olarak dağıtılır. Hiç doğru çıkmayan konu iki hafta sonra yeniden gelir.
function takvim(){const T={},koy=(id,bas,say)=>{for(let n=0,c=0;n<21;n++){const d=add(bas,n),g=(d.getDay()+6)%7,w=wkOf(d);if(g>4||w<1||w>17||d>=AGS)continue;if(c++<say)continue;const k=key(d),L=T[k]??=[];if(L.length<2&&!L.some(x=>x.id===id)){L.push({id});return}}koy2(id,bas)},koy2=(id,bas)=>{for(let n=0;n<21;n++){const d=add(bas,n),g=(d.getDay()+6)%7,w=wkOf(d);if(g>4||w<1||w>17||d>=AGS)continue;const L=T[key(d)]??=[];if(L.length<2&&!L.some(x=>x.id===id)){L.push({id});return}}};
 const R=[];for(let w=1;w<18;w++){const r=son(w);if(r)R.push(r)}R.sort((a,b)=>a.at-b.at);
 R.forEach(r=>eksik(r).forEach((k,n)=>koy(k.id,add(parse(r.tarih),1),n%5)));
 R.forEach(r=>eksik(r).forEach((k,n)=>{if(!k.d&&!kapandi(k.id,r.at))koy(k.id,add(parse(r.tarih),15),n%5)}));
 // AGS Sınav'da eksik çıkan, daha önce işlenmiş konular. Zaten sırada olan konu ikinci kez eklenmez.
 (den?.eksikler()||[]).sort((a,b)=>a.at-b.at).forEach(r=>{let n=0;r.K.forEach(id=>{if(!Object.keys(T).some(k=>k>r.tarih&&T[k].some(x=>x.id===id)))koy(id,add(parse(r.tarih),1),n++%5)})});return T}
let T={};
const aralar=(k)=>(T[k]||[]).map(x=>{const L=ders(x.id);return{id:'r'+x.id,ders:L[1],konu:L[2],dk:10,tek:x.id}});
// Günün bloklarına sınavı ve ara tekrarları ekler, toplam süre değişmez.
function ekle(d,B,tired){const w=wkOf(d),g=(d.getDay()+6)%7;if(w<1||w>17||tired)return B;B=B.map(x=>({...x}));const k=key(d);
 if(k===key(sinavGun(w))){B[0].dk-=w<14?15:0;if(w<14)B[1].dk-=10;else B[2].dk-=20;B.splice(w<14?1:2,0,{id:'s'+w,ders:'Sınav',konu:w<14?w+'. hafta seviye sınavı, 20 soru':'Karma tekrar sınavı, 20 soru',dk:w<14?25:20,sinav:w})}
 if(g<5){const A=aralar(k),t=B.find(x=>x.id==='b2');A.forEach((a,n)=>{const y=B.findIndex(x=>x.id==='b'+(n?2:1));if(t.dk>10){t.dk-=10}B.splice(y<0?B.length:y,0,a)});if(B[B.length-1].dk<20)B[B.length-1].konu='Günün tekrarları'}
 return B}
const isaret=(id)=>{const k=key(now()),o=JSON.parse(JSON.stringify(dd(k)));if(!blocks(now()).some(x=>x.id===id))return;o.done={...o.done,[id]:true};saveDay(k,o)};
// sınav ekranı
const cubuk=(a,p,b)=>`<div class="bar"><span>${a}</span><div><i style="width:${p}%"></i></div><b>${b}</b></div>`;
const yuz=o=>Math.round(o.d/Math.max(o.d+o.y+o.b,1)*100);
const dersOz=r=>{const g={};konular(r).forEach(k=>{const o=g[ders(k.id)[1]]??={d:0,y:0,b:0};o.d+=k.d;o.y+=k.y;o.b+=k.b});return g};
function soruHtml(x,ans,n,top,ust){return`<p class="sm">Soru ${n+1} / ${top} · ${ust}</p><h3 class="soru">${esc(x[0])}</h3>${x[1].map((o,j)=>`<button class="opt${ans===j?' sec':''}" data-sv="${j}" aria-pressed="${ans===j}">${'ABCDE'[j]}) ${esc(o)}</button>`).join('')}`}
function tekGun(id,at){for(const k of Object.keys(T).sort())if(k>=key(now())&&T[k].some(x=>x.id===id)&&!dd(k).done?.['r'+id])return k;return null}
const durum=(k,r)=>kapandi(k.id,r.at)?'<span class="ok">✓ tekrarla kapandı</span>':(g=>g?'tekrar: '+short(parse(g)):'tekrar günü geçti, sınavlardan çöz')(tekGun(k.id));
function eksikHtml(r){const E=eksik(r);return E.length?E.map(k=>`<div class="blk" style="grid-template-columns:minmax(0,1fr) auto"><div><h3>${esc(ders(k.id)[2])}</h3><p>${ders(k.id)[1]} · ${k.d+k.y+k.b} sorudan ${k.d} doğru · ${durum(k,r)}</p></div><button class="q" data-tek="${k.id}">Tekrar et</button></div>`).join(''):'<p>Bu sınavda eksik konu çıkmadı.</p>'}
function sinavlar(){const el=$('haftalik');if(!el)return;
 if(tekrar){const Q=SINAV[tekrar.id],L=ders(tekrar.id);if(tekrar.n<Q.length){const q=Q[tekrar.n],a=tekrar.a[tekrar.n];el.innerHTML=`<h2>Ara tekrar: ${esc(L[2])}</h2>${tekrar.n||a!==undefined?'':`<p>Önce konuyu kitaba bakmadan bir dakika anlat. Takıldıysan videoya dön.</p><p>${sinif.vkisa(tekrar.id)}</p>`}<p class="sm">Soru ${tekrar.n+1} / ${Q.length}</p><h3 class="soru">${esc(q[0])}</h3>${q[1].map((o,j)=>`<button class="opt${a!==undefined?j===q[2]?' r':j===a?' x':'':''}" data-tv="${j}" ${a!==undefined?'disabled':''}>${'ABCDE'[j]}) ${esc(o)}</button>`).join('')}${a!==undefined?`<div class="note" role="status"><p><b>${a===q[2]?'Doğru.':'Yanlış.'}</b> Cevap ${'ABCDE'[q[2]]}. ${esc(q[3])}</p></div><button data-tn>${tekrar.n+1<Q.length?'Sonraki soru':'Tekrarı bitir'}</button>`:''} <button class="q" data-tc>Çık</button>`}
  else{const d=tekrar.a.filter((a,j)=>a===Q[j][2]).length;el.innerHTML=`<h2>${d===Q.length?'Bu konu kapandı':'Bu konu biraz daha çalışma istiyor'}</h2><p>${esc(L[2])}: ${Q.length} sorudan ${d} doğru. ${d===Q.length?'Raporda kapandı olarak görünecek.':'Videosunu yeniden izle, kitabından 10 soru çöz ve tekrarı bir daha yap.'}</p><div class="row"><button data-tc>Sınavlara dön</button><button class="q" data-ders="${tekrar.id}">Derse git</button></div>`}return}
 if(ac){const r=S.sinav['h'+ac];if(r&&!r.bitti){const[id,n]=r.s[i],a=r.ans[i];
   el.innerHTML=`<h2>${ac<14?ac+'. hafta seviye sınavı':'Karma tekrar sınavı, '+ac+'. hafta'}</h2>${soruHtml(SINAV[id][n],a,i,r.s.length,ders(id)[1])}<div class="row" style="margin-top:14px"><button class="q" data-sg="-1" ${i?'':'disabled'}>Önceki</button>${i<r.s.length-1?'<button data-sg="1">Sonraki</button>':''}<button class="q" data-sv="-1">Boş bırak</button><button class="${i<r.s.length-1?'q':''}" data-sbit>${bit?(b=>`${b?b+' soru boş. ':''}Bitirmek için yeniden bas`)(r.ans.filter(x=>x<0).length):'Sınavı bitir'}</button><button class="q" data-sc>Sonra devam et</button></div><p class="sm">Cevaplar sınav bitince gösterilir. Bilmediğin soruyu boş bırak, dört yanlış bir doğruyu götürür.</p>`;return}
  if(r){const K=konular(r),t=topla(K),G=dersOz(r);el.innerHTML=`<h2>${ac<14?ac+'. hafta sınav sonucu':'Karma sınav sonucu, '+ac+'. hafta'}</h2><p>${t.d} doğru, ${t.y} yanlış, ${t.b} boş. Net ${f1(net(t))}.${r.dk?' Süre '+r.dk+' dakika.':''}</p>${Object.entries(G).map(([k,o])=>cubuk(k,yuz(o),o.d+'/'+(o.d+o.y+o.b))).join('')}<h3 style="margin-top:24px">Eksik konular</h3><p class="sm">Bunlar önümüzdeki ders günlerine 10 dakikalık ara tekrar olarak eklendi.</p>${eksikHtml(r)}<h3 style="margin-top:24px">Yanlış ve boşların açıklamaları</h3>${r.s.map(([id,n],k)=>{const q=SINAV[id][n],a=r.ans[k];return a===q[2]?'':`<details><summary>${k+1}. ${esc(q[0])} <span class="sm">${ders(id)[1]}, ${a<0?'boş':'yanlış'}</span></summary>${a<0?'':`<p>Senin cevabın: ${esc(q[1][a])}</p>`}<p><b>Doğrusu: ${esc(q[1][q[2]])}</b></p><p>${esc(q[3])}</p></details>`}).join('')}<div class="row" style="margin-top:16px"><button data-sc>Sınavlara dön</button><button class="q" data-rh="${ac}">Hafta raporunu aç</button><button class="q" data-sy="${ac}">${bit?'Eski sonuç silinsin mi? Evet':'Sınavı baştan çöz'}</button></div>`;return}}
 el.innerHTML=`<h2>Haftalık seviye sınavları</h2><p>Her hafta bitince o haftanın 10 konusundan 20 soru. Sınav cumartesi açılır, programda pazar günündedir. Yanlış veya boş bıraktığın konu sonraki haftanın ders aralarına 10 dakikalık tekrar olarak girer.</p>${Array.from({length:17},(_,n)=>n+1).map(w=>{const r=S.sinav['h'+w],o=acik(w),t=r?.bitti?topla(konular(r)):null;return`<div class="blk" style="grid-template-columns:minmax(0,1fr) auto"><div><h3>${w}. hafta: ${esc(w<14?WK[w-1].g:'Karma tekrar')}</h3><p>${t?`${t.d} doğru, ${t.y} yanlış, ${t.b} boş · ${f1(net(t))} net`:r?'Yarım kaldı, '+r.ans.filter(x=>x>=0).length+' soru cevaplandı':o?'Çözülmeyi bekliyor':long(acilis(w))+' günü açılır'}</p></div>${o||r?`<button class="${t?'q':''}" data-sa="${w}" ${isReady()?'':'disabled'}>${t?'Sonuca bak':r?'Devam et':'Sınava başla'}</button>`:'<span class="sm">Kapalı</span>'}</div>`}).join('')}`}
// raporlar
const aylar=[[0,'Ocak'],[1,'Şubat'],[2,'Mart'],[3,'Nisan']],HEDEF={0:60,1:65,2:70,3:75};
const aySinav=m=>Array.from({length:17},(_,n)=>n+1).filter(w=>sinavGun(w).getMonth()===m);
function calisma(G){let p=0,c=0;G.forEach(d=>{if(d>now())return;blocks(d).forEach(x=>{p+=x.dk;if(dd(key(d)).done?.[x.id])c+=x.dk})});return{p,c}}
function soruKayit(a,b){const g={};S.logs.filter(l=>l.tarih>=a&&l.tarih<=b&&!/^s\d/.test(l.id)).forEach(l=>{const o=g[l.ders]??={d:0,y:0,b:0};o.d+=l.d;o.y+=l.y;o.b+=l.b});return g}
const sayi=(a,b)=>`<div><b>${a}</b><span>${b}</span></div>`;
function dersTablo(G,K){const A=[...new Set([...Object.keys(G),...Object.keys(K)])];return A.length?`<div class="scroll"><table><thead><tr><th>Ders<th>Sınav<th>Başarı<th>Kendi çözdüğün soru</thead><tbody>${A.map(k=>{const g=G[k],q=K[k];return`<tr><td>${esc(k)}<td>${g?g.d+' / '+(g.d+g.y+g.b):'-'}<td>${g?'%'+yuz(g):'-'}<td>${q?`${q.d+q.y+q.b} soru, %${yuz(q)}`:'-'}`}).join('')}</tbody></table></div>`:''}
function rapor(){const el=$('rapor');if(!el)return;const bu=Math.min(Math.max(wkOf(now()),1),17);let h='',kt='';
 const bas=`<h2>Raporlar</h2><div class="row"><button class="${tur==='hafta'?'':'q'}" data-rt="hafta" aria-pressed="${tur==='hafta'}">Haftalık</button><button class="${tur==='ay'?'':'q'}" data-rt="ay" aria-pressed="${tur==='ay'}">Aylık</button></div>`;
 if(tur==='hafta'){const w=sec??(()=>{for(let x=17;x;x--)if(son(x))return x;return bu})(),G=wdays(w),r=son(w),c=calisma(G),L=soruKayit(key(G[0]),key(G[6])),n=Object.values(L).reduce((a,o)=>a+o.d+o.y+o.b,0),B=haftaDers(w).filter(x=>S.ders[x]?.bitti).length,tam=G.reduce((a,d)=>a+blocks(d).filter(x=>/^b[01]$/.test(x.id)&&dd(key(d)).done?.[x.id]&&(d.getDay()+6)%7<5).length,0);
  let p=null;for(let x=w-1;x&&!p;x--)p=son(x)&&{w:x,r:son(x)};
  h=`<div class="row sp" style="margin-top:18px"><h3 style="font-size:22px">${w}. hafta: ${esc(WK[w-1].g)}</h3><div class="row"><button class="q" data-rs="${w-1}" ${w>1?'':'disabled'}>Önceki</button><button class="q" data-rs="${w+1}" ${w<17?'':'disabled'}>Sonraki</button></div></div><p class="sm">${short(G[0])} - ${short(G[6])}</p>`;
  if(key(G[0])>key(now())&&!r)h+=`<p>Bu hafta henüz başlamadı. Rapor ${long(sinavGun(w))} günkü sınavdan sonra dolar.</p>`;
  else{const t=r&&topla(konular(r));h+=`<div class="nums rp">${sayi(t?'%'+yuz(t):'-','sınav başarısı')}${sayi(t?f1(net(t)):'-','sınav neti, 20 soruda')}${sayi(Math.round(c.c)+' / '+c.p,'dakika çalışma')}${sayi(n,'kendi çözdüğün soru')}${w<14?sayi(tam+' / 10','biten ders'):''}</div>`;
   if(r){const f=p?yuz(t)-yuz(topla(konular(p.r))):null,E=eksik(r),A=E.filter(k=>!kapandi(k.id,r.at));const Y=[];
    Y.push(f===null?'Bu ilk haftalık sınavın, bundan sonraki haftaları bununla karşılaştıracağız.':f>0?`${p.w}. haftaya göre ${f} puan yukarıdasın.`:f<0?`${p.w}. haftaya göre ${-f} puan aşağıdasın. Konular her hafta değişiyor, tek düşüş eğilim sayılmaz.`:`${p.w}. haftayla aynı düzeydesin.`);
    if(c.p)Y.push(c.c/c.p<.5?'Programın yarısından azı tamamlanmış. Önce süreyi toparla, kalanı aynı güne yığma.':'Programın %'+Math.round(c.c/c.p*100)+"'i tamam.");
    Y.push(A.length?'Gelecek haftanın önceliği: '+A.slice(0,3).map(k=>ders(k.id)[2]).join('; ')+'.':'Açık kalan eksik konu yok.');
    h+=`<div class="note"><p><b>Sercan Hoca'nın değerlendirmesi:</b> ${esc(Y.join(' '))}</p></div>${dersTablo(dersOz(r),L)}<h3 style="margin-top:24px">Eksik konular</h3>${eksikHtml(r)}`;
    kt=`${w}. hafta raporu\nSınav: ${t.d} doğru, ${t.y} yanlış, ${t.b} boş, ${f1(net(t))} net\nÇalışma: ${c.c} / ${c.p} dk\nKendi çözdüğün: ${n} soru\n`+Object.entries(dersOz(r)).map(([k,o])=>`${k}: ${o.d}/${o.d+o.y+o.b}`).join('\n')+'\nEksik konular: '+(E.map(k=>ders(k.id)[2]+(kapandi(k.id,r.at)?' (kapandı)':'')).join(', ')||'yok')+'\n'+Y.join(' ')}
   else h+=`<p>${acik(w)?'Bu haftanın sınavı henüz çözülmedi.':'Haftanın sınavı '+long(acilis(w))+' günü açılır.'} Sınavdan sonra burada ders ders başarın ve eksik konuların görünür.</p>${acik(w)?`<button data-sa="${w}">Sınava başla</button>`:''}${dersTablo({},L)}`}h+=denHtml(key(G[0]),key(G[6]))}
 else{const m=aylar.some(a=>a[0]===sec)?sec:Math.min(now().getMonth(),3),W=aySinav(m),R=W.filter(son),G=[];for(let d=parse(`2027-0${m+1}-01`);d.getMonth()===m;d=add(d,1))G.push(d);const c=calisma(G),L=soruKayit(key(G[0]),key(G.at(-1))),n=Object.values(L).reduce((a,o)=>a+o.d+o.y+o.b,0);
  h=`<div class="row" style="margin-top:18px">${aylar.map(([x,a])=>`<button class="${x===m?'':'q'}" data-rm="${x}" aria-pressed="${x===m}">${a}</button>`).join('')}</div>`;
  const X={},Z={};let t={d:0,y:0,b:0};R.forEach(w=>{const r=son(w);Object.entries(dersOz(r)).forEach(([k,o])=>{const q=X[k]??={d:0,y:0,b:0};q.d+=o.d;q.y+=o.y;q.b+=o.b;t.d+=o.d;t.y+=o.y;t.b+=o.b});eksik(r).forEach(k=>{Z[k.id]={k,r}})});
  h+=`<div class="nums rp">${sayi(R.length?'%'+yuz(t):'-','ortalama sınav başarısı')}${sayi('%'+HEDEF[m],'ay hedefi')}${sayi(R.length+' / '+W.length,'çözülen haftalık sınav')}${sayi((c.c/60).toLocaleString('tr-TR',{maximumFractionDigits:1})+' saat','çalışma')}${sayi(n,'kendi çözdüğün soru')}</div>`;
  if(R.length){const E=Object.values(Z),A=E.filter(z=>!kapandi(z.k.id,z.r.at)),S2=Object.entries(X).sort((a,b)=>yuz(a[1])-yuz(b[1])),Y=[];Y.push(yuz(t)>=HEDEF[m]?'Ay hedefini tutturdun.':`Ay hedefinin ${HEDEF[m]-yuz(t)} puan altındasın.`);if(S2.length>1&&yuz(S2[0][1])<yuz(S2.at(-1)[1]))Y.push(`En düşük ders ${S2[0][0]} (%${yuz(S2[0][1])}), en yüksek ${S2.at(-1)[0]} (%${yuz(S2.at(-1)[1])}).`);Y.push(`${E.length} eksik konudan ${E.length-A.length} tanesi tekrarla kapandı.`);
   h+=`<div class="note"><p><b>Sercan Hoca'nın değerlendirmesi:</b> ${esc(Y.join(' '))}</p></div><h3 style="margin-top:24px">Haftadan haftaya sınav başarısı</h3>${W.map(w=>{const r=son(w);return cubuk(w+'. hafta',r?yuz(topla(konular(r))):0,r?'%'+yuz(topla(konular(r))):'-')}).join('')}<h3 style="margin-top:24px">Derslere göre</h3>${dersTablo(X,L)}<h3 style="margin-top:24px">Ay sonunda açık kalan konular</h3>${A.length?A.map(z=>`<div class="blk" style="grid-template-columns:minmax(0,1fr) auto"><div><h3>${esc(ders(z.k.id)[2])}</h3><p>${ders(z.k.id)[1]} · ${z.k.id.slice(1).split('-')[0]}. hafta · ${z.k.d+z.k.y+z.k.b} sorudan ${z.k.d} doğru</p></div><button class="q" data-tek="${z.k.id}">Tekrar et</button></div>`).join(''):'<p>Açık konu kalmadı.</p>'}`;
   kt=`${aylar[m][1]} raporu\nSınav başarısı: %${yuz(t)}, hedef %${HEDEF[m]}, ${R.length}/${W.length} sınav\nÇalışma: ${f1(c.c/60)} saat\n`+S2.map(([k,o])=>`${k}: ${o.d}/${o.d+o.y+o.b}`).join('\n')+'\nAçık konular: '+(A.map(z=>ders(z.k.id)[2]).join(', ')||'yok')+'\n'+Y.join(' ')}
  else h+='<p>Bu ay henüz haftalık sınav çözülmedi. İlk sınavdan sonra haftalık gidişin, ders ortalamaların ve açık konuların burada toplanır.</p>'+dersTablo({},L);h+=denHtml(key(G[0]),key(G.at(-1)))}
 kop=kt;el.innerHTML=bas+h+(kt?'<div class="row" style="margin-top:20px"><button class="q" data-rk>Raporu kopyala</button><span id="rkm" role="status"></span></div>':'')+'<p class="sm" style="margin-top:18px">Her konudan iki soru soruluyor. Bu, eksik konuyu bulmak için bir işarettir, gerçek sınav puanı tahmini değildir. Ay hedeflerinden Ocak programdaki hedeftir, sonrakiler bizim önerimizdir.</p>'}

function bitir(w){const r=S.sinav['h'+w];r.bitti=true;r.at=Date.now();r.tarih=key(now());const m=Math.round((r.at-r.bas)/6e4);r.dk=m>0&&m<=180?m:0;kaydetHam(w);
 Object.entries(dersOz(r)).forEach(([k,o])=>{const id=`s${w}-${k.replace(/[^A-Za-z]/g,'')}`,l={tarih:r.tarih,at:r.at,ders:k,konu:w<14?w+'. hafta seviye sınavı':'Karma tekrar sınavı, '+w+'. hafta',dk:0,d:o.d,y:o.y,b:o.b,hata:'',rep:null};S.logs=S.logs.filter(z=>z.id!==id).concat({...l,id});put('logs/'+id,l)});
 const g=sinavGun(w),k=key(g),o=JSON.parse(JSON.stringify(dd(k)));o.done={...o.done,['s'+w]:true};saveDay(k,o)}
function tekrarAc(id){tekrar={id,n:0,a:[]};ac=null;go('test');sinavlar();scrollTo(0,0)}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const s=t.dataset;
 if(s.tek){tekrarAc(s.tek)}
 else if(s.sa){if(!isReady())return;const w=+s.sa;if(!acik(w)&&!S.sinav['h'+w])return;tekrar=null;ac=w;bit=0;if(!S.sinav['h'+w]){const q=sorular(w);S.sinav['h'+w]={s:q.map(x=>x.join(':')),ans:q.map(()=>-1),bas:Date.now(),bitti:false};duzelt();kaydetHam(w)}i=Math.max(S.sinav['h'+w].ans.findIndex(x=>x<0),0);go('test');sinavlar();scrollTo(0,0)}
 else if(s.sv!==undefined&&ac){const r=S.sinav['h'+ac];r.ans[i]=+s.sv;bit=0;kaydetHam(ac);if(+s.sv<0&&i<r.s.length-1)i++;sinavlar()}
 else if(s.sg){i+=+s.sg;bit=0;sinavlar();scrollTo(0,0)}
 else if(s.sbit!==undefined){if(!bit){bit=1;sinavlar();return}bit=0;bitir(ac);all();scrollTo(0,0)}
 else if(s.sc!==undefined){ac=null;bit=0;sinavlar();scrollTo(0,0)}
 else if(s.sy){if(!bit){bit=1;sinavlar();return}bit=0;const q=sorular(+s.sy);S.sinav['h'+s.sy]={s:q,ans:q.map(()=>-1),bas:Date.now(),bitti:false};i=0;kaydetHam(+s.sy);all()}
 else if(s.tv!==undefined&&tekrar){tekrar.a[tekrar.n]=+s.tv;sinavlar()}
 else if(s.tn!==undefined&&tekrar){tekrar.n++;const Q=SINAV[tekrar.id];if(tekrar.n===Q.length&&isReady()){const o={ok:tekrar.a.every((a,j)=>a===Q[j][2]),at:Date.now()};S.sinav['t-'+tekrar.id]=o;put('sinav/t-'+tekrar.id,o);isaret('r'+tekrar.id);all()}else sinavlar()}
 else if(s.tc!==undefined){tekrar=null;sinavlar()}
 else if(s.rt){tur=s.rt;sec=null;rapor()}
 else if(s.rs){sec=+s.rs;rapor()}
 else if(s.rm){sec=+s.rm;rapor()}
 else if(s.rh){tur='hafta';sec=+s.rh;ac=null;rapor();go('rapor')}
 else if(s.rk!==undefined)navigator.clipboard.writeText(kop).then(()=>$('rkm').textContent='Kopyalandı.',()=>$('rkm').textContent='Kopyalanamadı. Tarayıcı izin vermedi.')});
// Kayıtta sorular "ders:sıra" metni olarak durur, bellekte [ders, sıra] olarak kullanılır.
function duzelt(){for(const k in S.sinav){const r=S.sinav[k];if(k[0]==='h'&&Array.isArray(r.s))r.s=r.s.map(x=>typeof x==='string'?[x.split(':')[0],+x.split(':')[1]]:x)}}
function kaydetHam(w){const r=S.sinav['h'+w];put('sinav/h'+w,{...r,ans:[...r.ans],s:r.s.map(x=>typeof x==='string'?x:x.join(':'))})}
const denHtml=(a,b)=>{const D=den?.aralik(a,b)||[];return D.length?`<h3 style="margin-top:24px">AGS Sınav denemeleri</h3>${D.map(x=>`<div class="blk" style="grid-template-columns:minmax(0,1fr) auto"><div><h3>${x.ad}</h3><p>${short(parse(x.tarih))} · ${x.t.d} doğru, ${x.t.y} yanlış, ${x.t.b} boş · ${f1(net(x.t))} net</p></div><button class="q" data-dr="${x.k}">Analizi aç</button></div>`).join('')}`:''};
return{bagla:d=>{den=d},sil(k){delete S.sinav[k];sil('sinav/'+k)},ekle,hesapla(){duzelt();T=takvim()},ciz(){sinavlar();rapor()},yukle(D){const y={};D.forEach(x=>{const v=x.data();if(/^d\d+$/.test(x.id)?den?.gecerli(v):/^h\d+$/.test(x.id)?Array.isArray(v.s)&&Array.isArray(v.ans)&&v.s.length===v.ans.length&&v.s.every(q=>SINAV[String(q).split(':')[0]]?.[+String(q).split(':')[1]]):/^t-w\d+-\w\d?$/.test(x.id)&&SINAV[x.id.slice(2)])y[x.id]=JSON.parse(JSON.stringify(v))});const c=den?.acik();if(c&&S.sinav[c]&&!S.sinav[c].bitti&&!y[c]?.bitti)y[c]=S.sinav[c];S.sinav=y}}}
