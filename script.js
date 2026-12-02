const $ = (id) => document.getElementById(id);
const AD_SECONDS = 15; // lama iklan sebelum UHD terbuka
const API = 'https://www.tikwm.com'; // layanan pihak ketiga, ganti jika berubah
let data = null;

/* ===================== Util ===================== */
function setStatus(msg, err = false) {
  const s = $('status');
  s.hidden = !msg;
  s.textContent = msg || '';
  s.classList.toggle('err', err);
}

let toastTimer;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 3000);
}

const abs = (u) => (!u ? null : u.startsWith('http') ? u : API + u);
const isTikTok = (h) => h === 'tiktok.com' || h.endsWith('.tiktok.com');
const escapeAttr = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ===================== Ambil data ===================== */
async function getInfo(link) {
  let u;
  try {
    u = new URL(link);
  } catch {
    throw new Error('Link tidak valid.');
  }
  if (!isTikTok(u.hostname)) throw new Error('Hanya link TikTok yang didukung.');

  let j;
  try {
    const r = await fetch(`${API}/api/?url=${encodeURIComponent(u.href)}&hd=1`);
    j = await r.json();
  } catch {
    throw new Error('Gagal menghubungi layanan. Coba lagi nanti.');
  }
  if (j.code !== 0 || !j.data) throw new Error(j.msg || 'Konten tidak ditemukan / akun private.');
  const d = j.data;
  return {
    title: d.title || 'TikTok',
    author: d.author?.nickname || '',
    cover: abs(d.cover),
    video: abs(d.play),
    videoHd: abs(d.hdplay),
    music: abs(d.music),
    images: (d.images || []).map(abs),
  };
}

/* ===================== Simpan file ===================== */
async function saveFile(url, name) {
  toast('Menyiapkan file...');
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error('bad');
    const blob = await r.blob();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    toast('Download dimulai ⬇');
  } catch {
    // Fallback jika diblokir browser (CORS): buka file di tab baru
    window.open(url, '_blank', 'noopener');
    toast('Tekan lama / klik kanan pada file lalu pilih Simpan.');
  }
}

/* ===================== Iklan ===================== */
function activeBanners(list) {
  const today = new Date().toISOString().slice(0, 10);
  return (list || []).filter((b) => b.img && (!b.until || b.until >= today));
}

function bannerHTML(b) {
  return `<a href="${escapeAttr(b.link || '#')}" target="_blank" rel="sponsored noopener">
    <img src="${escapeAttr(b.img)}" alt="${escapeAttr(b.alt || 'Sponsor')}" loading="lazy" />
    <span class="ad-label">Iklan</span></a>`;
}

function mailLink() {
  const c = SITE_ADS.contact;
  return `mailto:${c.email}?subject=${encodeURIComponent(c.subject || '')}&body=${encodeURIComponent(c.body || '')}`;
}

function renderBanner(el, list) {
  const items = activeBanners(list);
  if (items.length) {
    el.innerHTML = bannerHTML(items[Math.floor(Math.random() * items.length)]);
  } else {
    el.innerHTML = `<a class="ad-empty" href="${mailLink()}">📣 Pasang iklan di sini</a>`;
  }
}

function initAds() {
  renderBanner($('adTop'), SITE_ADS.banners.top);
  renderBanner($('adBottom'), SITE_ADS.banners.bottom);

  $('mailBtn').href = mailLink();
  $('mailText').textContent = SITE_ADS.contact.email;
}

function youtubeId(v) {
  v = (v || '').trim();
  if (!v) return null;
  const m = v.match(/(?:shorts\/|youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  return /^[A-Za-z0-9_-]{11}$/.test(v) ? v : null;
}

function fillModalAd() {
  const slot = $('adSlot');
  slot.innerHTML = '';
  const code = (SITE_ADS.modalNetworkCode || '').trim();
  if (code) {
    // createContextualFragment membuat <script> dari jaringan iklan ikut berjalan
    slot.appendChild(document.createRange().createContextualFragment(code));
    return;
  }
  const yt = youtubeId(SITE_ADS.modalYoutube);
  if (yt) {
    slot.innerHTML = `<div class="yt-wrap"><iframe src="https://www.youtube.com/embed/${yt}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
    return;
  }
  const items = activeBanners(SITE_ADS.banners.modal);
  if (items.length) {
    slot.innerHTML = bannerHTML(items[Math.floor(Math.random() * items.length)]);
  } else {
    slot.innerHTML = `<a class="ad-empty" style="width:100%" href="${mailLink()}">📣 Pasang iklan di sini</a>`;
  }
}

/* ===================== Event ===================== */
$('paste').onclick = async () => {
  try {
    $('url').value = await navigator.clipboard.readText();
    toast('Link ditempel ✓');
  } catch {
    setStatus('Izinkan akses clipboard atau tempel manual.', true);
  }
};

$('form').onsubmit = async (e) => {
  e.preventDefault();
  $('result').hidden = true;
  setStatus('Mengambil data...');
  $('go').disabled = true;
  $('go').classList.add('loading');
  try {
    data = await getInfo($('url').value.trim());
    render();
    setStatus('');
    $('result').scrollIntoView({ behavior: 'smooth', block: 'center' });
  } catch (err) {
    setStatus(err.message, true);
  } finally {
    $('go').disabled = false;
    $('go').classList.remove('loading');
  }
};

function render() {
  $('cover').src = data.cover || '';
  $('title').textContent = data.title;
  $('author').textContent = data.author ? '@' + data.author : '';

  const isPhoto = data.images.length > 0;
  $('dlSd').hidden = isPhoto || !data.video;
  $('dlHd').hidden = isPhoto || !data.videoHd;
  $('dlMp3').hidden = !data.music;

  $('photos').hidden = !isPhoto;
  if (isPhoto) {
    $('count').textContent = data.images.length + ' foto';
    $('grid').innerHTML = '';
    data.images.forEach((src, i) => {
      const a = document.createElement('a');
      a.href = src;
      a.innerHTML = `<img src="${escapeAttr(src)}" alt="foto ${i + 1}" loading="lazy" referrerpolicy="no-referrer" />`;
      a.onclick = (e) => {
        e.preventDefault();
        saveFile(src, `foto-${i + 1}.jpg`);
      };
      $('grid').appendChild(a);
    });
  }
  $('result').hidden = false;
}

$('dlSd').onclick = () => saveFile(data.video, 'tiksave-hd.mp4');
$('dlMp3').onclick = () => saveFile(data.music, 'tiksave-audio.mp3');
$('dlAll').onclick = () => {
  data.images.forEach((src, i) => setTimeout(() => saveFile(src, `foto-${i + 1}.jpg`), i * 700));
};

/* ===== Iklan sebelum UHD ===== */
let timer = null;
$('dlHd').onclick = () => {
  fillModalAd();
  $('adModal').hidden = false;
  $('adClose').disabled = true;
  let left = AD_SECONDS;
  const bar = $('adBar');
  bar.style.transition = 'none';
  bar.style.width = '0%';
  void bar.offsetWidth;
  bar.style.transition = 'width 1s linear';
  $('adTimer').textContent = `Tunggu ${left} detik untuk membuka UHD...`;
  clearInterval(timer);
  timer = setInterval(() => {
    left--;
    bar.style.width = ((AD_SECONDS - left) / AD_SECONDS) * 100 + '%';
    if (left <= 0) {
      clearInterval(timer);
      $('adTimer').textContent = 'UHD terbuka! 🎉';
      $('adClose').disabled = false;
    } else {
      $('adTimer').textContent = `Tunggu ${left} detik untuk membuka UHD...`;
    }
  }, 1000);
};
$('adCancel').onclick = () => {
  clearInterval(timer);
  $('adModal').hidden = true;
  $('adSlot').innerHTML = '';
};
$('adClose').onclick = () => {
  $('adModal').hidden = true;
  $('adSlot').innerHTML = '';
  saveFile(data.videoHd, 'tiksave-uhd.mp4');
};

initAds();
