/* ===== Tata letak menu + Checklist Umroh =====
   - Doa & dzikir disatukan ke tiap tahap (Ihram, Thawaf, Maqam, Sa'i); menu Kumpulan Doa dihapus
   - Penghitung putaran thawaf -> menu Thawaf, penghitung sa'i -> menu Sa'i; menu Penghitung dihapus
   - Kesalahan Umum & Larangan/Fidyah dipindah ke depan, setelah Ringkasan
   - Itinerary dihapus, diganti Checklist Umroh (tanpa Mesir) */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const load=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const nav=$('#nav');

/* ---------- 1. Penghitung pindah ke Thawaf & Sa'i ---------- */
const alat=$('#v-alat');
if(alat){
  const cards=[...alat.querySelectorAll(':scope>.card')];
  const tCard=cards.find(c=>c.querySelector('#tAdd')),sCard=cards.find(c=>c.querySelector('#sAdd'));
  if(tCard){
    tCard.querySelector('h3').innerHTML='<span class="tag">Alat</span>Penghitung Putaran Thawaf · 7 Putaran';
    const peta=$('#kaabahFig'),blk=peta&&(peta.closest('#v-thawaf>.grid')||peta.closest('.card'));
    if(blk)blk.after(tCard);else $('#v-thawaf').appendChild(tCard);
  }
  if(sCard){
    sCard.querySelector('h3').innerHTML='<span class="tag">Alat</span>Penghitung Lintasan Sa\'i · 7 Lintasan';
    const peta=$('#saiFig'),blk=peta&&peta.closest('.card');
    if(blk)blk.after(sCard);else $('#v-sai').appendChild(sCard);
  }
  alat.remove();
}
/* tautan lama ke menu yang dihapus */
$$('#v-thawaf p.muted').forEach(p=>{if(p.querySelector('[data-go="alat"]'))p.innerHTML='Kesalahan seputar thawaf (3.3.7) dirangkum di modul <a href="#kesalahan" data-go="kesalahan" style="color:var(--accent)">Kesalahan Umum</a>. Penghitung putaran ada di bagian atas menu ini.'});
$$('#v-sai p.muted').forEach(p=>{if(p.querySelector('[data-go="doa"]'))p.innerHTML='Dilakukan di Shafa dan di Marwah, sambil menghadap kiblat. Bacaan dzikir lengkap ada di bagian bawah menu ini.'});

/* ---------- 2. Doa yang belum ada di tahapnya ---------- */
const doa=(t,ar,lat,arti,src)=>`<div class="doa"><div class="head"><b>${t}</b><button class="copy" data-copy="${ar}">Salin</button></div><div class="ar">${ar}</div><div class="lat">${lat}</div><div class="arti">"${arti}"</div>${src?`<div class="src">${src}</div>`:''}</div>`;
const talb=$('#v-ihram>.doa');
if(talb)talb.insertAdjacentHTML('beforebegin',doa('Niat Umroh','لَبَّيْكَ عُمْرَةً',"Labbaika 'umratan / Allahumma labbaika 'umratan",'Ya Allah, aku memenuhi panggilan-Mu untuk menjalankan umroh.'));
const sapu=[...$$('#v-thawaf .doa')].find(d=>/Rabban/.test(d.textContent));
if(sapu)sapu.insertAdjacentHTML('beforebegin',doa('Memulai Setiap Putaran (sejajar Hajar Aswad)','بِسْمِ اللهِ، اَللهُ أَكْبَرُ','Bismillah, Allahu Akbar','Dengan nama Allah, Allah Maha Besar.')+'<div style="height:10px"></div>');
const dv=$('#v-doa');if(dv)dv.remove();

/* ---------- 3. Checklist Umroh (indeks lama dipertahankan agar centang tidak hilang) ---------- */
const KEY='umroh:bawa';let bawa=load(KEY);
const IT={0:'Paspor (masa berlaku > 6 bulan) & visa umroh',11:'Kartu vaksin meningitis (ICV / buku kuning)',12:'Bukti terdaftar di Siskopatuh (Kemenag)',1:'Tiket pesawat pergi–pulang',2:'Tiket kereta cepat Haramain (Makkah → Madinah)',3:'Voucher hotel Makkah & Madinah',13:'eSIM / kartu data untuk Arab Saudi',
  4:'Kain ihram / pakaian ihram & sabuk',5:'Sandal, tas kecil, botol minum',6:'Obat-obatan pribadi',7:'Uang Riyal Saudi',8:'Adaptor colokan & power bank',10:'Timbang koper sesuai batas bagasi maskapai'};
const GR=[['Dokumen & Tiket',[0,11,12,1,2,3,13]],['Perlengkapan',[4,5,6,7,8,10]]];
const ALL=GR.flatMap(g=>g[1]);
const sec=document.createElement('section');sec.className='view';sec.id='v-cek';
$('#v-ringkasan').after(sec);
function render(){
  const n=ALL.filter(i=>bawa[i]).length,p=Math.round(n/ALL.length*100);
  sec.innerHTML=`<div class="band"><span>Checklist Persiapan Umroh</span><span>Dokumen & perlengkapan</span></div>
  <div class="kpis"><div class="kpi"><span class="eyebrow">Siap dibawa</span><span class="v" style="color:var(--accent)">${n}/${ALL.length}</span><span class="d">${p===100?'Alhamdulillah, semua sudah siap':'Centang yang sudah disiapkan'}</span><div class="bar"><i style="width:${p}%;background:var(--accent)"></i></div></div></div>
  <div class="grid g2">${GR.map(g=>`<div class="card"><h3>${g[0]}</h3><div class="check">${g[1].map(i=>`<label><input type="checkbox" data-b="${i}"${bawa[i]?' checked':''}><span>${IT[i]}</span></label>`).join('')}</div></div>`).join('')}</div>
  <p class="figcap" style="margin-top:12px">Centang tersimpan di HP/perangkat masing-masing jamaah. <a href="#" id="cekReset" style="color:var(--accent)">Hapus semua centang</a></p>`;
}
render();
sec.addEventListener('change',e=>{const x=e.target;if(x.dataset.b){bawa[x.dataset.b]=x.checked;put(KEY,bawa);render()}});
let armed=false;
sec.addEventListener('click',e=>{if(e.target.id!=='cekReset')return;e.preventDefault();
  if(!armed){armed=true;e.target.textContent='Yakin? Ketuk lagi';setTimeout(()=>{armed=false;const r=$('#cekReset');if(r)r.textContent='Hapus semua centang'},3000)}
  else{armed=false;bawa={};put(KEY,bawa);render()}});

/* ---------- 4. Urutan menu ---------- */
const btn=v=>nav.querySelector(`button[data-v="${v}"]`);
['doa','alat'].forEach(v=>{const b=btn(v);if(b)b.remove()});
const defs=document.querySelector('svg defs');
if(defs)defs.insertAdjacentHTML('beforeend','<symbol id="i-chk" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 9l2 2 4-4M8 15h8"/></symbol>');
const cb=document.createElement('button');cb.dataset.v='cek';cb.innerHTML='<svg><use href="#i-chk"/></svg>Checklist Umroh';
const r=btn('ringkasan');
r.after(cb);cb.after(btn('kesalahan'));btn('kesalahan').after(btn('larangan'));
const grps=[...nav.querySelectorAll('.nav-group')];
grps.forEach(g=>{if(/Referensi/i.test(g.textContent))g.remove()});
function open(){
  $$('.view').forEach(v=>v.classList.toggle('on',v===sec));
  $$('#nav button').forEach(x=>x.classList.toggle('on',x===cb));
  $('#vtitle').textContent='Checklist Umroh';$('#vsub').textContent='Dokumen & perlengkapan yang perlu disiapkan sebelum berangkat';
  if(window.innerWidth<860)cb.scrollIntoView({inline:'center',block:'nearest'});
  try{history.replaceState(null,'','#cek')}catch(e){}
}
cb.onclick=()=>{open();window.scrollTo({top:0})};
/* hash lama */
const h=window.__h0;
const go=v=>{const b=btn(v);if(b)b.click()};
if(h==='cek'||h==='itinerary')open();
else if(h==='alat')go('thawaf');
else if(h==='doa')go('ihram');
})();
