// Streamlit sürümüne özel ekler: sesli anlatım, sayfa içinde video, yedekleme.
{
window.YAYIN='streamlit';
// Sahibi başka sitede oynatmaya izin vermeyen videolar: YouTube'da açılır. Dr. Biyoloji'nin neredeyse tüm videoları da böyle.
const KAPALI=new Set('E36cG6VTmPA c_hxtT8aAME Ibl9i-dhoIw flUWKmeAShA 39Ey5rtnLIY lqhYxj9Cts8 NJiNLzcKbRI uePn0GeiQGc Z4QSrXkkHqk _3aAkSkvNPc UbbyKptspmE tJWTQd7T5Vc daAQxQJy9Mk sDMw3uCBhUg hc-HAIR-QLo MLySVa6slMQ swibhwxxi0w n_dary-hevE zP87siP2nt4 kZDiJvkMagg ISe-cElTC88 TzG7_jpYVwI L5ZkTF0AdCg cfpX1TLKr5I BhiE1QlOwxA t0DR1Z3GRTI jPVTBKdBYHw wLWxYpWK8es 5AifJsc1wdg _qZJM0P8Lmk C0Mo8REVrJU rHkrzq2pr-8 0f31VafhDjA yQYSwXn_MxI UFh8MPe572g Tym8P9T3tVQ 4v7tLbUndnk AOe5_ibgxyo Oq9Zk0-BI54 2Vt-OklB5n8 sqsjSx1d1Ao ymLvyLld3cs FmvDygiFMFM 9ra55hD5WA4 use6aZRf4EY E_VH2Ew9JfE fO5ErlbFFKg bKI5ByFwAlM mG1z95VN2o0 DEyqjIq0zo8 PX4pCNoKWZg Wz6ioJIh8AE'.split(' '));
window.icerde=v=>v[2]!=='Dr. Biyoloji'&&!KAPALI.has(v[1]);
const sesler=()=>new Promise(r=>{const g=()=>speechSynthesis.getVoices();if(g().length)return r(g());const t=setTimeout(()=>r(g()),1500);speechSynthesis.addEventListener('voiceschanged',()=>{clearTimeout(t);r(g())},{once:true})});
const tr=v=>/^tr/i.test(v.lang);
async function sesMotoru(){if(!('speechSynthesis'in window))return null;const v=(await sesler()).find(tr);if(!v)return null;
 let satir=null,kes=null,hiz=1;
 const durdur=()=>{const k=kes;kes=null;speechSynthesis.cancel();k?.({code:'stopped'})};
 return{languages:async()=>['tr'],onLine:f=>{satir=f},setRate:h=>{hiz=h},stop:async()=>durdur(),
  speak:(a,o)=>{durdur();hiz=o?.rate||1;return new Promise((ok,no)=>{let i=0;kes=no;const benim=no;
   const sonra=()=>{if(kes!==benim)return;if(i>=a.length){kes=null;return ok()}const x=a[i++],u=new SpeechSynthesisUtterance(x.text);u.lang='tr-TR';u.voice=v;u.rate=hiz;window.__u=u;satir?.({id:x.id});u.onend=sonra;u.onerror=e=>{if(kes===benim){kes=null;no({code:'unavailable'})}};speechSynthesis.speak(u)};sonra()})}}}
window.claude={use:async n=>n==='tts'?sesMotoru():null};
addEventListener('click',e=>{const a=e.target.closest?.('a');if(!a)return;const h=a.getAttribute('href')||'';
 if(h[0]==='#'){e.preventDefault();location.hash=h;return}
 const m=/youtube\.com\/watch\?v=([\w-]{11})/.exec(h);if(!m||!a.closest('.vid')||a.dataset.dis||!icerde(Object.values(VIDEO).flat().find(v=>v[1]===m[1])||[0,m[1]]))return;
 e.preventDefault();const k=a.parentElement,acik=k.querySelector('.oynatici');document.querySelectorAll('.oynatici').forEach(x=>x.remove());if(acik)return;
 const d=document.createElement('div');d.className='oynatici';const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+m[1]+'?autoplay=1&rel=0&hl=tr';f.title=a.textContent;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
 const y=document.createElement('a');y.href=h;y.target='_blank';y.rel='noopener';y.dataset.dis=1;y.textContent="Açılmazsa YouTube'da izle";const p=document.createElement('p');p.className='sm';p.append(y);d.append(f,p);k.append(d)},true);
const css=document.createElement('style');/* Streamlit'in sağ alttaki kendi düğmesi (Manage app / Hosted with) alt çubuğu örtmesin */
css.textContent='@media(max-width:940px){:root{--dip:48px!important}}.oynatici{margin-top:10px;max-width:760px}.oynatici iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:10px;background:#000;display:block}';document.head.append(css);
addEventListener('DOMContentLoaded',()=>{const K='ags-biyoloji-kayit',b=document.createElement('div');b.innerHTML='<h2 style="margin-top:36px">Kayıtlarını yedekle</h2><p>İşaretlerin ve cevapların yalnızca bu tarayıcıda durur. Başka bir bilgisayara ya da telefona geçerken yedeği indirip orada geri yükle.</p><div class="row"><button class="q" id="yedek">Yedeği indir</button><button class="q" id="yukle">Yedeği geri yükle</button><input type="file" id="ydosya" accept=".json,application/json" hidden></div><p id="ynot" role="status"></p>';
 document.getElementById('s-kayit').append(b);const $=i=>document.getElementById(i),not=m=>$('ynot').textContent=m;
 $('yedek').onclick=()=>{try{const u=URL.createObjectURL(new Blob([localStorage.getItem(K)||'{}'],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='ags-yedek.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);not('Yedek indirildi.')}catch{not('Yedek alınamadı.')}};
 $('yukle').onclick=()=>$('ydosya').click();
 $('ydosya').onchange=async()=>{const f=$('ydosya').files[0];if(!f)return;try{const x=JSON.parse(await f.text());if(!x||typeof x!=='object'||Array.isArray(x)||!Object.keys(x).every(k=>/^(days|logs|meta|ders|uretilen|yanlis|sinav)\/[\w.-]+$/.test(k)&&x[k]&&typeof x[k]==='object'))throw 0;const eski=JSON.parse(localStorage.getItem(K)||'{}');localStorage.setItem(K,JSON.stringify({...eski,...x}));window.__geri=1;window.__yenile()}catch{not('Bu dosya geçerli bir yedek değil. Hiçbir kayıt değişmedi.')}}});
window.__yenile=()=>{try{parent.location.reload()}catch{document.getElementById('ynot').textContent='Yedek yüklendi. Görmek için sayfayı yenile.'}};
}
