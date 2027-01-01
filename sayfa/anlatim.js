// Uzun konu anlatımı: sayfada okuma ve PDF
function anlatimKur({$,esc,sinif,hafta=()=>1}){let ac=null,oku=null,hf=null,de='';
const coz=id=>{const B=[];KONU[id].split('\n').forEach(l=>{const t=l[0],v='=-!?'.includes(t)?l.slice(1).trim():l,s=B[B.length-1];
 if(t==='|'){const c=l.slice(1).split('|');s?.t==='|'?s.v.push(c):B.push({t,v:[c]})}else if(t==='-'&&l[1]===' ')s?.t==='-'?s.v.push(v):B.push({t,v:[v]});else if('=!'.includes(t))B.push({t,v});else if(t==='?')B.push({t,v:v.split('||')});else B.push({t:'p',v:l})});return B};
const ned=v=>{const m=/^([^:.?]{2,45}): /.exec(v);return m?[m[1]+':',v.slice(m[0].length)]:['',v]};
const sure=id=>Math.max(5,Math.round(KONU[id].split(/\s+/).length/110/5)*5);
function kutu(id){return KONU[id]?`<section class="pdfk" id="ank"><h3>Detaylı konu anlatımı</h3><p>Konunun sıfırdan, uzun anlatımı: tablolar, örnekler, sık yapılan hatalar ve kendini yoklama soruları. Okuması yaklaşık ${sure(id)} dakika.</p><div class="row"><button data-an="oku">Oku</button><button class="q" data-an="pdf">PDF indir</button></div><p class="sm annot" role="status"></p></section>`:`<section class="pdfk" id="ank"><h3>Detaylı konu anlatımı</h3><p>Bu dersin uzun anlatımı hazırlanıyor. O zamana kadar aşağıdaki PDF kaynaklardan çalışabilirsin.</p></section>`}
function sayfa(id,liste){const d=`<div class="row"><button class="q" data-an="kapat">${liste?'Listeye dön':'Derse dön'}</button><button class="q" data-an="pdf"${liste?` data-ai="${id}"`:''}>PDF indir</button>${liste?`<button class="q" data-ders="${id}">Derse gir</button>`:''}</div>`;
 return`<article class="anlat">${d}<p class="sm annot" role="status"></p>${coz(id).map(({t,v})=>t==='='?`<h3>${esc(v)}</h3>`:t==='!'?`<div class="note"><p><b>Dikkat:</b> ${esc(v)}</p></div>`:t==='-'?`<ul>${v.map(x=>{const[a,b]=ned(x);return`<li>${a?`<b>${esc(a)}</b> `:''}${esc(b)}</li>`}).join('')}</ul>`:t==='|'?`<div class="scroll"><table><thead><tr>${v[0].map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${v.slice(1).map(r=>`<tr>${r.map((c,j)=>`<td>${j?esc(c):`<b>${esc(c)}</b>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:t==='?'?`<details><summary>${esc(v[0])}</summary><p>${esc(v[1])}</p></details>`:`<p>${esc(v)}</p>`).join('')}${d}<p class="sm">Bu anlatımı yapay zekâ hazırladı, bir öğretmen denetlemedi. Çelişki görürsen ders kitabını esas al.</p></article>`}
function pdf(id){const x=sinif.bul(id),w=/\d+/.exec(id)[0],d=pdfAc(),L=18,W=174,alt=279,hh=1.42*.3528;let y=0;
 const f=(b,s,c=25)=>{d.setFont('Y',b?'bold':'normal');d.setFontSize(s);d.setTextColor(...[].concat(c))},yer=h=>{if(y+h>alt){d.addPage();y=18}};
 const yaz=(t,s,{b=0,g=0,c=25,son=2.4}={})=>{f(b,s,c);const S=d.splitTextToSize(t,W-g),k=s*hh;S.forEach((r,n)=>{yer(n||S.length<2?k:2*k);f(b,s,c);d.text(r,L+g,y);y+=k});y+=son};
 // başlığı kalın, devamı normal madde
 const madde=(t,s)=>{const[a,b]=ned(t),g=5,k=s*hh;f(1,s);const aw=a?d.getTextWidth(a+' '):0;f(0,s);const K=b.split(' '),S=[];let sat='',ilk=1;K.forEach(q=>{const de=sat?sat+' '+q:q;if(d.getTextWidth(de)>W-g-(ilk?aw:0)&&sat){S.push(sat);sat=q;ilk=0}else sat=de});S.push(sat);yer(Math.min(S.length,2)*k);f(0,s);d.text('•',L+1,y);if(a){f(1,s);d.text(a,L+g,y)}S.forEach((r,n)=>{if(n)yer(k);f(0,s);d.text(r,L+g+(n?0:aw),y);y+=k});y+=1.1};
 const tablo=R=>{const s=8.8,k=s*hh,n=R[0].length,P=1.8;f(1,s);const en=R[0].map((_,j)=>Math.max(...R.map(r=>Math.min(d.getTextWidth(r[j]),62)))+2*P+1),mn=R[0].map((_,j)=>Math.max(...R.map(r=>Math.max(...r[j].split(' ').map(q=>d.getTextWidth(q)))))+2*P+.6);let T=en.reduce((a,b)=>a+b,0);
  let g;if(T<=W)g=en.map(e=>e+(W-T)/n);else{const M=mn.reduce((a,b)=>a+b,0),F=en.map((e,j)=>Math.max(e-mn[j],0)),FT=F.reduce((a,b)=>a+b,0)||1;g=mn.map((m,j)=>m+F[j]/FT*(W-M))}
  const sat=(r,bas)=>{const H=r.map((c,j)=>{f(bas||!j,s);return d.splitTextToSize(c,g[j]-2*P)}),h=Math.max(...H.map(q=>q.length))*k+2.6;if(y+h>alt+2){d.addPage();y=18;if(!bas)sat(R[0],1)}let X=L;const ust=y-3.4;if(bas){d.setFillColor(231,240,235);d.rect(L,ust,W,h,'F')}H.forEach((q,j)=>{f(bas||!j,s);d.text(q,X+P,y+.6);X+=g[j]});d.setDrawColor(190);d.line(L,ust+h,L+W,ust+h);y+=h};
  y+=1.6;yer(18);sat(R[0],1);R.slice(1).forEach(r=>sat(r,0));y+=2.6};
 f(1,9,90);d.text(`AGS Biyoloji · ${w}. hafta · ${x[1]}`,L,16);y=25;yaz(x[2],17,{b:1,son:-1});f(0,9,90);d.text('Detaylı konu anlatımı',L,y+1);y+=5;d.setDrawColor(150);d.line(L,y,L+W,y);y+=8;
 const C=[];coz(id).forEach(({t,v})=>{if(t==='='){y+=2.4;yer(16);yaz(v,12.5,{b:1,c:[18,74,58],son:1.2})}
  else if(t==='-'){v.forEach(q=>madde(q,10));y+=1.4}
  else if(t==='|')tablo(v)
  else if(t==='!'){f(1,9.8);const S=d.splitTextToSize('Dikkat: '+v,W-9),k=9.8*hh,h=S.length*k+4;yer(h+2);d.setFillColor(253,241,224);d.rect(L,y-3.6,W,h,'F');d.setFillColor(240,140,40);d.rect(L,y-3.6,1.4,h,'F');f(1,9.8);S.forEach(r=>{d.text(r,L+4.5,y+1);y+=k});y+=6}
  else if(t==='?'){C.push(v[1]);yaz(`${C.length}. ${v[0]}`,10,{son:1.4})}else yaz(v,10)});
 if(C.length){y+=3;yer(20);yaz('Kendini yokla: cevaplar',11,{b:1,son:1});C.forEach((c,n)=>yaz(`${n+1}. ${c}`,9,{c:70,son:.8}))}
 const N=d.getNumberOfPages();for(let p=1;p<=N;p++){d.setPage(p);f(0,7.5,110);d.text('Özgün anlatım, yapay zekâ ile hazırlandı. Herhangi bir kurumun yayını değildir.',L,290);d.text(`${p} / ${N}`,L+W,290,{align:'right'})}
 return{b:d.output('blob'),ad:pdfAd(w,x[2],'konu-anlatimi')}}
// Üst menüdeki "Konu anlatımı" sekmesi: bütün derslerin anlatımı, sınav PDF'i ve MEB özetleri
const meb=id=>(PDFK[id]||[]).map(([t,u,k])=>`<a href="${k==='o'?'https://ogmmateryal.eba.gov.tr/panel/upload/fasikul/'+u+'.pdf':esc(u)}" target="_blank" rel="noopener">${esc(t)}</a> <span class="sm">${k==='o'?'MEB özeti':esc(k)}</span>`);
function ciz(){const el=$('konular');if(!el)return;if(oku){if(el.dataset.ac!==oku){el.innerHTML=`<h2>${esc(sinif.bul(oku)[2])}</h2>`+sayfa(oku,1);el.dataset.ac=oku}return}
 delete el.dataset.ac;const A=sinif.hepsi(),H=x=>+/\d+/.exec(x[0])[0],h=hf??(de?0:Math.min(Math.max(hafta(),1),13)),L=A.filter(x=>(!h||H(x)===h)&&(!de||x[1]===de)),D=[...new Set(A.map(x=>x[1]))];
 el.innerHTML=`<h2>Konu anlatımı ve PDF'ler</h2><p>Her dersin uzun anlatımını burada okuyabilir ya da PDF olarak indirebilirsin. ${A.filter(x=>KONU[x[0]]).length} / ${A.length} dersin uzun anlatımı hazır. Kalanlar sırayla ekleniyor, o zamana kadar MEB özetlerini aç.</p><div class="row"><label>Hafta <select id="khf"><option value="0"${h?'':' selected'}>Hepsi</option>${Array.from({length:13},(_,n)=>`<option value="${n+1}"${h===n+1?' selected':''}>${n+1}. hafta</option>`).join('')}</select></label><label>Ders <select id="kde"><option value="">Hepsi</option>${D.map(d=>`<option${d===de?' selected':''}>${d}</option>`).join('')}</select></label></div>${L.length?L.map(x=>{const i=x[0],M=meb(i);return`<div class="blk" data-kk="${i}" style="grid-template-columns:minmax(0,1fr)"><div><p class="sm">${H(x)}. hafta · ${x[1]}</p><h3>${esc(x[2])}</h3><div class="row" style="margin:8px 0">${KONU[i]?`<button data-ao="${i}">Oku</button><button class="q" data-an="pdf" data-ai="${i}">Anlatım PDF</button>`:'<span class="sm">Uzun anlatımı hazırlanıyor</span>'}${DSINAV[i]?`<button class="q" data-ap="${i}">20 soru PDF</button>`:''}</div><p class="sm annot" role="status"></p>${M.length?`<p class="kmeb">${M.join('<br>')}</p>`:''}</div></div>`}).join(''):'<p>Bu haftada bu dersten konu yok.</p>'}`}
document.addEventListener('change',e=>{if(e.target.id==='khf')hf=+e.target.value;else if(e.target.id==='kde'){de=e.target.value;if(de)hf=0}else return;const i=e.target.id;ciz();$(i)?.focus()});
document.addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t)return;const s=t.dataset,not=m=>{const e=(t.closest('[data-kk],section.pdfk,article')||document).querySelector('.annot');if(e)e.textContent=m};
 if(s.ao){oku=s.ao;ciz();scrollTo(0,0);return}
 if(s.ap)return pdfKaydet(()=>sinif.ds().pdf(s.ap),not);
 if(!s.an)return;const lis=!!t.closest('#konular'),id=s.ai||sinif.simdi();
 if(s.an==='kapat'&&lis){const o=oku;oku=null;ciz();document.querySelector(`[data-kk="${o}"]`)?.scrollIntoView({block:'center'});return}
 if(!id||!KONU[id])return;
 if(s.an==='pdf')pdfKaydet(()=>pdf(id),not);
 else if(s.an==='oku'){sinif.sus();ac=id;sinif.ciz();$('derslik').scrollIntoView()}
 else{ac=null;sinif.ciz();$('ank')?.scrollIntoView({block:'center'})}});
return{kutu,sayfa,ciz,acik:id=>{if(ac&&ac!==id)ac=null;return ac===id},pdf}}
