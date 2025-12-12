/* ==========================
   DATA AKSARA (gambar placeholder)
   ========================== */
const SCRIPTS = [
  { id:'kawi', name:'Kawi', short:'Aksara Kawi (Prasasti Kuno)', img:'assets/aksara-kawi.jpg', sample:'ꦏꦮꦶ', sentence:'ꦤꦶꦱꦶꦁ ꦧꦼꦂꦏꦁ', desc:'Kawi adalah istilah untuk aksara-naskah kuno di Nusantara yang berkembang dari aksara India (Brahmi).', history:'Dipakai pada prasasti-prasasti kuno dan naskah Kawi, penting pada era Sriwijaya & Mataram.'},
  { id:'jawa', name:'Aksara Jawa (Carakan)', short:'Hanacaraka', img:'assets/aksara-jawa.jpg', sample:'ꦲꦤꦕꦫꦏ', sentence:'ꦱꦸꦩꦸꦂꦧꦸꦠꦤ꧀', desc:'Aksara tradisional Jawa untuk bahasa Jawa dan naskah klasik.', history:'Turunan aksara Kawi, digunakan luas dalam dokumen kerajaan Jawa.'},
  { id:'bali', name:'Aksara Bali', short:'Bali', img:'assets/aksara-bali.jpg', sample:'ᬅᬓ᭄ᬱᬭ', sentence:'ᬫᬸᬲ᭄ᬭ ᬦᬶᬄᬓ᭄', desc:'Aksara Bali digunakan untuk lontar dan teks keagamaan Hindu-Bali.', history:'Mengikuti tradisi Kawi, berkembang gaya estetis Bali.'},
  { id:'sunda', name:'Aksara Sunda', short:'Aksara Sunda', img:'assets/aksara-sunda.jpg', sample:'ᮃᮊ᮪ᮞᮥᮔ᮪ᮓ', sentence:'ᮙᮔ᮪ᮓᮔ᮪ ᮘᮥᮙ᮪', desc:'Aksara tradisi Sunda, modern & klasik.', history:'Digunakan di tatar Sunda untuk naskah dan prasasti lokal.'},
  { id:'batak', name:'Aksara Batak', short:'Batak', img:'assets/aksara-batak.jpg', sample:'ᯅᯎᯑ', sentence:'ᯂᯧᯈ ᯅᯎᯑ', desc:'Aksara Batak dipakai di Sumatra Utara untuk bahasa Batak.', history:'Memiliki beberapa varian (Toba, Karo, Simalungun).'},
  { id:'lontara', name:'Lontara (Bugis/Makassar)', short:'Lontara', img:'assets/aksara-lontara.jpg', sample:'ᨀᨁᨂᨃ', sentence:'ᨑᨙᨕᨗ ᨑᨗᨊᨗ ᨑᨗᨕ', desc:'Aksara Lontara tradisional Bugis-Makassar.', history:'Dipakai untuk prasasti dan naskah adat.'},
  { id:'khmer', name:'Khmer', short:'Khmer (Kamboja)', img:'assets/aksara-khmer.jpg', sample:'កមរ', sentence:'សួស្តី', desc:'Aksara Khmer berasal dari Brahmi, digunakan di Kamboja termasuk tulisan prasasti di Nusantara pengaruh Hindu-Buddha.', history:'Kadang muncul di pengaruh kerajaan yang berhubungan dengan Nusantara.'},
  { id:'thai', name:'Thai', short:'Thai (Siam)', img:'assets/aksara-thai.jpg', sample:'ไทย', sentence:'สวัสดี', desc:'Aksara Thai dari rumpun Brahmi-Pallava, dipakai di wilayah Thailand.', history:'Terpengaruh oleh aksara India yang menyebar di Asia Tenggara.'},
  { id:'burma', name:'Burmese', short:'Burmese (Myanmar)', img:'assets/aksara-burma.jpg', sample:'မြန်မာ', sentence:'မင်္ဂလာပါ', desc:'Aksara Burma untuk bahasa Myanmar; pengaruh Brahmi.', history:'Muncul di prasasti/praktik budaya di wilayah SE Asia.'},
  { id:'jawi', name:'Jawi (Arab-Melayu)', short:'Jawi', img:'assets/aksara-jawi.jpg', sample:'جاوي', sentence:'السلام عليکم', desc:'Aksara Arab yang disesuaikan untuk bahasa Melayu (termasuk Aceh, Melayu klasik).', history:'Dipakai secara luas di kepulauan Melayu untuk naskah agama & perdagangan.'},
  { id:'baybayin', name:'Baybayin (Filipina)', short:'Baybayin', img:'assets/aksara-baybayin.jpg', sample:'ᜊᜌᜊᜒᜈ᜔', sentence:'ᜊᜌᜊᜒᜈ᜔ ᜋᜃᜇ', desc:'Sistem tulisan pra-kolonial Filipina (Tagalog dan ragam lokal).', history:'Digunakan di kepulauan Filipina sebelum kedatangan kolonial Spanyol.'}
];

/* ==========================
   PRASASTI SAMPLE DATABASE
   - placeholder entries; tambahkan / edit sesuai sumber akademik
   ========================== */
const PRASASTI = [
  { id:'canggal', name:'Prasasti Canggal', aksara:'Kawi/Jawa Kuno', lokasi:'Gunung Wukir (Magelang)', year:'732 M', img:'FOTO/prasasti canggar.jpg', original:'𑀓𑀁𑀘𑀁...', translit:'Om svasti śri Sanjaya...', translation:'Prasasti terkait pembangunan lingga oleh Sanjaya.'},
  { id:'tugu', name:'Prasasti Tugu', aksara:'Pallava / Kawi', lokasi:'Bekasi', year:'5–6 M', img:'assets/prasasti-tugu.jpg', original:'...', translit:'...', translation:'Catatan pembangunan saluran/irigasi zaman Tarumanagara.'},
  { id:'kedukan', name:'Prasasti Kedukan Bukit', aksara:'Brahmi/Old Malay', lokasi:'Palembang', year:'683 M', img:'assets/prasasti-kedukan.jpg', original:'...', translit:'Dapunta Hyang…', translation:'Catatan ekspedisi dan pendirian kekuasaan Sriwijaya.'},
  { id:'talang', name:'Prasasti Talang Tuo', aksara:'Pallava/Old Malay', lokasi:'Palembang', year:'683 M', img:'FOTO/prasasti talang tuo.jpg', original:'...', translit:'...', translation:'Catatan penanaman pohon suci & perintah raja.'},
  { id:'kotakapur', name:'Prasasti Kota Kapur', aksara:'Pallava', lokasi:'Bangka', year:'7–8 M', img:'assets/prasasti-kotakapur.jpg', original:'...', translit:'...', translation:'Seruan terhadap hukuman atas perampasan wilayah.'},
  { id:'blanjong', name:'Prasasti Blanjong', aksara:'Kawi/Bali', lokasi:'Sanur, Bali', year:'914 M', img:'assets/prasasti-blanjong.jpg', original:'ᬧᬮ᭄ᬓᬸᬲ᭄ ...', translit:'Sri Kesari Warmadewa...', translation:'Prasasti bertanda nama raja & posisi pelabuhan.'},
  { id:'luwu', name:'Prasasti Luwu', aksara:'Lontara', lokasi:'Luwu, Sulawesi Selatan', year:'Abad pertengahan', img:'assets/prasasti-luwu.jpg', original:'ᨑᨒᨗ...', translit:'...', translation:'Catatan adat & gelar bangsawan Luwu.'},
  { id:'kedah', name:'Prasasti Kedah / Kepala', aksara:'Arabic / Jawi (beberapa)', lokasi:'Kedah (Melayu), Sumatra utara', year:'abad pertengahan', img:'assets/prasasti-jawi.jpg', original:'...', translit:'...', translation:'Inskripsi/epigrafi Melayu-Arab pada situs perdagangan.'},
  { id:'batak', name:'Prasasti Hasundutan (contoh)', aksara:'Batak', lokasi:'Sumatra Utara', year:'tradisional', img:'assets/prasasti-batak.jpg', original:'...', translit:'...', translation:'Inskripsi lokal (contoh data)'},
  /* tambahkan item lain sesuai sumber valid */
];

/* ==========================
   RENDER UI
   ========================== */
const scriptGrid = document.getElementById('scriptGrid');
const txScript = document.getElementById('txScript');
const imgScript = document.getElementById('imgScript');
const prasastiList = document.getElementById('prasastiList');

function renderScripts(){
  // Note: hardcoded HTML for script grid is used in index.html, this function only fills the selects
  // fill selects
  txScript.innerHTML = SCRIPTS.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  imgScript.innerHTML = txScript.innerHTML;
}

function openScriptDetail(id){
  const s = SCRIPTS.find(x => x.id===id);
  if(!s) return;
  document.getElementById('detailImg').src = s.img;
  document.getElementById('detailName').innerText = s.name;
  document.getElementById('detailShort').innerText = s.short;
  document.getElementById('detailDesc').innerText = s.desc;
  document.getElementById('detailHistory').innerText = s.history || '(tidak tersedia)';
  document.getElementById('detailSample').innerText = s.sample || '';
  document.getElementById('detailSentence').innerText = s.sentence || '';
  document.getElementById('scriptDetail').classList.add('show');
  document.getElementById('scriptDetail').setAttribute('aria-hidden','false');
}
function closeScriptDetail(){
  document.getElementById('scriptDetail').classList.remove('show');
  document.getElementById('scriptDetail').setAttribute('aria-hidden','true');
}

/* Prasasti list (function untuk simulasi pencarian) */
function renderPrasasti(list = PRASASTI){
  // Hanya placeholder karena list awal sudah di hardcode di HTML
}

function openPrasastiDetail(id){
  const p = PRASASTI.find(x=>x.id===id);
  if(!p) return;
  document.getElementById('prImg').src = p.img;
  document.getElementById('prName').innerText = p.name;
  document.getElementById('prMeta').innerText = `${p.aksara} • ${p.lokasi} • ${p.year}`;
  document.getElementById('prOriginal').innerText = p.original || '(tidak tersedia)';
  document.getElementById('prTranslit').innerText = p.translit || '(tidak tersedia)';
  document.getElementById('prTranslation').innerText = p.translation || '(tidak tersedia)';
  document.getElementById('prasastiDetail').classList.add('show');
  document.getElementById('prasastiDetail').setAttribute('aria-hidden','false');
}
function closePrasastiDetail(){
  document.getElementById('prasastiDetail').classList.remove('show');
  document.getElementById('prasastiDetail').setAttribute('aria-hidden','true');
}

/* Search prasasti */
document.getElementById('btnSearchPrasasti').addEventListener('click', () => {
  const q = (document.getElementById('searchPrasasti').value || '').toLowerCase().trim();
  if(!q){ 
    return; 
  }
  
  alert('Simulasi pencarian: Fungsi ini akan memfilter daftar prasasti jika list di-render oleh JavaScript.');
});

/* script detail modal controls */
document.getElementById('closeScriptDetail').addEventListener('click', closeScriptDetail);
document.getElementById('closeDetailBtn').addEventListener('click', closeScriptDetail);
document.getElementById('openToTranslate').addEventListener('click', ()=>{
  closeScriptDetail();
  document.querySelector('#translator').scrollIntoView({behavior:'smooth', block:'start'});
});

/* prasasti modal controls */
document.getElementById('closePrasastiDetail').addEventListener('click', closePrasastiDetail);
document.getElementById('prBack').addEventListener('click', closePrasastiDetail);

/* initialize */
document.addEventListener('DOMContentLoaded', () => {
    renderScripts(); // activated to fill select boxes
});

/* ==========================
   TRANSLATION / OCR (SIMULASI + Tesseract.js example)
   ========================== */

/* Simple pseudo-transliteration/translation simulation function. */
function pseudoTranslate(scriptId, text){
  // simple simulation: label & reversed text as "translated"
  return `(Simulasi) [${scriptId}] → ` + text.split('').reverse().join('');
}

/* Translate text button */
document.getElementById('btnTranslateText').addEventListener('click', async () => {
  const scriptId = document.getElementById('txScript').value;
  const text = document.getElementById('inputText').value.trim();
  const out = document.getElementById('outputText');
  if(!text){ out.value = 'Masukkan teks terlebih dahulu.'; return; }
  out.value = 'Memproses translasi...';
  await new Promise(r => setTimeout(r, 700)); // simulate delay
  out.value = pseudoTranslate(scriptId, text);
});

/* OCR: use Tesseract.js if tersedia */
async function runOCRFile(file){
  const ocrOut = document.getElementById('ocrResult');
  const transOut = document.getElementById('ocrTranslate');
  if(!file){ ocrOut.value = 'Pilih file gambar terlebih dahulu.'; return; }

  // If Tesseract is loaded
  if(typeof Tesseract !== 'undefined'){
    ocrOut.value = 'Menjalankan OCR (Tesseract.js)... harap tunggu';
    try{
      const { data } = await Tesseract.recognize(file, 'eng', { logger: m => {
        // console.log(m);
      }});
      ocrOut.value = data.text || '(OCR tidak menemukan teks)';
      // then transliterate/translate
      transOut.value = '(Simulasi terjemahan) ' + pseudoTranslate(document.getElementById('imgScript').value, data.text || '');
    }catch(err){
      ocrOut.value = 'Terjadi kesalahan OCR: ' + err.message;
      transOut.value = '';
    }
  } else {
    // If Tesseract not available, fallback to simulation
    ocrOut.value = '(Simulasi OCR) Tesseract.js tidak termuat. Aktifkan CDN di HTML.';
    transOut.value = '(Simulasi) Hasil translasi dari OCR.';
  }
}

/* Button bindings for OCR */
document.getElementById('btnOCR').addEventListener('click', async () => {
  const f = document.getElementById('imageInput').files[0];
  await runOCRFile(f);
});

/* Server-side buttons (placeholders) */
document.getElementById('btnTranslateServer').addEventListener('click', () => {
  alert('Integrasi model server-side: unggah teks ke endpoint translasi/microservice untuk hasil nyata.');
});
document.getElementById('btnOCRServer').addEventListener('click', () => {
  alert('Integrasi OCR server-side: unggah gambar ke server untuk OCR & translasi lebih akurat.');
});

/* Minimal UX: close modals by clicking backdrop and escape key */
window.addEventListener('click', (e) => {
  if(e.target.classList && e.target.classList.contains('modal')) {
    e.target.classList.remove('show');
    e.target.setAttribute('aria-hidden','true');
  }
});

window.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') {
    closeScriptDetail();
    closePrasastiDetail();
  }
});