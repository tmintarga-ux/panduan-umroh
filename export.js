/* ===== Export PDF: halaman ini atau semua menu ===== */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const st=document.createElement('style');st.textContent=`
.pdfm{position:fixed;inset:0;z-index:100;background:rgba(3,14,16,.62);display:grid;place-items:center;padding:16px}
.pdfm[hidden]{display:none!important}
.pdfm .box{width:min(420px,100%);background:var(--panel);border:1px solid var(--line2);border-radius:16px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.pdfm h3{font-size:1.05rem;font-weight:800;margin-bottom:4px}
.pdfm p{color:var(--muted);font-size:.85rem;margin:0 0 12px}
.pdfm .opt{display:flex;gap:12px;align-items:center;width:100%;text-align:start;border:1px solid var(--line2);background:var(--panel2);border-radius:12px;padding:11px 13px;margin-top:8px}
.pdfm .opt:hover{border-color:var(--accent)}
.pdfm .opt b{display:block;font-size:.92rem}.pdfm .opt small{color:var(--muted);font-size:.78rem}
.pdfm .opt svg{width:26px;height:26px;flex:none;stroke:var(--gold);fill:none;stroke-width:1.7}
.pdfm .x{margin-top:12px;width:100%;border:0;background:none;color:var(--muted);font-weight:700;padding:8px}
#printHead{display:none}
@media print{
 @page{size:A4;margin:12mm}
 :root{--bg:#fff!important;--panel:#fff!important;--panel2:#f6f8f7!important;--line:#d9e2df!important;--line2:#c5d2ce!important;--fg:#10292c!important;--muted:#4f6b67!important;--accent:#13806e!important;--accent2:#0f6b5c!important;--gold:#8a6a0c!important;--gold-bg:#fbf6e6!important;--good:#1f8a43!important;--warn:#a86205!important;--bad:#b83232!important;--blue:#1f63c0!important;color-scheme:light!important}
 *{-webkit-print-color-adjust:exact;print-color-adjust:exact;animation:none!important;box-shadow:none!important}
 html,body{background:#fff!important;font-size:10.5pt}
 body::before,.side,.toolbar,.pdfm,.btns,.copy,.itools,.dayact,.main>.notice{display:none!important}
 .app{display:block!important}
 .main{padding:0!important}
 #printHead{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #13806e;padding-bottom:6px;margin-bottom:10px;font-size:9pt;color:#4f6b67}
 #printHead b{color:#10292c;font-size:11pt}
 body.print-all .top{display:none}
 body.print-all .view{display:block!important;break-before:page}
 body.print-all #v-ringkasan{break-before:auto}
 .steps li{padding:6px 9px}.doa{padding:9px 12px}
 .card,.kpi,.doa,.steps li,.fid,.tip,.flow .fb,.jstep{break-inside:avoid}
 .band{break-after:avoid}
 .grid.g2,.grid.g3{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 .kpis{grid-template-columns:repeat(4,minmax(0,1fr))!important}
 .journey{grid-template-columns:repeat(8,minmax(0,1fr))!important}
 .jstep::before{display:block!important}.jstep:first-child::before{display:none!important}
 .counter{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 a{color:inherit!important;text-decoration:none!important}
 .footer{margin-top:14px}
}`;document.head.appendChild(st);

/* tombol di toolbar */
const tb=$('.toolbar');
const btn=document.createElement('button');btn.className='chip btn';btn.id='tPdf';
btn.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" style="stroke:currentColor;fill:none;stroke-width:1.8"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg><span>EXPORT PDF</span>';
tb.appendChild(btn);

/* kepala cetak */
const ph=document.createElement('div');ph.id='printHead';
$('.main').prepend(ph);

/* dialog */
const IC1='<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>';
const IC2='<svg viewBox="0 0 24 24"><rect x="7" y="3" width="13" height="16" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/><path d="M11 8h5M11 12h5"/></svg>';
const m=document.createElement('div');m.className='pdfm';m.hidden=true;
m.innerHTML=`<div class="box" role="dialog" aria-modal="true" aria-labelledby="pdfT">
 <h3 id="pdfT">Export PDF</h3>
 <p>Pilih isi yang akan disimpan. Di jendela cetak, pilih <b>Simpan sebagai PDF</b>.</p>
 <button class="opt" data-m="one">${IC1}<span><b>Halaman ini</b><small id="pdfCur"></small></span></button>
 <button class="opt" data-m="all">${IC2}<span><b>Semua menu</b><small>Ringkasan, checklist, larangan & fidyah, tata cara beserta doa, dan lainnya</small></span></button>
 <button class="x" data-m="x">Batal</button></div>`;
document.body.appendChild(m);

const curTitle=()=>($('#vtitle')||{}).textContent||'Panduan Umroh';
function fmtDate(){const d=new Date();const M=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];return d.getDate()+' '+M[d.getMonth()]+' '+d.getFullYear()}
function doPrint(all){
 const old=document.title,name=all?'Semua Menu':curTitle();
 ph.innerHTML=`<b>Panduan Umroh Sesuai Sunah</b><span>${name} · ${fmtDate()}</span>`;
 document.body.classList.toggle('print-all',all);
 document.title='Panduan Umroh - '+name;
 const done=()=>{document.body.classList.remove('print-all');document.title=old;window.removeEventListener('afterprint',done)};
 window.addEventListener('afterprint',done);
 setTimeout(()=>{try{window.print()}catch(e){done()}},150);
}
btn.onclick=()=>{$('#pdfCur').textContent=curTitle();m.hidden=false};
m.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(e.target===m){m.hidden=true;return}if(!b)return;
 m.hidden=true;if(b.dataset.m==='one')doPrint(false);else if(b.dataset.m==='all')doPrint(true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')m.hidden=true});
})();
(function(){const e=document.createElement('script');e.src='/doasai.js?v=2';document.body.appendChild(e)})();
