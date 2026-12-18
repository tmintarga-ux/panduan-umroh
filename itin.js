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
$$('#v-thawaf p.muted').forEach(p=>{if(p.querySelector('[data-go="alat"]'))p.innerHTML='Kesalahan seputar thawaf (3.1.3.7) dirangkum di modul <a href="#kesalahan" data-go="kesalahan" style="color:var(--accent)">Kesalahan Umum</a>. Penghitung putaran ada di bagian atas menu ini.'});
$$('#v-sai p.muted').forEach(p=>{if(p.querySelector('[data-go="doa"]'))p.innerHTML='Dilakukan di Shafa dan di Marwah, sambil menghadap kiblat. Bacaan dzikir lengkap ada di bagian bawah menu ini.'});

/* ---------- 2. Doa yang belum ada di tahapnya ---------- */
const doa=(t,ar,lat,arti,src)=>`<div class="doa"><div class="head"><b>${t}</b><button class="copy" data-copy="${ar}">Salin</button></div><div class="ar">${ar}</div><div class="lat">${lat}</div><div class="arti">"${arti}"</div>${src?`<div class="src">${src}</div>`:''}</div>`;
const talb=$('#v-ihram>.doa');
if(talb)talb.insertAdjacentHTML('beforebegin',doa('Niat Umroh','لَبَّيْكَ عُمْرَةً',"Labbaika 'umratan / Allahumma labbaika 'umratan",'Ya Allah, aku memenuhi panggilan-Mu untuk menjalankan umroh.'));
const sapu=[...$$('#v-thawaf .doa')].find(d=>/Rabban/.test(d.textContent));
if(sapu)sapu.insertAdjacentHTML('beforebegin',doa('Memulai Setiap Putaran (sejajar Hajar Aswad)','بِسْمِ اللهِ، اَللهُ أَكْبَرُ','Bismillah, Allahu Akbar','Dengan nama Allah, Allah Maha Besar.')+'<div style="height:10px"></div>');
const dv=$('#v-doa');if(dv)dv.remove();

/* ---------- 1b. Ringkasan: KPI angka dihapus, keterangannya pindah ke bawah Alur Ibadah ---------- */
const rk=$('#v-ringkasan>.kpis');
const jr=$('#journey');
if(rk)rk.remove();
if(jr){
  /* keterangan di bawah tiap tahap, sesuai kegiatannya (data-go) */
  const K={ihram:[['Sebelum lewat miqat','Mandi di hotel, bandara, stasiun atau masjid miqat, lalu pakai ihram. Jangan setelah lewat miqat.','var(--accent)']],
   miqat:[['Sebelum lewat miqat','Setelah pakai ihram, ucapkan niat','var(--gold)'],['Sesudah lewat miqat','Disunahkan bertalbiyah sepanjang jalan sampai masuk Masjidil Haram','var(--good)']],
   thawaf:[['7 putaran','Mulai sejajar Hajar Aswad (tandanya lampu hijau di dinding seberang), Ka\'bah di sisi kiri','var(--blue)'],['Ramal 3 dari 7 putaran','Laki-laki berjalan cepat di 3 putaran pertama, jika tidak penuh/padat','var(--warn)']],
   maqam:[['Shalat sunah 2 rakaat','Membaca Al-Kafirun & Al-Ikhlas','var(--good)']],
   sai:[['4 + 3 lintasan','Shafa → Marwah 4×, Marwah → Shafa 3×','var(--gold)'],['Dzikir & doa di bukit 3 + 2','Dzikir 3 kali, doa 2 kali, berselang','var(--accent)']]};
  const st2=document.createElement('style');st2.textContent='.jstep .jk{display:block;margin-top:6px;padding:6px 8px;border-radius:9px;background:var(--panel2);border:1px solid var(--line);text-align:left;font-size:.72rem;line-height:1.35;width:100%}.jstep .jk+.jk{margin-top:4px}.jstep .jk b{display:block;font-size:.74rem}.jstep .jk span{color:var(--muted)}';document.head.appendChild(st2);
  $$('#journey .jstep').forEach(s=>{const k=s.querySelector('b').textContent==='Masuk Masjid'?null:K[s.dataset.go];if(k)s.insertAdjacentHTML('beforeend',k.map(x=>`<span class="jk" style="border-left:3px solid ${x[2]}"><b style="color:${x[2]}">${x[0]}</b><span>${x[1]}</span></span>`).join(''))});
}

/* ---------- 2a. Pola dzikir & doa di bukit: keterangan tiap langkah ---------- */
const pat=$('#pattern');
if(pat){
  const DZ='Takbir 3× & tahlil',DO='Bebas, atau pilih <a href="#lsCard" class="lsgo" style="color:var(--accent)">referensi doa tiap lintasan</a>';
  const P=[['Dzikir',DZ],['Doa',DO],['Dzikir',DZ],['Doa',DO],['Dzikir',DZ]];
  pat.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:6px 0 14px';
  pat.innerHTML=P.map((x,i)=>`<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px"><span class="pill ${x[0]==='Dzikir'?'s':'w'}" style="font-size:.8rem;padding:6px 12px;margin:0">${i+1}. ${x[0]}</span><small class="muted" style="font-size:.76rem;line-height:1.35;padding-left:4px">${x[1]}</small></div>`).join('');
  pat.addEventListener('click',e=>{const a=e.target.closest('.lsgo');if(!a)return;e.preventDefault();const c=$('#lsCard');if(c)c.scrollIntoView({behavior:'smooth',block:'start'})});
}

/* ---------- 2b. Miqat bila ke Madinah dulu (mobil / kereta cepat) ---------- */
const vm=$('#v-miqat');
if(vm)vm.insertAdjacentHTML('beforeend',`<div class="card" style="margin-top:16px">
<h3><span class="tag">2.4</span>Jika ke Madinah Dulu, Lalu Umroh ke Makkah</h3>
<p class="lead" style="margin-top:-2px">Kota Madinah berada di luar miqat. Jamaah yang berangkat dari Madinah ke Makkah untuk umroh berniat di miqat <b>Dzulhulaifah (Masjid Bir Ali)</b>, sekitar 11 km dari Masjid Nabawi (±15 menit berkendara). Niat tidak diucapkan di hotel, tetapi saat sampai di Bir Ali atau ketika melintasi zonanya.</p>
<svg class="fig" viewBox="0 0 760 210" role="img" aria-label="Rute Madinah ke Makkah: mobil berhenti di Masjid Bir Ali, kereta cepat melintasi zona miqat Dzulhulaifah">
<defs><linearGradient id="mz" x1="0" x2="1"><stop offset="0" stop-color="var(--gold)" stop-opacity="0"/><stop offset=".5" stop-color="var(--gold)" stop-opacity=".22"/><stop offset="1" stop-color="var(--gold)" stop-opacity="0"/></linearGradient></defs>
<rect x="215" y="14" width="110" height="168" fill="url(#mz)"/>
<line x1="270" y1="14" x2="270" y2="182" stroke="var(--gold)" stroke-width="2" stroke-dasharray="6 5"/>
<text x="270" y="200" text-anchor="middle" class="lbl" style="fill:var(--gold)">Zona Miqat Dzulhulaifah</text>
<path d="M70 70 L700 70" stroke="var(--accent)" stroke-width="3" fill="none"/>
<path d="M70 130 L700 130" stroke="var(--blue)" stroke-width="3" stroke-dasharray="10 6" fill="none"/>
<circle cx="70" cy="70" r="9" fill="var(--panel2)" stroke="var(--accent)" stroke-width="3"/><circle cx="70" cy="130" r="9" fill="var(--panel2)" stroke="var(--blue)" stroke-width="3"/>
<text x="70" y="46" text-anchor="middle" class="lbl">Hotel Madinah</text><text x="70" y="158" text-anchor="middle" class="sm">Stasiun Madinah</text>
<circle cx="270" cy="70" r="13" fill="var(--gold)"/><text x="270" y="74" text-anchor="middle" class="lbl" style="fill:#1b1503;font-size:10px">Niat</text>
<text x="284" y="44" class="sm">Mobil/bus berhenti di Masjid Bir Ali</text>
<circle cx="270" cy="130" r="13" fill="var(--gold)"/><text x="270" y="134" text-anchor="middle" class="lbl" style="fill:#1b1503;font-size:10px">Niat</text>
<text x="400" y="122" class="sm">Kereta tidak berhenti; niat saat melintasi zona</text>
<text x="520" y="62" class="sm">Talbiyah sepanjang jalan</text>
<rect x="676" y="82" width="40" height="36" fill="var(--kaabah)" stroke="var(--kaabah-band)"/><rect x="676" y="90" width="40" height="5" fill="var(--kaabah-band)"/>
<text x="696" y="160" text-anchor="middle" class="lbl">Makkah</text>
<text x="120" y="96" class="sm">Mobil / bus</text><text x="120" y="152" class="sm" style="fill:var(--blue)">Kereta cepat Haramain</text>
</svg>
<div class="grid g2" style="margin-top:8px">
<div class="card" style="margin:0"><h3>Naik Mobil / Bus</h3><ol class="steps">
<li class="ok"><span class="n">1</span><div>Di hotel: mandi sunah, pakai wewangian di badan, lalu kenakan pakaian ihram. <span class="pill l">Laki-laki</span> tanpa pakaian dalam.</div></li>
<li class="ok"><span class="n">2</span><div>Berhenti di <b>Masjid Bir Ali</b>. Shalat wajib bila sudah masuk waktunya; jika tidak, shalat sunah wudhu atau tahiyatul masjid.</div></li>
<li class="ok"><span class="n">3</span><div>Kembali ke kendaraan, ucapkan niat <b>"Labbaika 'umratan"</b>, lalu bertalbiyah sepanjang jalan ke Makkah.</div></li>
<li class="ok"><span class="n">4</span><div>Lansia atau yang sulit turun boleh berniat dari dalam kendaraan saat di Bir Ali; niatnya tetap sah.</div></li>
</ol></div>
<div class="card" style="margin:0"><h3>Naik Kereta Cepat Haramain</h3><ol class="steps">
<li class="ok"><span class="n">1</span><div>Siapkan ihram di hotel sebelum ke stasiun: mandi, wewangian di badan, kenakan pakaian ihram. Pakaian biasa simpan di tas.</div></li>
<li class="ok"><span class="n">2</span><div>Kereta <b>tidak berhenti di Bir Ali</b>. Berniat ketika kereta melintasi atau sejajar dengan zona miqat Dzulhulaifah, tak lama setelah kereta berangkat dari Madinah.</div></li>
<li class="ok"><span class="n">3</span><div>Agar tidak terlewat, boleh berniat sesaat setelah kereta mulai berjalan. Berniat sedikit sebelum batas miqat tetap sah; yang tidak boleh adalah melewatinya tanpa niat.</div></li>
<li class="ok"><span class="n">4</span><div>Pilihan lain: naik mobil dulu ke Masjid Bir Ali untuk shalat dan niat, baru setelah itu ke stasiun.</div></li>
<li class="ok"><span class="n">5</span><div>Bertalbiyah di kereta. Sejak niat diucapkan, semua <a href="#larangan" data-go="larangan" style="color:var(--accent)">larangan ihram</a> berlaku.</div></li>
</ol></div>
</div></div>`);

/* ---------- 2c. Bagikan link aplikasi ke WhatsApp ---------- */
const tbar=$('.toolbar');
if(tbar){
  const URL_APP='https://panduan-umroh.vercel.app';
  const MSG="Assalamu'alaikum. Ini aplikasi Panduan Umroh Sesuai Sunah untuk jamaah: tata cara, doa, penghitung thawaf & sa'i, dan checklist persiapan.\n\nBuka di HP, lalu simpan ke layar utama:\n"+URL_APP;
  const wa=document.createElement('a');wa.className='chip btn';wa.id='tWa';
  wa.href='https://wa.me/?text='+encodeURIComponent(MSG);wa.target='_blank';wa.rel='noopener';
  wa.style.cssText='text-decoration:none;color:inherit';
  wa.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" style="stroke:currentColor;fill:none;stroke-width:1.8"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.3 1.9 2.4 4.2 4.6 4.8l1.2-1.3 1.6.8"/></svg><span>BAGIKAN KE WA</span>';
  tbar.prepend(wa);
}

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
