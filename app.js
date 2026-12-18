(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('umroh:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('umroh:'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- Views ---------- */
const views={
  ringkasan:["Ringkasan & Alur","Gambaran lengkap rangkaian umroh dari Miqat sampai Tahallul"],
  ihram:["Ihram","Bab 1 · Mandi, wewangian, niat, talbiyah dan catatan penting"],
  miqat:["Miqat","Bab 2 · Tempat memulai ibadah umroh"],
  thawaf:["Thawaf","3 · Masuk masjid · 3.1 · Syarat, sunah dan tata cara mengelilingi Ka'bah 7 kali"],
  maqam:["Maqam Ibrahim & Zamzam","3.2 · Shalat 2 rakaat, minum zamzam, menuju Shafa"],
  sai:["Sa'i","3.3 · 7 lintasan antara Bukit Shafa dan Marwah"],
  tahallul:["Tahallul","3.4 · Mencukur atau memotong rambut sebagai penutup umroh"],
  doa:["Kumpulan Doa & Dzikir","Teks Arab, latin dan arti untuk setiap tahap"],
  larangan:["Larangan & Fidyah","Yang harus dijaga selama berihram dan tebusannya"],
  kesalahan:["Kesalahan Umum","Kekeliruan yang sering dilakukan jamaah"],
  alat:["Penghitung Putaran","Hitung putaran thawaf dan lintasan sa'i"]
};
function show(v){
  if(!views[v]) v='ringkasan';
  $$('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
  $$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
  $('#vtitle').textContent=views[v][0]; $('#vsub').textContent=views[v][1];
  const nb=$('#nav button.on'); if(nb&&window.innerWidth<860) nb.scrollIntoView({inline:'center',block:'nearest'});
  try{history.replaceState(null,'','#'+v)}catch(e){}
}
$$('#nav button').forEach(b=>b.onclick=()=>{show(b.dataset.v);window.scrollTo({top:0})});
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();show(a.dataset.go);window.scrollTo({top:0})}});

/* ---------- Toolbar ---------- */
function setGender(g){
  $$('#gender button').forEach(b=>b.classList.toggle('on',b.dataset.g===g));
  $$('[data-g]').forEach(el=>{ if(el.closest('#gender'))return; el.hidden = g!=='all' && el.dataset.g!==g; });
  store.set('g',g);
}
$$('#gender button').forEach(b=>b.onclick=()=>setGender(b.dataset.g));
function tog(btn,cls,label){btn.onclick=()=>{const on=!btn.classList.contains('on');btn.classList.toggle('on',on);document.body.classList.toggle(cls,!on);btn.textContent=(on?'✓ ':'')+label;store.set(cls,!on)};
  if(store.get(cls,false)){btn.classList.remove('on');document.body.classList.add(cls);btn.textContent=label}}
tog($('#tLat'),'no-lat','Latin'); tog($('#tArti'),'no-arti','Arti');
const root=document.documentElement;
function curDark(){const t=root.getAttribute('data-theme');if(t)return t==='dark';return !matchMedia('(prefers-color-scheme: light)').matches}
function themeLbl(){$('#themeLbl').textContent=curDark()?'MODE TERANG':'MODE GELAP'}
$('#tTheme').onclick=()=>{root.setAttribute('data-theme',curDark()?'light':'dark');themeLbl()};
themeLbl();

/* copy */
document.addEventListener('click',e=>{const b=e.target.closest('.copy');if(!b)return;const t=b.dataset.copy;
  const done=()=>{b.textContent='Tersalin';setTimeout(()=>b.textContent='Salin',1400)};
  try{navigator.clipboard.writeText(t).then(done,()=>sel(b))}catch(err){sel(b)}});
function sel(b){const ar=b.closest('.doa').querySelector('.ar');const r=document.createRange();r.selectNodeContents(ar);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Teks dipilih'}

/* ---------- Journey ---------- */
const J=[
 ['ihram','i-cloth','Ihram','Mandi, pakai ihram, niat & talbiyah','1'],
 ['miqat','i-pin','Miqat','Mulai berihram di batas miqat','2'],
 ['thawaf','i-home','Masuk Masjid','Baca doa masuk masjid','3'],
 ['thawaf','i-kaabah','Thawaf','Mengelilingi Ka\'bah 7 putaran','3.1'],
 ['maqam','i-pray','Maqam Ibrahim & Zamzam','Shalat 2 rakaat, minum zamzam','3.2'],
 ['sai','i-hill','Sa\'i Shafa–Marwah','Shafa → Marwah 7×','3.3'],
 ['tahallul','i-cut','Tahallul','Cukur / potong rambut','3.4']
];
const prog=store.get('prog3',[]);
$('#journey').innerHTML=J.map((j,i)=>`<button class="jstep${prog.includes(i)?' done':''}" data-go="${j[0]}" data-i="${i}"><span class="ic"><svg style="stroke:var(--gold);fill:none;stroke-width:1.5"><use href="#${j[1]}"/></svg></span><span class="k">${j[4]}</span><b>${j[2]}</b><small>${j[3]}</small></button>`).join('');
$('#progress').innerHTML=J.map((j,i)=>`<label><input type="checkbox" id="pg${i}" data-i="${i}"${prog.includes(i)?' checked':''}><span>${j[4]}. ${j[2]} <span class="muted">· ${j[3]}</span></span></label>`).join('');
function updProg(){const ids=$$('#progress input').filter(x=>x.checked).map(x=>+x.dataset.i);store.set('prog3',ids);
  $('#progBar').style.width=(ids.length/J.length*100)+'%';$('#progTxt').textContent=ids.length+' dari '+J.length+' tahap'+(ids.length===J.length?' · Alhamdulillah, umroh selesai':'');
  $$('.jstep').forEach(s=>s.classList.toggle('done',ids.includes(+s.dataset.i)))}
$$('#progress input').forEach(x=>x.onchange=updProg); updProg();

/* ---------- Fidyah ---------- */
const fidIcons={
  puasa:'<svg viewBox="0 0 48 48"><path d="M30 8a16 16 0 1 0 10 28A13 13 0 0 1 30 8z"/></svg>',
  kambing:'<svg viewBox="0 0 48 48"><path d="M10 22c0-6 6-9 14-9s14 3 14 9v6c0 3-3 5-6 5H16c-3 0-6-2-6-5z"/><path d="M15 33v8M21 33v8M28 33v8M34 33v8M38 22l5-4M38 18l3-6"/></svg>',
  sedekah:'<svg viewBox="0 0 48 48"><path d="M6 30h10l8 4 12-6c2-1 4 2 2 3l-14 9H6z"/><circle cx="30" cy="14" r="7"/><path d="M30 10v8M27 14h6"/></svg>'
};
function fid(el,extra){el.innerHTML=`<div class="fid">${fidIcons.puasa}<b>Puasa 3 hari</b><small>&nbsp;</small></div>
<div class="fid">${fidIcons.kambing}<b>Sembelih 1 kambing</b><small>${extra?'Daging tidak dimakan sendiri; dibagikan ke fakir miskin di lokasi pelanggaran':'&nbsp;'}</small></div>
<div class="fid">${fidIcons.sedekah}<b>Sedekah 6 fakir miskin</b><small>Masing-masing ½ sha' (½ zakat fitrah)</small></div>`}
fid($('#fid-miqat'),false); fid($('#fid-ihram'),true);

/* ---------- Larangan ---------- */
const LAR=[
 ['Mencukur, mencabut rambut dan bulu','','','A'],
 ['Memotong kuku','','','A'],
 ['Memakai minyak wangi pada badan dan kain ihram','Sebelum ihram justru disunahkan memakai wewangian di badan atau rambut.','','A'],
 ['Menutup kepala','','l','A'],
 ['Memakai pakaian yang dijahit mengikuti lekuk tubuh','','l','A'],
 ['Memakai cadar (niqab) yang diikat','Kecuali penutup wajah yang menggantung dan menempel pada pakaian, tidak mengapa.','p','A'],
 ['Akad nikah, menikahkan, melamar','','','A'],
 ['Berburu hewan darat','Hewan liar yang biasa diburu. Hewan ternak (ayam, kambing, sapi, unta) dan ikan boleh ditangkap.','','Buru'],
 ['Hubungan suami istri (jima\')','','','B'],
 ['Bercumbu (tidak sampai jima\')','Termasuk omongan/rayuan yang menimbulkan syahwat (rafats).','','']
];
const gPill=g=>g==='l'?'<span class="pill l">Laki-laki</span>':g==='p'?'<span class="pill p">Perempuan</span>':'';
const fPill={A:'<span class="pill s">Fidyah A · boleh memilih</span>',Buru:'<span class="pill w">Denda buruan</span>',B:'<span class="pill b">Fidyah B · berurutan</span>'};
$('#larList').innerHTML=LAR.map((l,i)=>`<li class="no"${l[2]?` data-g="${l[2]}"`:''}><span class="n">${i+1}</span><div><b>${l[0]}</b>${gPill(l[2])}${l[1]?`<small>${l[1]}</small>`:''}${l[3]?`<div style="margin-top:4px;margin-left:-6px">${fPill[l[3]]}</div>`:''}</div></li>`).join('');
$('#fidAList').innerHTML=LAR.filter(l=>l[3]==='A').map((l,i)=>`<li${l[2]?` data-g="${l[2]}"`:''}><span class="n">${i+1}</span><div>${l[0]}${gPill(l[2])}</div></li>`).join('');
$('#larKpi').innerHTML=`
<div class="kpi"><span class="eyebrow">Jumlah Larangan</span><span class="v" style="color:var(--bad)">10</span><span class="d">8 umum + 1 khusus laki-laki + 1 khusus wanita</span><div class="bar"><i style="width:100%;background:var(--bad)"></i></div></div>
<div class="kpi"><span class="eyebrow">Fidyah A · Boleh Memilih</span><span class="v" style="color:var(--gold)">3 opsi</span><span class="d">Kambing, sedekah 6 fakir miskin, atau puasa 3 hari</span><div class="bar"><i style="width:100%;background:var(--gold)"></i></div></div>
<div class="kpi"><span class="eyebrow">Fidyah B · Berurutan</span><span class="v" style="color:var(--blue)">2 kasus</span><span class="d">Dam Tamattu'/Qiran dan jima'</span><div class="bar"><i style="width:50%;background:var(--blue)"></i></div></div>
<div class="kpi"><span class="eyebrow">Berakhir saat</span><span class="v" style="color:var(--good)">Tahallul</span><span class="d">Semua larangan kembali halal</span><div class="bar"><i style="width:100%;background:var(--good)"></i></div></div>`;

/* ---------- Kesalahan ---------- */
const ERR=[
 ['Thawaf','3.1.3.7',[
   'Berhenti lama berdoa di depan Hajar Aswad (haditsnya lemah)',
   'Berdoa dengan suara keras',
   'Berswafoto (selfie) saat thawaf',
   'Mencium Rukun Yamani',
   'Memberi isyarat ke Rukun Yamani',
   'Melakukan ramal saat suasana padat',
   'Ka\'bah berada di kanan atau belakang karena mengatur rombongan atau selfie']],
 ['Maqam Ibrahim','3.2.3',[
   'Mengusap Maqam Ibrahim',
   'Memaksakan shalat tepat di belakang Maqam saat sangat ramai',
   'Shalat berlama-lama, padahal sunahnya ringan',
   'Berdoa lama di tempat shalat']],
 ['Zamzam & Tahallul','3.2.5 · 3.4.4',[
   'Menganggap minum zamzam wajib berdiri; boleh sambil duduk',
   'Mengusapkan zamzam ke bagian tubuh yang sakit; cukup diminum dengan niat sebagai obat',
   'Menganggap pemotong rambut harus orang yang sudah tahallul; mencukur sendiri tetap sah']]
];
$('#errGrid').innerHTML=ERR.map(e=>`<div class="card"><h3><span class="tag">${e[1]}</span>${e[0]}</h3><div class="eyebrow" style="color:var(--bad);margin:-4px 0 10px">${e[2].length} kesalahan</div><ol class="steps">${e[2].map(x=>`<li class="no"><span class="n">✕</span><div>${x}</div></li>`).join('')}</ol></div>`).join('');

/* ---------- Doa ---------- */
const DOA=[
 {t:'Niat Umroh',s:'Ihram',ar:'لَبَّيْكَ عُمْرَةً',lat:"Labbaika 'umratan / Allahumma labbaika 'umratan",ar_t:'Ya Allah, aku memenuhi panggilan-Mu untuk menjalankan umroh.'},
 {t:'Talbiyah',s:'Ihram',ar:'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',lat:"Labbaika Allahumma labbaik, labbaika laa syariika laka labbaik, innal hamda wan ni'mata laka wal mulk, laa syariika lak.",ar_t:'Aku memenuhi panggilan-Mu ya Allah, aku memenuhi panggilan-Mu. Aku memenuhi panggilan-Mu, tiada sekutu bagi-Mu, aku memenuhi panggilan-Mu. Sesungguhnya segala puji, nikmat, dan kerajaan adalah milik-Mu. Tiada sekutu bagi-Mu.'},
 {t:'Doa Masuk Masjid',s:'Thawaf',ar:'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',lat:'Allâhummaftah lî abwâba rahmatik',ar_t:'Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.'},
 {t:'Memulai Thawaf (sejajar Hajar Aswad)',s:'Thawaf',ar:'بِسْمِ اللهِ، اَللهُ أَكْبَرُ',lat:'Bismillah, Allahu Akbar',ar_t:'Dengan nama Allah, Allah Maha Besar.'},
 {t:'Doa Sapu Jagad (Rukun Yamani → Hajar Aswad)',s:'Thawaf',ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',lat:"Rabbanā ātinā fid dunyā hasanah, wa fil ākhirati hasanah, wa qinā 'adzāban nār.",ar_t:'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.'},
 {t:'Menuju Maqam Ibrahim',s:'Maqam',ar:'وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى',lat:'Wattakhidzū min maqāmi ibrāhīma mushallā.',ar_t:'Dan jadikanlah sebagian Maqam Ibrahim sebagai tempat shalat.',src:'QS. Al-Baqarah: 125'},
 {t:'Doa Minum Air Zamzam',s:'Maqam',ar:'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ',lat:"Allāhumma innī as'aluka 'ilman nāfi'an, wa rizqan wāsi'an, wa syifā'an min kulli dā'in.",ar_t:'Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang luas, dan kesembuhan dari segala penyakit.',src:"Riwayat dari Abdullah bin Abbas RA · Sunan Ad-Daruquthni (Kitab Manasik) · Al-Hakim, Al-Mustadrak no. 1739"},
 {t:'Mendekati Bukit Shafa (1)',s:"Sa'i",ar:'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',lat:"Innash shafā wal marwata min sya'ā-irillāh.",ar_t:'Sesungguhnya Shafa dan Marwah adalah sebagian dari syiar Allah.',src:'QS. Al-Baqarah: 158'},
 {t:'Mendekati Bukit Shafa (2)',s:"Sa'i",ar:'أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',lat:"Abda'u bimā bada'allāhu bih.",ar_t:'Aku memulai dengan apa yang didahulukan oleh Allah.'},
 {t:'Dzikir di Shafa & Marwah · Takbir 3×',s:"Sa'i",ar:'اَللهُ أَكْبَرُ، اَللهُ أَكْبَرُ، اَللهُ أَكْبَرُ',lat:'Allahu Akbar, Allahu Akbar, Allahu Akbar',ar_t:'Allah Maha Besar (3 kali).'},
 {t:'Dzikir di Shafa & Marwah · Tahlil (1)',s:"Sa'i",ar:'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِى وَيُمِيتُ، وَهُوَ عَلَى كُلِّ شَىْءٍ قَدِيرٌ',lat:"Laa ilaaha illallaahu wahdahu laa syariika lah, lahul mulku wa lahul hamdu, yuhyii wa yumiitu, wa huwa 'alaa kulli syai-in qadiir.",ar_t:'Tiada Tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan bagi-Nya segala pujian. Dia menghidupkan dan mematikan, dan Dia Maha Kuasa atas segala sesuatu.',src:'HR. Muslim 1218'},
 {t:'Dzikir di Shafa & Marwah · Tahlil (2)',s:"Sa'i",ar:'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الأَحْزَابَ وَحْدَهُ',lat:"Laa ilaaha illallaahu wahdah, anjaza wa'dah, wa nashara 'abdah, wa hazamal ahzaaba wahdah.",ar_t:'Tiada sesembahan yang berhak disembah kecuali Allah semata. Dialah yang telah menepati janji-Nya, menolong hamba-Nya dan mengalahkan golongan-golongan musuh sendirian.',src:'HR. Muslim 1218'},
 {t:'Di Area Lampu Hijau (atsar)',s:"Sa'i",ar:'رَبِّ اغْفِرْ وَارْحَمْ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ',lat:"Rabbighfir warham, innaka antal a'azzul akram.",ar_t:'Ya Allah, ampunilah dan rahmatilah aku. Engkau Yang Maha Mulia lagi Maha Pemurah.',src:"Atsar Ibnu Mas'ud & Ibnu Umar"}
];
const doaCard=d=>`<div class="doa"><div class="head"><b>${d.t}</b><button class="copy" data-copy="${d.ar}">Salin</button></div><div class="ar">${d.ar}</div><div class="lat">${d.lat}</div><div class="arti">"${d.ar_t}"</div>${d.src?`<div class="src">${d.src}</div>`:''}</div>`;
const cats=['Semua','Ihram','Thawaf','Maqam',"Sa'i"];
let dc=store.get('dc','Semua');
function renderDoa(){const list=DOA.filter(d=>dc==='Semua'||d.s===dc);
  $('#doaList').innerHTML=list.map(doaCard).join('');$('#doaCount').textContent=list.length+' bacaan';
  $('#doaFilter').innerHTML=cats.map(c=>`<button class="chip btn toggle${c===dc?' on':''}" data-c="${c}">${c==='Maqam'?'Maqam Ibrahim':c} <span class="muted" style="font-size:.78rem">${c==='Semua'?DOA.length:DOA.filter(d=>d.s===c).length}</span></button>`).join('');
  $$('#doaFilter button').forEach(b=>b.onclick=()=>{dc=b.dataset.c;store.set('dc',dc);renderDoa()})}
renderDoa();
{const zz=[...document.querySelectorAll('#v-maqam h3')].find(h=>/Minum Air Zamzam/.test(h.textContent));if(zz){const c=zz.closest('.card')||zz.parentNode;c.insertAdjacentHTML('beforeend','<div style="margin-top:12px">'+doaCard(DOA.find(d=>d.t==='Doa Minum Air Zamzam'))+'</div>')}}
$('#saiDoa').innerHTML='<div class="card" style="margin-top:16px"><h3><span class="tag">3.3.2–3.3.3</span>Bacaan di Bukit Shafa</h3>'+DOA.slice(7,12).map(doaCard).join('')+'</div>';
$('#pattern').innerHTML=['Dzikir','Doa','Dzikir','Doa','Dzikir'].map((x,i)=>`<span class="pill ${x==='Dzikir'?'s':'w'}" style="font-size:.8rem;padding:6px 12px;margin:0">${i+1}. ${x}</span>`).join('');

/* ---------- Ka'bah diagram ---------- */
function kaabahSVG(id,live){
  // pusat 200,200 ; ka'bah 92x112 ; Hajar Aswad sudut kanan-bawah
  const R=150;
  return `<svg class="fig" viewBox="0 0 400 400" role="img" aria-label="Denah thawaf mengelilingi Ka'bah berlawanan arah jarum jam">
  <defs>
    <marker id="${id}a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--accent)"/></marker>
    <radialGradient id="${id}g"><stop offset=".55" stop-color="var(--panel2)"/><stop offset="1" stop-color="var(--panel)"/></radialGradient>
  </defs>
  <circle cx="200" cy="200" r="185" fill="url(#${id}g)" stroke="var(--line2)"/>
  <circle cx="200" cy="200" r="${R}" fill="none" stroke="var(--line2)" stroke-dasharray="2 6"/>
  ${[0,1,2,3,4,5].map(k=>{const a1=(-30+k*60)*Math.PI/180,a2=a1-0.55;const x1=200+R*Math.cos(a1),y1=200+R*Math.sin(a1),x2=200+R*Math.cos(a2),y2=200+R*Math.sin(a2);return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="var(--accent)" stroke-width="3" marker-end="url(#${id}a)"/>`}).join('')}
  <!-- Hijr Ismail -->
  <path d="M158 144 A50 44 0 0 1 242 144" fill="none" stroke="var(--kaabah-band)" stroke-width="5" stroke-linecap="round" transform="translate(0 -6) scale(1 1)"/>
  <text x="200" y="86" text-anchor="middle" class="sm">Hijr Ismail</text>
  <!-- Ka'bah -->
  <g transform="rotate(0 200 200)">
    <rect x="154" y="144" width="92" height="112" fill="var(--kaabah)" stroke="var(--kaabah-band)" stroke-width="1.5"/>
    <rect x="154" y="160" width="92" height="9" fill="var(--kaabah-band)"/>
    <rect x="243" y="200" width="5" height="26" fill="var(--kaabah-band)"/>
  </g>
  <text x="200" y="222" text-anchor="middle" class="lbl" style="fill:#e9e2c8">KA'BAH</text>
  <!-- Hajar Aswad corner -->
  <line x1="246" y1="256" x2="317" y2="343" stroke="var(--good)" stroke-width="3" stroke-dasharray="5 4"/>
  <circle cx="246" cy="256" r="7" fill="var(--good)" stroke="var(--bg)" stroke-width="2"/>
  <text x="300" y="368" class="lbl" style="fill:var(--good)">Hajar Aswad</text>
  <text x="300" y="382" class="sm">mulai & selesai</text>
  <!-- Rukun Yamani -->
  <circle cx="154" cy="256" r="6" fill="var(--gold)" stroke="var(--bg)" stroke-width="2"/>
  <text x="62" y="300" class="lbl" style="fill:var(--gold)">Rukun Yamani</text>
  <path d="M160 268 Q200 282 240 268" fill="none" stroke="var(--gold)" stroke-width="2" stroke-dasharray="3 3"/>
  <text x="200" y="292" text-anchor="middle" class="sm">doa sapu jagad</text>
  <!-- Pintu & Maqam -->
  <text x="262" y="196" class="sm">Pintu</text>
  <g transform="translate(286 150)"><rect x="-9" y="-9" width="18" height="18" rx="3" fill="var(--panel)" stroke="var(--gold)" stroke-width="2"/><circle r="3.5" fill="var(--gold)"/></g>
  <text x="300" y="138" class="sm">Maqam Ibrahim</text>
  ${live?`<circle id="${id}walker" r="10" fill="var(--gold)" stroke="var(--bg)" stroke-width="3"/><text id="${id}wt" text-anchor="middle" class="lbl" style="fill:#1b1503;font-size:10px"></text>`:''}
  </svg>`;
}
$('#kaabahFig').innerHTML=kaabahSVG('kf',false);
$('#kaabahLive').innerHTML=kaabahSVG('kl',true);

/* ---------- Sa'i diagram ---------- */
function saiSVG(id,done){
  const xs=90,xm=610,yb=[40,70,100,130,160,190,220];
  let lanes='';
  for(let i=0;i<7;i++){const fwd=i%2===0;const y=yb[i];const x1=fwd?xs+40:xm-40,x2=fwd?xm-40:xs+40;
    const st=done==null?'var(--accent)':(i<done?'var(--accent)':(i===done?'var(--gold)':'var(--line2)'));
    lanes+=`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${st}" stroke-width="${i===done?4:3}" marker-end="url(#${id}m)"/>
    <text x="${(x1+x2)/2}" y="${y-6}" text-anchor="middle" class="sm">${i+1}. ${fwd?'Shafa → Marwah':'Marwah → Shafa'}</text>`;}
  return `<svg class="fig" viewBox="0 0 700 270" role="img" aria-label="Diagram tujuh lintasan sa'i antara Shafa dan Marwah">
  <defs><marker id="${id}m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
  <rect x="300" y="22" width="110" height="215" rx="8" fill="color-mix(in srgb,var(--good) 14%,transparent)" stroke="var(--good)" stroke-dasharray="4 4"/>
  <text x="355" y="255" text-anchor="middle" class="lbl" style="fill:var(--good)">Lampu Hijau</text>
  <text x="355" y="268" text-anchor="middle" class="sm">laki-laki berlari kecil</text>
  <path d="M20 240 L70 30 L120 240 Z" fill="color-mix(in srgb,var(--gold) 22%,transparent)" stroke="var(--gold)" stroke-width="2"/>
  <path d="M580 240 L630 30 L680 240 Z" fill="color-mix(in srgb,var(--gold) 22%,transparent)" stroke="var(--gold)" stroke-width="2"/>
  <text x="70" y="262" text-anchor="middle" class="lbl">SHAFA</text><text x="70" y="22" text-anchor="middle" class="sm">START</text>
  <text x="630" y="262" text-anchor="middle" class="lbl">MARWAH</text><text x="630" y="22" text-anchor="middle" class="sm">FINISH</text>
  ${lanes}</svg>`;
}
$('#saiFig').innerHTML=saiSVG('sf',null);

/* ---------- Counters ---------- */
let tc=store.get('tc',0), sc=store.get('sc',0);
/* jarak tempuh */
const JT=[['Dekat Ka\'bah',100],['Jalur tengah',150],['Jalur luar',250]],JS=400;
const fm=m=>m<1000?m+' m':(m/1000).toLocaleString('id-ID',{maximumFractionDigits:2})+' km';
const dst=document.createElement('style');dst.textContent='.dist{margin-top:14px;border:1px solid var(--line);border-radius:12px;padding:10px 14px;background:var(--panel2)}.dist table{width:100%;border-collapse:collapse;font-size:.88rem;margin-top:6px}.dist th{text-align:left;font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:700;padding:4px 6px 6px 0}.dist td{padding:6px 6px 6px 0;border-top:1px solid var(--line)}.dist td.n{font-family:var(--f-mono);white-space:nowrap}.dist td.g{color:var(--gold);font-weight:700}.dist small{display:block;color:var(--muted);font-size:.78rem;margin-top:6px}';document.head.appendChild(dst);
const tDist=document.createElement('div');tDist.className='dist';$('#tAdd').parentNode.after(tDist);
const sDist=document.createElement('div');sDist.className='dist';$('#sAdd').parentNode.after(sDist);
function renderDist(){
  tDist.innerHTML=`<div class="eyebrow">Perkiraan jarak tempuh thawaf</div><table><tr><th>Jalur</th><th>1 putaran</th><th>7 putaran</th><th>Sudah ditempuh</th></tr>${JT.map(j=>`<tr><td>${j[0]}</td><td class="n">${fm(j[1])}</td><td class="n">${j[1]===150?'±1 km':fm(j[1]*7)}</td><td class="n g">${fm(j[1]*Math.min(tc,7))}</td></tr>`).join('')}</table><small>Semakin jauh dari Ka'bah, semakin panjang jaraknya. Pilih jalur sesuai kondisi fisik dan kepadatan.</small>`;
  sDist.innerHTML=`<div class="eyebrow">Perkiraan jarak tempuh sa'i</div><table><tr><th>Lintasan</th><th>1 lintasan</th><th>7 lintasan</th><th>Sudah ditempuh</th></tr><tr><td>Shafa – Marwah</td><td class="n">${fm(JS)}</td><td class="n">${fm(JS*7)}</td><td class="n g">${fm(JS*Math.min(sc,7))}</td></tr></table><small>Siapkan alas kaki/kaus kaki yang nyaman dan air minum (tersedia zamzam di sepanjang mas'a).</small>`;
}
function walkerPos(f){ // f 0..1 along circle starting at Hajar Aswad (angle ~ 40deg), counter-clockwise
  const base=Math.atan2(56,46);
  const a=base - f*2*Math.PI; return [200+150*Math.cos(a),200+150*Math.sin(a)];}
function renderT(){
  $('#tCount').textContent=tc;
  $('#tDots').innerHTML=[1,2,3,4,5,6,7].map(n=>`<span class="${n<=tc?'done':(n===tc+1?'cur':'')}">${n}</span>`).join('');
  const w=$('#klwalker'),wt=$('#klwt'); const [x,y]=walkerPos(0); w.setAttribute('cx',x);w.setAttribute('cy',y);wt.setAttribute('x',x);wt.setAttribute('y',y+3.5);wt.textContent=tc<7?tc+1:'✓';
  let tip;
  if(tc>=7) tip='<b>Thawaf selesai.</b> Laki-laki tutup bahu kanan, lalu menuju belakang Maqam Ibrahim untuk shalat 2 rakaat.';
  else if(tc<3) tip=`<b>Putaran ke-${tc+1}.</b> Mulai sejajar Hajar Aswad: "Bismillah, Allahu Akbar". <span class="pill l">Laki-laki</span> ramal (jalan cepat langkah pendek) bila tidak padat.`;
  else tip=`<b>Putaran ke-${tc+1}.</b> Berjalan biasa. Antara Rukun Yamani dan Hajar Aswad baca doa sapu jagad.`;
  $('#tTip').innerHTML=tip; store.set('tc',tc);
  renderDist();
}
function animWalk(){const w=$('#klwalker'),wt=$('#klwt');if(matchMedia('(prefers-reduced-motion: reduce)').matches){renderT();return}
  const t0=performance.now(),D=900;function step(t){const f=Math.min(1,(t-t0)/D);const [x,y]=walkerPos(f);w.setAttribute('cx',x);w.setAttribute('cy',y);wt.setAttribute('x',x);wt.setAttribute('y',y+3.5);if(f<1)requestAnimationFrame(step);else renderT()}requestAnimationFrame(step)}
$('#tAdd').onclick=()=>{if(tc<7){tc++;$('#tCount').textContent=tc;animWalk()}};
$('#tUndo').onclick=()=>{if(tc>0){tc--;renderT()}};
$('#tReset').onclick=()=>{tc=0;renderT()};
$('#tRagu').onclick=()=>{$('#tTip').innerHTML='<b>Ragu jumlah putaran?</b> Ambil bilangan yang pasti (yang lebih sedikit), lalu lanjutkan. Jika ada yang memberi tahu jumlahnya, ikuti saja.'};
renderT();
function renderS(){
  $('#sCount').textContent=sc; $('#saiLive').innerHTML=saiSVG('sl',sc);
  const fwd=sc%2===0;
  $('#sTip').innerHTML= sc>=7?'<b>Sa\'i selesai di Marwah.</b> Lanjutkan ke tahallul: cukur atau potong rambut.'
   : `<b>Lintasan ke-${sc+1}: ${fwd?'Shafa → Marwah':'Marwah → Shafa'}.</b> ${sc===0?'Di Shafa menghadap kiblat: dzikir–doa–dzikir–doa–dzikir. ':''}Berdzikir dan berdoa bebas sepanjang jalan; di lampu hijau laki-laki berlari kecil. Sesampai di ${fwd?'Marwah':'Shafa'}, ulangi dzikir & doa.`;
  store.set('sc',sc); renderDist();
}
$('#sAdd').onclick=()=>{if(sc<7){sc++;renderS()}};
$('#sUndo').onclick=()=>{if(sc>0){sc--;renderS()}};
$('#sReset').onclick=()=>{sc=0;renderS()};
renderS();

setGender(store.get('g','all'));
window.__h0=(location.hash||'#ringkasan').slice(1);show(window.__h0);
['/itin.js?v=3','/export.js?v=3'].forEach(u=>{const e=document.createElement('script');e.src=u;e.async=false;document.body.appendChild(e)});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}))}
})();
