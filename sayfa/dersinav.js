// Ders sonu 20 soruluk sınav: sayfada çözme, sonuç ve PDF indirme
// Sayfada üretilen PDF'i indirir: claude.ai içinde downloads, başka yerde tarayıcı indirmesi
let ind;const indirici=()=>ind??=Promise.resolve(window.claude?.use?.('downloads')).catch(()=>null);indirici();
async function pdfKaydet(yap,de){let p;try{p=yap()}catch(e){console.error(e);return de('PDF hazırlanamadı. Sayfayı yenileyip yeniden dene.')}
 const D=await indirici();if(D?.save)try{await D.save({filename:p.ad,data:p.b});return de('PDF indirildi: '+p.ad)}catch(e){return de(e?.code==='declined'?'İndirme iptal edildi.':e?.code==='rate_limited'?'Biraz bekleyip yeniden dene.':e?.code==='host_unavailable'?'Bu uygulama dosya kaydedemiyor. Sayfayı tarayıcıda aç.':'PDF indirilemedi. Sayfayı tarayıcıda açıp yeniden dene.')}
 const u=URL.createObjectURL(p.b),a=document.createElement('a');a.href=u;a.download=p.ad;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9000);de('PDF indiriliyor: '+p.ad)}
const pdfAd=(w,t,son)=>`hafta-${w}-${t.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',â:'a',î:'i',û:'u'})[c]).normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)}-${son}.pdf`;
const pdfAc=()=>{const d=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true});d.addFileToVFS('n.ttf',YAZI.n);d.addFont('n.ttf','Y','normal');d.addFileToVFS('b.ttf',YAZI.b);d.addFont('b.ttf','Y','bold');return d};
function dersSinavKur({$,esc,S,put,key,now,sinif,all,isReady,clone}){
const H='ABCDE';let ac=null,bit=0,not='';
const dk=id=>'e-'+id,kay=id=>S.sinav[dk(id)],say=(id,r)=>{const t={d:0,y:0,b:0};DSINAV[id].forEach((q,n)=>{const a=r.ans[n];a===q[2]?t.d++:a<0?t.b++:t.y++});return t};
const yaz=id=>{const r=kay(id);r.at=Date.now();put('sinav/'+dk(id),clone(r))};
function kutu(id){const Q=DSINAV[id],r=kay(id);if(!Q)return`<section class="pdfk" id="dsk"><h3>Ders sonu sınavı</h3><p>Bu dersin 20 soruluk sınavı hazırlanıyor.</p></section>`;
 const t=r?.bitti?say(id,r):null;
 return`<section class="pdfk" id="dsk"><h3>Ders sonu sınavı: 20 kolay soru</h3><p>${t?`Son sonucun: ${t.d} doğru, ${t.y} yanlış, ${t.b} boş.`:r?`Yarım kaldı, ${r.ans.filter(a=>a>=0).length} soru işaretli.`:'Dersi bitirince çöz. İstersen kâğıda basmak için PDF olarak indir, cevaplar son sayfada.'}</p><div class="row"><button data-es="coz" ${isReady()?'':'disabled'}>${t?'Yeniden çöz':r?'Devam et':'Sınavı çöz'}</button>${t?'<button class="q" data-es="bak">Sonucu gör</button>':''}<button class="q" data-es="pdf">PDF indir</button></div><p class="sm" id="esnot" role="status">${esc(not)}</p></section>`}
function sayfa(id){const Q=DSINAV[id],r=kay(id),bos=r.ans.filter(a=>a<0).length;
 if(!r.bitti)return`<h3>Ders sonu sınavı</h3><p>${Q.length} soru, süre sınırı yok. Bilmediğini boş bırak. Aynı şıkka yeniden basarsan işaret kalkar.</p>${Q.map((q,n)=>`<h3 class="soru">${n+1}. ${esc(q[0])}</h3>${q[1].map((o,j)=>`<button class="opt${r.ans[n]===j?' sec':''}" aria-pressed="${r.ans[n]===j}" data-en="${n}" data-ev="${j}">${H[j]}) ${esc(o)}</button>`).join('')}`).join('')}<div class="row"><button data-es="bitir">${bit?`${bos} soru boş, yine de bitir`:'Sınavı bitir'}</button><button class="q" data-es="kapat">Derse dön</button><button class="q" data-es="pdf">PDF indir</button></div><p class="sm" id="esnot" role="status"></p>`;
 const t=say(id,r),p=t.d/Q.length;
 return`<div class="note"><h2>${t.d} / ${Q.length} doğru</h2><p>${t.y} yanlış, ${t.b} boş. ${p>=.8?'Konunun temeli oturmuş, sıradaki derse geçebilirsin.':p>=.6?'İyi gidiyorsun. Aşağıdaki soruların çözümünü oku, yarın kısa bir tekrar yap.':'Konu henüz oturmadı. Videoyu ya da PDF özetini bir kez daha çalış, sonra sınavı yeniden çöz.'}</p></div>${t.y+t.b?'<h3>Kaçırdığın sorular ve çözümleri</h3>'+Q.map((q,n)=>r.ans[n]===q[2]?'':`<div class="note"><p><b>${n+1}. ${esc(q[0])}</b></p><p>${r.ans[n]<0?'Boş bıraktın.':`Senin cevabın ${H[r.ans[n]]}) ${esc(q[1][r.ans[n]])}.`} Doğrusu <b>${H[q[2]]}) ${esc(q[1][q[2]])}</b>.</p><p>${esc(q[3])}</p></div>`).join(''):'<p>Hepsi doğru.</p>'}<div class="row"><button data-es="kapat">Derse dön</button><button class="q" data-es="coz">Yeniden çöz</button><button class="q" data-es="pdf">PDF indir</button></div><p class="sm" id="esnot" role="status"></p>`}
function bitir(id){const r=kay(id),x=sinif.bul(id),Q=DSINAV[id];r.bitti=true;r.tarih=key(now());yaz(id);const t=say(id,r),at=Date.now();
 Q.forEach((q,n)=>{const k=id+'-e'+n;if(r.ans[n]===q[2]||r.ans[n]<0)return;const o={ders:x[1],konu:x[2],q:q[0],o:[...q[1]],c:q[2],a:q[3],sec:r.ans[n],neden:'Ders sonu sınavı',at,ok:0};S.yan=S.yan.filter(z=>z.id!==k).concat({...o,id:k});put('yanlis/'+k,o)});
 S.logs.filter(l=>l.ders===x[1]&&l.konu===x[2]&&l.rep?.n<5).forEach(l=>{l.rep={n:5,base:l.rep.base};const{id:i2,...z}=l;put('logs/'+i2,clone(z))});
 const lg={tarih:key(now()),at,ders:x[1],konu:x[2],dk:0,d:t.d,y:t.y,b:t.b,hata:'',rep:{n:0,base:key(now())}},li='l'+at;S.logs.push({...lg,id:li});put('logs/'+li,lg);all()}
function pdf(id){const Q=DSINAV[id],x=sinif.bul(id),w=/\d+/.exec(id)[0],d=pdfAc();
 const L=15,G=86,A=8,alt=280;let kol=0,y=0,ust=0;const f=(b,s,c=20)=>{d.setFont('Y',b?'bold':'normal');d.setFontSize(s);d.setTextColor(c)};
 const bas=(t,a)=>{f(1,9,90);d.text(`AGS Biyoloji · ${w}. hafta · ${x[1]}`,L,14);f(1,14);const S1=d.splitTextToSize(t,180);d.text(S1,L,22);let yy=22+S1.length*6;f(0,9,70);d.text(a,L,yy);yy+=3;d.setDrawColor(170);d.line(L,yy,195,yy);ust=y=yy+6;kol=0};
 const yer=h=>{if(y+h<=alt)return;if(kol===0){kol=1;y=ust}else{d.addPage();ust=y=16;kol=0}};
 bas(x[2]+': ders sonu sınavı','Ad soyad: ................................    Tarih: ....................    Doğru: ......  Yanlış: ......  Boş: ......');
 Q.forEach((q,n)=>{f(1,9);const s=d.splitTextToSize(`${n+1}. ${q[0]}`,G);f(0,9);const o=q[1].map((v,j)=>d.splitTextToSize(`${H[j]}) ${v}`,G-4)),h=s.length*4.2+o.reduce((a,v)=>a+v.length*4.2+.6,0)+1;yer(h);const X=L+kol*(G+A);f(1,9);d.text(s,X,y);y+=s.length*4.2+.8;f(0,9);o.forEach(v=>{d.text(v,X+3,y);y+=v.length*4.2+.6});y+=3.6});
 d.addPage();bas(x[2]+': cevap anahtarı','Önce sınavı bitir, sonra bu sayfaya bak.');
 f(1,10);for(let r=0;r<2;r++)for(let n=0;n<10;n++)d.text(`${r*10+n+1}-${H[Q[r*10+n][2]]}`,L+n*18,y+r*6);y+=17;ust=y;
 Q.forEach((q,n)=>{f(1,8.5);const c=d.splitTextToSize(`${n+1}. ${H[q[2]]}) ${q[1][q[2]]}`,G);f(0,8.5);const s=d.splitTextToSize(q[3],G);const h=(c.length+s.length)*3.9;yer(h);const X=L+kol*(G+A);f(1,8.5);d.text(c,X,y);y+=c.length*3.9;f(0,8.5,50);d.text(s,X,y);y+=s.length*3.9+2.6});
 const N=d.getNumberOfPages();for(let p=1;p<=N;p++){d.setPage(p);f(0,7.5,110);d.text('Özgün sorular, yapay zekâ ile hazırlandı. Herhangi bir kurumun ya da ÖSYM\'nin sorusu değildir.',L,290);d.text(`${p} / ${N}`,195,290,{align:'right'})}
 return{b:d.output('blob'),ad:pdfAd(w,x[2],'20-soru')}}
const indir=id=>pdfKaydet(()=>pdf(id),m=>{if($('esnot'))$('esnot').textContent=m});
document.addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t)return;const s=t.dataset,id=sinif.simdi();if(!id||!DSINAV[id])return;
 if(s.en!==undefined&&isReady()){const r=kay(id),n=+s.en,v=+s.ev;r.ans[n]=r.ans[n]===v?-1:v;bit=0;yaz(id);document.querySelectorAll(`[data-en="${n}"]`).forEach(b=>{const k=+b.dataset.ev===r.ans[n];b.classList.toggle('sec',k);b.setAttribute('aria-pressed',k)})}
 else if(s.es==='pdf')indir(id);
 else if(s.es==='coz'&&isReady()){sinif.sus();if(!kay(id)||kay(id).bitti){S.sinav[dk(id)]={ans:DSINAV[id].map(()=>-1),bitti:false};yaz(id)}ac=id;bit=0;sinif.ciz();$('derslik').scrollIntoView()}
 else if(s.es==='bak'){ac=id;sinif.ciz();$('derslik').scrollIntoView()}
 else if(s.es==='kapat'){ac=null;bit=0;sinif.ciz();$('dsk')?.scrollIntoView({block:'center'})}
 else if(s.es==='bitir'&&isReady()){if(!bit&&kay(id).ans.some(a=>a<0)){bit=1;t.textContent=`${kay(id).ans.filter(a=>a<0).length} soru boş, yine de bitir`;return}bit=0;bitir(id);sinif.ciz();$('derslik').scrollIntoView()}});
return{konum(v){if(v===undefined)return ac;ac=v;bit=0},kutu,sayfa,acik:id=>{if(ac&&ac!==id)ac=null;return ac===id&&!!kay(id)},sonuc:id=>{const r=kay(id);return r?.bitti?say(id,r):null},pdf}}
