document.documentElement.classList.add("js");

// =====================================================================
//  AYARLAR: kendi bilgilerinizle değiştirin
// =====================================================================
const WHATSAPP_NO = "905551234567"; // başında 0 olmadan, ülke koduyla
const DUKKAN_ADI = "Örnek Esnaf Market";

// Teslimat bölgeleri: ad, teslimat ücreti (₺) ve o bölge için minimum sipariş tutarı (₺)
const TESLIMAT_BOLGELERI = [
  { ad: "Mahalle içi (kurye)", ucret: 0, min: 100 },
  { ad: "Şehir içi", ucret: 30, min: 200 },
  { ad: "Şehir dışı (kargo)", ucret: 60, min: 400 },
];
// Bu tutar ve üzerindeki siparişlerde teslimat ücretsiz olur. 0 yazarsanız uygulanmaz.
const UCRETSIZ_TESLIMAT_ESIGI = 750;

const ODEME_YONTEMLERI = [
  { id: "kapida-nakit", ad: "Kapıda nakit" },
  { id: "kapida-kart", ad: "Kapıda kredi/banka kartı" },
  { id: "havale", ad: "Havale / EFT" },
];
// Havale / EFT seçilince müşteriye gösterilir
const BANKA = { banka: "Banka adı", sahip: "Ad Soyad / Firma Unvanı", iban: "TR00 0000 0000 0000 0000 0000 00" };

// Google Analytics ölçüm kimliği (örn. "G-XXXXXXXXXX").
// Boş bırakırsanız analiz çerezi hiç yüklenmez. Doluysa yalnızca "Kabul Et" diyenlerde yüklenir.
const ANALITIK_ID = "";

// Gerçek müşteri yorumları. Yalnızca gerçek müşterilerinizin izniyle ekleyin.
// Liste boşsa "Müşteri Yorumları" bölümü hiç görünmez. Örnek biçim:
// { ad: "Ayşe K.", metin: "Ürünler çok tazeydi, teslimat hızlıydı.", puan: 5 },
const yorumlar = [];

// =====================================================================
//  KATEGORİLER
// =====================================================================
const kategoriler = [
  { id: "kuruyemis", ad: "Kuruyemiş", emoji: "🥜" },
  { id: "sut", ad: "Süt Ürünleri", emoji: "🧀" },
  { id: "sebze-meyve", ad: "Sebze-Meyve", emoji: "🍎" },
  { id: "abur-cubur", ad: "Abur Cubur", emoji: "🍫" },
  { id: "icecek", ad: "İçecek", emoji: "🥤" },
  { id: "yoresel", ad: "Bal ve Yöresel", emoji: "🍯" },
];

// =====================================================================
//  ÜRÜNLER
//  foto     : ana fotoğraf (images klasörü). Dosya yoksa emoji görünür.
//  fotolar  : (isteğe bağlı) detay penceresindeki ek fotoğraflar
//  detay    : (isteğe bağlı) detay penceresindeki uzun açıklama
//  stok     : (isteğe bağlı) adet. 0 = "Stokta yok". Alanı silerseniz stok sınırsız sayılır.
//  eskiFiyat, rozet : (isteğe bağlı) yalnızca gerçek indirimlerde kullanın
// =====================================================================
const urunler = [
  // Kuruyemiş
  { id: 1, kategori: "kuruyemis", ad: "Çiğ Badem (500 g)", aciklama: "Taze mahsul, kavrulmamış.", detay: "Taze mahsul, kavrulmamış çiğ badem. Serin ve kuru yerde, kapalı kapta saklayın.", fiyat: 280, eskiFiyat: 320, rozet: "İndirim", emoji: "🌰", foto: "images/cig-badem.jpg", fotolar: ["images/cig-badem.jpg", "images/cig-badem-2.jpg"] },
  { id: 2, kategori: "kuruyemis", ad: "Antep Fıstığı (250 g)", aciklama: "İri tane, taze kavrulmuş.", fiyat: 390, emoji: "🥜", foto: "images/antep-fistigi.jpg" },
  { id: 3, kategori: "kuruyemis", ad: "Ceviz İçi (250 g)", aciklama: "Açık renk, taze ceviz içi.", fiyat: 220, stok: 0, emoji: "🌰", foto: "images/ceviz-ici.jpg" },
  { id: 4, kategori: "kuruyemis", ad: "Fındık İçi (500 g)", aciklama: "Kavrulmuş, doğal fındık.", fiyat: 300, emoji: "🥜", foto: "images/findik-ici.jpg" },
  // Süt ürünleri
  { id: 5, kategori: "sut", ad: "Beyaz Peynir (1 kg)", aciklama: "Tam yağlı, tulum olgunlaşmış.", fiyat: 340, rozet: "Çok Satan", emoji: "🧀", foto: "images/beyaz-peynir.jpg" },
  { id: 6, kategori: "sut", ad: "Kaşar Peyniri (500 g)", aciklama: "Eski kaşar, dilimlenebilir.", fiyat: 260, emoji: "🧀", foto: "images/kasar-peyniri.jpg" },
  { id: 7, kategori: "sut", ad: "Süzme Yoğurt (1 kg)", aciklama: "Köy usulü, koyu kıvamlı.", fiyat: 120, stok: 3, emoji: "🥛", foto: "images/suzme-yogurt.jpg" },
  { id: 8, kategori: "sut", ad: "Tereyağı (500 g)", aciklama: "Doğal, katkısız.", fiyat: 310, emoji: "🧈", foto: "images/tereyagi.jpg" },
  // Sebze-meyve
  { id: 9, kategori: "sebze-meyve", ad: "Domates (1 kg)", aciklama: "Günlük taze, tarla domatesi.", fiyat: 45, emoji: "🍅", foto: "images/domates.jpg" },
  { id: 10, kategori: "sebze-meyve", ad: "Salatalık (1 kg)", aciklama: "Taze, çıtır.", fiyat: 35, emoji: "🥒", foto: "images/salatalik.jpg" },
  { id: 11, kategori: "sebze-meyve", ad: "Elma (1 kg)", aciklama: "Amasya elması.", fiyat: 40, emoji: "🍎", foto: "images/elma.jpg" },
  { id: 12, kategori: "sebze-meyve", ad: "Portakal (1 kg)", aciklama: "Sulu, sofralık.", fiyat: 30, emoji: "🍊", foto: "images/portakal.jpg" },
  // Abur cubur
  { id: 13, kategori: "abur-cubur", ad: "Patates Cipsi (büyük boy)", aciklama: "Klasik tuzlu.", fiyat: 55, emoji: "🥔", foto: "images/patates-cipsi.jpg" },
  { id: 14, kategori: "abur-cubur", ad: "Sütlü Çikolata", aciklama: "Fındıklı, 80 g.", fiyat: 35, rozet: "Yeni", emoji: "🍫", foto: "images/sutlu-cikolata.jpg" },
  { id: 15, kategori: "abur-cubur", ad: "Bisküvi Paketi", aciklama: "Kremalı, aile boyu.", fiyat: 40, emoji: "🍪", foto: "images/biskuvi.jpg" },
  // İçecek
  { id: 16, kategori: "icecek", ad: "Maden Suyu (6'lı)", aciklama: "Doğal, soda.", fiyat: 60, emoji: "💧", foto: "images/maden-suyu.jpg" },
  { id: 17, kategori: "icecek", ad: "Ayran (1 L)", aciklama: "Köpüklü, soğuk.", fiyat: 30, emoji: "🥛", foto: "images/ayran.jpg" },
  { id: 18, kategori: "icecek", ad: "Meyve Suyu (1 L)", aciklama: "Karışık, şekersiz.", fiyat: 45, emoji: "🧃", foto: "images/meyve-suyu.jpg" },
  // Bal ve yöresel
  { id: 19, kategori: "yoresel", ad: "Çiçek Balı (450 g)", aciklama: "Süzme, katkısız, yöresel çiçek balı.", fiyat: 350, rozet: "Çok Satan", emoji: "🍯", foto: "images/cicek-bali.jpg" },
  { id: 20, kategori: "yoresel", ad: "Kestane Balı (450 g)", aciklama: "Koyu renkli, yoğun aromalı.", fiyat: 450, emoji: "🍯", foto: "images/kestane-bali.jpg" },
  { id: 21, kategori: "yoresel", ad: "Pul Biber (200 g)", aciklama: "Güneşte kurutulmuş, acılı.", fiyat: 90, emoji: "🌶️", foto: "images/pul-biber.jpg" },
  { id: 22, kategori: "yoresel", ad: "Zeytinyağı (1 L)", aciklama: "Soğuk sıkım, naturel sızma.", fiyat: 420, eskiFiyat: 480, rozet: "İndirim", emoji: "🫒", foto: "images/zeytinyagi.jpg" },
];

let seciliKategori = "hepsi";

// =====================================================================
//  YARDIMCILAR
// =====================================================================
const $ = (s) => document.querySelector(s);
const tl = (n) => n.toLocaleString("tr-TR") + " ₺";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function bildir(mesaj) {
  const b = $("#bildirim");
  b.textContent = mesaj;
  b.classList.add("goster");
  clearTimeout(b._zaman);
  b._zaman = setTimeout(() => b.classList.remove("goster"), 2800);
}

// =====================================================================
//  SEPET
// =====================================================================
let sepet = [];
try { sepet = JSON.parse(localStorage.getItem("sepet")) || []; } catch (e) { sepet = []; }

function kaydet() {
  try { localStorage.setItem("sepet", JSON.stringify(sepet)); } catch (e) {}
}

function kategorileriCiz() {
  const hepsi = { id: "hepsi", ad: "Tümü", emoji: "🛍️" };
  $("#kategoriler").innerHTML = [hepsi, ...kategoriler].map((k) => `
    <button class="kategori ${k.id === seciliKategori ? "aktif" : ""}" data-kategori="${k.id}">
      <span>${k.emoji}</span>${k.ad}
    </button>`).join("");
}

// Görsel dosyası bulunamazsa emoji gösterilir (küçük resimlerde ise kaldırılır)
document.addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName !== "IMG") return;
  if (img.dataset.emoji) {
    const kutu = document.createElement("div");
    kutu.className = "gorsel";
    kutu.textContent = img.dataset.emoji;
    if (img.dataset.detay) kutu.dataset.detay = img.dataset.detay;
    img.replaceWith(kutu);
  } else if (img.closest(".kucuk")) {
    img.closest(".kucuk").remove();
  }
}, true);

function urunleriCiz() {
  const q = $("#arama").value.trim().toLocaleLowerCase("tr");
  const sirala = $("#siralama").value;
  const kat = kategoriler.find((k) => k.id === seciliKategori);

  // Arama varsa tüm kategorilerde ara, yoksa seçili kategoriyi göster
  let liste = q
    ? urunler.filter((u) => u.ad.toLocaleLowerCase("tr").includes(q) || u.aciklama.toLocaleLowerCase("tr").includes(q))
    : seciliKategori === "hepsi" ? urunler.slice() : urunler.filter((u) => u.kategori === seciliKategori);

  if (sirala === "artan") liste.sort((a, b) => a.fiyat - b.fiyat);
  if (sirala === "azalan") liste.sort((a, b) => b.fiyat - a.fiyat);
  if (sirala === "ad") liste.sort((a, b) => a.ad.localeCompare(b.ad, "tr"));

  const baslik = q ? `"${$("#arama").value.trim()}" için sonuçlar` : kat ? `${kat.emoji} ${kat.ad}` : "Tüm Ürünler";
  $("#kategoriBaslik").textContent = `${baslik} (${liste.length})`;

  $("#urunListesi").innerHTML = liste.map((u) => {
    const tukendi = u.stok === 0;
    const rozet = tukendi ? "Stokta Yok" : u.rozet;
    const gorsel = u.foto
      ? `<img src="${u.foto}" data-emoji="${u.emoji}" data-detay="${u.id}" alt="${esc(u.ad)}" loading="lazy" width="400" height="160">`
      : `<div class="gorsel" data-detay="${u.id}" aria-hidden="true">${u.emoji}</div>`;
    return `
    <article class="urun reveal${tukendi ? " tukendi" : ""}">
      ${rozet ? `<span class="rozet" data-tur="${rozet}">${rozet}</span>` : ""}
      ${gorsel}
      <div class="bilgi">
        <h3 data-detay="${u.id}">${u.ad}</h3>
        <p>${u.aciklama}</p>
        <button class="detay-link" data-detay="${u.id}">Detayları gör</button>
        <span class="fiyat">${tl(u.fiyat)}${u.eskiFiyat ? `<del>${tl(u.eskiFiyat)}</del>` : ""}</span>
        ${u.stok > 0 && u.stok <= 5 ? `<small class="az-stok">Son ${u.stok} adet</small>` : ""}
        <button class="btn" data-ekle="${u.id}" ${tukendi ? "disabled" : ""}>${tukendi ? "Stokta Yok" : "Sepete Ekle"}</button>
      </div>
    </article>`;
  }).join("") || '<p class="bos">Aradığınız ürün bulunamadı.</p>';
  revealGozle();
}

function hesapla() {
  const ara = sepet.reduce((t, s) => t + urunler.find((x) => x.id === s.id).fiyat * s.adet, 0);
  const bolge = TESLIMAT_BOLGELERI[+$("#bolge").value] || TESLIMAT_BOLGELERI[0];
  const ucretsiz = UCRETSIZ_TESLIMAT_ESIGI > 0 && ara >= UCRETSIZ_TESLIMAT_ESIGI;
  const kargo = ara === 0 || ucretsiz ? 0 : bolge.ucret;
  return { ara, bolge, kargo, ucretsiz, toplam: ara + kargo };
}

function ozetiGuncelle() {
  const h = hesapla();
  $("#araToplam").textContent = tl(h.ara);
  $("#kargoTutar").textContent = h.ara === 0 ? "—" : h.kargo === 0 ? "Ücretsiz" : tl(h.kargo);
  $("#sepetToplam").textContent = tl(h.toplam);

  let mesaj = "";
  if (h.ara > 0 && h.ara < h.bolge.min) {
    mesaj = `${h.bolge.ad} için minimum sipariş tutarı ${tl(h.bolge.min)}. ${tl(h.bolge.min - h.ara)} daha ekleyin.`;
  } else if (h.ara > 0 && !h.ucretsiz && UCRETSIZ_TESLIMAT_ESIGI > 0 && h.bolge.ucret > 0) {
    mesaj = `${tl(UCRETSIZ_TESLIMAT_ESIGI - h.ara)} daha ekleyin, teslimat ücretsiz olsun.`;
  }
  $("#sepetUyari").hidden = !mesaj;
  $("#sepetUyari").textContent = mesaj;
}

function sepetiCiz() {
  // Listeden kaldırılan veya stoğu azalan ürünleri sepette düzelt
  sepet = sepet.filter((s) => {
    const u = urunler.find((x) => x.id === s.id);
    if (!u || u.stok === 0) return false;
    if (u.stok !== undefined && s.adet > u.stok) s.adet = u.stok;
    return s.adet > 0;
  });

  $("#sepetIcerik").innerHTML = sepet.length
    ? sepet.map((s) => {
        const u = urunler.find((x) => x.id === s.id);
        return `<div class="sepet-satir">
          <span class="ad">${u.ad}<br><small>${tl(u.fiyat)} × ${s.adet} = ${tl(u.fiyat * s.adet)}</small></span>
          <span class="adet">
            <button data-azalt="${u.id}" aria-label="Azalt">−</button>
            <span>${s.adet}</span>
            <button data-artir="${u.id}" aria-label="Artır">+</button>
          </span>
        </div>`;
      }).join("")
    : '<p class="bos">Sepetiniz boş.</p>';

  ozetiGuncelle();
  $("#sepetSayi").textContent = sepet.reduce((t, s) => t + s.adet, 0);
  kaydet();
}

// Başarılıysa true döner. Stok sınırını aşarsa uyarır ve false döner.
function degistir(id, fark) {
  const u = urunler.find((x) => x.id === id);
  if (!u) return false;
  const satir = sepet.find((s) => s.id === id);
  const yeni = (satir ? satir.adet : 0) + fark;
  if (fark > 0 && u.stok !== undefined && yeni > u.stok) {
    bildir(u.stok === 0 ? "Bu ürün şu an stokta yok." : `Bu üründen en fazla ${u.stok} adet sipariş verebilirsiniz.`);
    return false;
  }
  if (satir) {
    satir.adet = yeni;
    if (satir.adet <= 0) sepet = sepet.filter((s) => s.id !== id);
  } else if (fark > 0) {
    sepet.push({ id, adet: fark });
  }
  sepetiCiz();
  return true;
}

function panel(ac) {
  $("#sepetPanel").classList.toggle("acik", ac);
  $("#sepetPanel").setAttribute("aria-hidden", String(!ac));
}

// =====================================================================
//  SEPETE EKLE ANİMASYONU
// =====================================================================
function sepetiZiplat() {
  const b = $("#sepetAc");
  b.classList.remove("zipla");
  void b.offsetWidth; // animasyonu yeniden başlatmak için
  b.classList.add("zipla");
}

function ucurAnimasyon(buton) {
  // 1) Butonda kısa "Eklendi" geri bildirimi
  if (!buton.dataset.eski) buton.dataset.eski = buton.textContent;
  buton.textContent = "✓ Eklendi";
  buton.classList.add("eklendi");
  clearTimeout(buton._zaman);
  buton._zaman = setTimeout(() => {
    buton.textContent = buton.dataset.eski;
    buton.classList.remove("eklendi");
  }, 900);

  // 2) Ürün görseli sepet simgesine uçar
  const kart = buton.closest(".urun");
  const kaynak = kart && kart.querySelector("img, .gorsel");
  const azalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!kaynak || azalt || !document.documentElement.animate) { sepetiZiplat(); return; }

  const k = kaynak.getBoundingClientRect();
  const s = $("#sepetAc").getBoundingClientRect();
  const boyut = 64;
  const uc = document.createElement("div");
  uc.className = "ucan";
  if (kaynak.tagName === "IMG") uc.style.backgroundImage = `url("${kaynak.currentSrc || kaynak.src}")`;
  else uc.textContent = kaynak.textContent;
  uc.style.left = k.left + k.width / 2 - boyut / 2 + "px";
  uc.style.top = k.top + k.height / 2 - boyut / 2 + "px";
  document.body.appendChild(uc);

  const dx = s.left + s.width / 2 - (k.left + k.width / 2);
  const dy = s.top + s.height / 2 - (k.top + k.height / 2);
  uc.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 70}px) scale(.85)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(.25)`, opacity: 0.5 },
    ],
    { duration: 750, easing: "cubic-bezier(.4, 0, .6, 1)" }
  ).onfinish = () => { uc.remove(); sepetiZiplat(); };
}

// =====================================================================
//  ÜRÜN DETAY PENCERESİ
// =====================================================================
let modalUrun = null;
let modalAdet = 1;

function detayAc(id) {
  const u = urunler.find((x) => x.id === id);
  if (!u) return;
  modalUrun = u;
  modalAdet = 1;

  const fotolar = (u.fotolar && u.fotolar.length ? u.fotolar : [u.foto]).filter(Boolean);
  const kat = kategoriler.find((k) => k.id === u.kategori);
  const tukendi = u.stok === 0;
  const stokSinif = tukendi ? "stok-yok" : u.stok !== undefined && u.stok <= 5 ? "stok-az" : "stok-var";
  const stokMetin = tukendi ? "Stokta yok" : u.stok !== undefined && u.stok <= 5 ? `Son ${u.stok} adet` : "Stokta var";

  $("#modalIcerik").innerHTML = `
    <div class="galeri">
      <div class="ana-foto" id="anaFoto">
        ${fotolar.length
          ? `<img src="${fotolar[0]}" data-emoji="${u.emoji}" alt="${esc(u.ad)}">`
          : `<div class="gorsel">${u.emoji}</div>`}
      </div>
      ${fotolar.length > 1 ? `<div class="kucukler">${fotolar.map((f, i) =>
        `<button class="kucuk ${i === 0 ? "aktif" : ""}" data-foto="${f}" aria-label="Fotoğraf ${i + 1}"><img src="${f}" alt="" loading="lazy"></button>`
      ).join("")}</div>` : ""}
    </div>
    <div class="modal-bilgi">
      <span class="modal-kat">${kat ? kat.emoji + " " + kat.ad : ""}</span>
      <h2 id="modalBaslik">${u.ad}</h2>
      <p class="modal-fiyat">${tl(u.fiyat)}${u.eskiFiyat ? `<del>${tl(u.eskiFiyat)}</del>` : ""}</p>
      <p>${u.detay || u.aciklama}</p>
      <p class="stok-durum ${stokSinif}">${stokMetin}</p>
      ${tukendi ? "" : `<div class="modal-adet">
        <button data-md="-1" aria-label="Azalt">−</button><span id="modalAdet">1</span><button data-md="1" aria-label="Artır">+</button>
      </div>`}
      <button class="btn" id="modalEkle" ${tukendi ? "disabled" : ""}>${tukendi ? "Stokta Yok" : "Sepete Ekle"}</button>
    </div>`;

  $("#urunModal").hidden = false;
  document.body.classList.add("modal-acik");
  try { history.replaceState(null, "", "#urun-" + id); } catch (e) {}
  $("#modalKapat").focus();
}

function modalKapat() {
  $("#urunModal").hidden = true;
  document.body.classList.remove("modal-acik");
  modalUrun = null;
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
}

// =====================================================================
//  TIKLAMALAR
// =====================================================================
document.addEventListener("click", (e) => {
  const t = e.target;

  const kat = t.closest("[data-kategori]");
  if (kat) {
    seciliKategori = kat.dataset.kategori;
    $("#arama").value = "";
    kategorileriCiz();
    urunleriCiz();
  }

  const det = t.closest("[data-detay]");
  if (det) detayAc(+det.dataset.detay);

  if (t.dataset.ekle) { if (degistir(+t.dataset.ekle, 1)) ucurAnimasyon(t); }
  if (t.dataset.artir) degistir(+t.dataset.artir, 1);
  if (t.dataset.azalt) degistir(+t.dataset.azalt, -1);

  // Detay penceresi içinde
  const kucuk = t.closest("[data-foto]");
  if (kucuk && modalUrun) {
    $("#anaFoto").innerHTML = `<img src="${kucuk.dataset.foto}" data-emoji="${modalUrun.emoji}" alt="${esc(modalUrun.ad)}">`;
    document.querySelectorAll(".kucuk").forEach((b) => b.classList.toggle("aktif", b === kucuk));
  }
  const md = t.closest("[data-md]");
  if (md && modalUrun) {
    const yeni = modalAdet + +md.dataset.md;
    const ust = modalUrun.stok !== undefined ? modalUrun.stok : 99;
    if (yeni >= 1 && yeni <= ust) { modalAdet = yeni; $("#modalAdet").textContent = modalAdet; }
    else if (yeni > ust) bildir(`Bu üründen en fazla ${ust} adet sipariş verebilirsiniz.`);
  }
  if (t.id === "modalEkle" && modalUrun) {
    if (degistir(modalUrun.id, modalAdet)) {
      bildir(`${modalAdet} adet sepete eklendi`);
      sepetiZiplat();
    }
  }
  if (t.id === "urunModal" || t.id === "modalKapat") modalKapat();
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("#urunModal").hidden) modalKapat();
  else panel(false);
});

$("#sepetAc").addEventListener("click", () => panel(true));
$("#sepetKapat").addEventListener("click", () => panel(false));
$("#sepetTemizle").addEventListener("click", () => { sepet = []; sepetiCiz(); });

// =====================================================================
//  TESLİMAT BÖLGESİ VE ÖDEME YÖNTEMİ
// =====================================================================
function bolgeleriKur() {
  $("#bolge").innerHTML = TESLIMAT_BOLGELERI.map((b, i) =>
    `<option value="${i}">${b.ad} (${b.ucret ? tl(b.ucret) : "ücretsiz"})</option>`).join("");
  $("#odeme").innerHTML = ODEME_YONTEMLERI.map((o) => `<option value="${o.id}">${o.ad}</option>`).join("");
  $("#bolge").addEventListener("change", ozetiGuncelle);
  $("#odeme").addEventListener("change", havaleBilgisiniGuncelle);
}

function havaleBilgisiniGuncelle() {
  const kutu = $("#havaleBilgi");
  const havale = $("#odeme").value === "havale";
  kutu.hidden = !havale;
  if (havale) {
    kutu.innerHTML = `<strong>Havale / EFT bilgileri</strong><br>${esc(BANKA.banka)}<br>${esc(BANKA.sahip)}<br>IBAN: ${esc(BANKA.iban)}<br>
      <small>Ödemeyi yaptıktan sonra dekontu WhatsApp'tan iletin. Sipariş, ödeme hesaba geçince hazırlanır.</small>`;
  }
}

// =====================================================================
//  WHATSAPP İLE SİPARİŞ
// =====================================================================
$("#siparisGonder").addEventListener("click", () => {
  if (sepet.length === 0) return bildir("Sepetiniz boş.");
  const h = hesapla();
  const ad = $("#adSoyad").value.trim();
  const tel = $("#telefon").value.trim();
  const adres = $("#adres").value.trim();
  const not = $("#siparisNotu").value.trim();
  const odeme = ODEME_YONTEMLERI.find((o) => o.id === $("#odeme").value);

  if (!ad || !tel || !adres) return bildir("Lütfen adınızı, telefonunuzu ve adresinizi yazın.");
  if (tel.replace(/\D/g, "").length < 10) return bildir("Lütfen geçerli bir telefon numarası yazın.");
  if (h.ara < h.bolge.min) return bildir(`${h.bolge.ad} için minimum sipariş tutarı ${tl(h.bolge.min)}.`);
  if (!$("#sozlesmeOnay").checked) return bildir("Devam etmek için sözleşme ve iade koşullarını onaylamalısınız.");

  const satirlar = sepet.map((s) => {
    const u = urunler.find((x) => x.id === s.id);
    return `• ${u.ad} x${s.adet} = ${tl(u.fiyat * s.adet)}`;
  });
  const mesaj =
    `Merhaba, ${DUKKAN_ADI} üzerinden sipariş vermek istiyorum:\n\n` +
    satirlar.join("\n") +
    `\n\nAra toplam: ${tl(h.ara)}` +
    `\nTeslimat (${h.bolge.ad}): ${h.kargo === 0 ? "Ücretsiz" : tl(h.kargo)}` +
    `\nGenel toplam: ${tl(h.toplam)}` +
    `\n\nAd Soyad: ${ad}\nTelefon: ${tel}\nAdres: ${adres}` +
    `\nÖdeme yöntemi: ${odeme.ad}` +
    (not ? `\nNot: ${not}` : "") +
    `\n\nMesafeli satış sözleşmesini ve iade koşullarını okudum, kabul ediyorum.`;
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(mesaj)}`, "_blank");
});

// =====================================================================
//  ÇEREZ TERCİHİ (Kabul / Reddet)
// =====================================================================
function cerezTercihi() {
  try { return localStorage.getItem("cerezTercih"); } catch (e) { return null; }
}
function cerezTercihiKaydet(deger) {
  try { localStorage.setItem("cerezTercih", deger); } catch (e) {}
}

function analitikYukle() {
  if (!ANALITIK_ID || window.__analitik) return;
  window.__analitik = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ANALITIK_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", ANALITIK_ID);
}

$("#cerezKabul").addEventListener("click", () => {
  cerezTercihiKaydet("kabul");
  $("#cerez").hidden = true;
  analitikYukle();
});
$("#cerezRed").addEventListener("click", () => {
  cerezTercihiKaydet("red");
  $("#cerez").hidden = true;
  if (ANALITIK_ID) window["ga-disable-" + ANALITIK_ID] = true;
});
$("#cerezAyar").addEventListener("click", (e) => {
  e.preventDefault();
  $("#cerez").hidden = false;
});

// =====================================================================
//  MÜŞTERİ YORUMLARI (liste doluysa görünür)
// =====================================================================
function yorumlariCiz() {
  if (!yorumlar.length) return;
  $("#yorumlar").hidden = false;
  $("#yorumListesi").innerHTML = yorumlar.map((y) => {
    const p = Math.max(1, Math.min(5, y.puan || 5));
    return `<div class="yorum reveal">
      <div class="yildiz" aria-label="${p} yıldız">${"★".repeat(p)}${"☆".repeat(5 - p)}</div>
      <p>${esc(y.metin)}</p>
      <b>${esc(y.ad)}</b>
    </div>`;
  }).join("");
}

// =====================================================================
//  HERO: SÜZÜLEN ÜRÜN FOTOĞRAFLARI (dokununca patlar)
//  Buradaki fotoğraf adlarını kendi images klasörünüzdeki dosyalarla değiştirebilirsiniz.
//  Dosya bulunamazsa o fotoğraf hiç gösterilmez.
// =====================================================================
const yuzenAyar = [
  { foto: "images/cicek-bali.jpg",     konum: { left: "5%",  top: "12%" },     w: 124, r: -8, s: 7,   d: 0,  b: 0 },
  { foto: "images/antep-fistigi.jpg",  konum: { right: "6%", top: "9%" },      w: 104, r: 7,  s: 8,   d: -2, b: 1 },
  { foto: "images/elma.jpg",           konum: { left: "13%", bottom: "20%" },  w: 86,  r: 6,  s: 6.5, d: -3, b: 2 },
  { foto: "images/beyaz-peynir.jpg",   konum: { right: "12%", bottom: "24%" }, w: 114, r: -6, s: 7.5, d: -1, b: 0 },
  { foto: "images/zeytinyagi.jpg",     konum: { right: "28%", top: "4%" },     w: 78,  r: 9,  s: 9,   d: -4, b: 2 },
];
const PATLAMA_RENKLERI = ["#fde68a", "#f59e0b", "#ffffff", "#86efac", "#16a34a"];
const hareketAzalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function patlat(el) {
  if (el.dataset.pop) return;
  el.dataset.pop = "1";
  const kap = $("#yuzenler");
  const img = el.querySelector("img");
  const rot = el.dataset.r || 0;

  if (hareketAzalt || !img.animate) {
    el.classList.add("patladi");
  } else {
    // merkez noktası
    const kr = kap.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    const cx = er.left - kr.left + er.width / 2;
    const cy = er.top - kr.top + er.height / 2;

    // fotoğraf şişip kaybolur
    const a = img.animate(
      [
        { transform: `rotate(${rot}deg) scale(1)`, opacity: 1 },
        { transform: `rotate(${rot}deg) scale(1.25)`, opacity: 0.8, offset: 0.5 },
        { transform: `rotate(${rot}deg) scale(1.6)`, opacity: 0 },
      ],
      { duration: 240, easing: "ease-out", fill: "forwards" }
    );
    a.onfinish = () => { el.classList.add("patladi"); a.cancel(); };

    // yayılan halka
    const halka = document.createElement("div");
    halka.className = "halka";
    halka.style.cssText = `left:${cx - 15}px; top:${cy - 15}px; width:30px; height:30px;`;
    kap.appendChild(halka);
    halka.animate(
      [{ transform: "scale(.4)", opacity: 0.9 }, { transform: "scale(5)", opacity: 0 }],
      { duration: 550, easing: "ease-out" }
    ).onfinish = () => halka.remove();

    // parçacıklar
    for (let i = 0; i < 18; i++) {
      const p = document.createElement("div");
      p.className = "parcacik";
      const boy = 6 + Math.random() * 8;
      p.style.cssText =
        `left:${cx - boy / 2}px; top:${cy - boy / 2}px; width:${boy}px; height:${boy}px;` +
        `background:${PATLAMA_RENKLERI[i % PATLAMA_RENKLERI.length]};` +
        `border-radius:${i % 3 === 0 ? "2px" : "50%"};`;
      kap.appendChild(p);
      const aci = (Math.PI * 2 * i) / 18 + Math.random() * 0.5;
      const mesafe = 50 + Math.random() * 70;
      p.animate(
        [
          { transform: "translate(0, 0) rotate(0deg) scale(1)", opacity: 1 },
          { transform: `translate(${Math.cos(aci) * mesafe}px, ${Math.sin(aci) * mesafe + 20}px) rotate(${Math.random() * 360}deg) scale(.2)`, opacity: 0 },
        ],
        { duration: 600 + Math.random() * 350, easing: "cubic-bezier(.2, .7, .4, 1)" }
      ).onfinish = () => p.remove();
    }
  }

  // birkaç saniye sonra yeniden belirir
  setTimeout(() => {
    el.classList.remove("patladi");
    delete el.dataset.pop;
    if (!hareketAzalt && img.animate) {
      img.animate(
        [
          { transform: `rotate(${rot}deg) scale(0)`, opacity: 0 },
          { transform: `rotate(${rot}deg) scale(1.12)`, opacity: 1, offset: 0.7 },
          { transform: `rotate(${rot}deg) scale(1)`, opacity: 1 },
        ],
        { duration: 550, easing: "ease-out" }
      );
    }
  }, 3500);
}

function yuzenleriKur() {
  const kap = $("#yuzenler");
  if (!kap) return;
  yuzenAyar.forEach((a) => {
    const foto = new Image();
    foto.onload = () => {
      const el = document.createElement("div");
      el.className = "yuzen";
      Object.assign(el.style, a.konum);
      el.style.setProperty("--w", a.w + "px");
      el.style.setProperty("--r", a.r + "deg");
      el.style.setProperty("--s", a.s + "s");
      el.style.setProperty("--d", a.d + "s");
      el.style.setProperty("--b", a.b + "px");
      el.dataset.r = a.r;
      foto.alt = "";
      foto.draggable = false;
      el.appendChild(foto);
      // Fare üzerine gelince veya telefonda dokununca patlar
      el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") patlat(el); });
      el.addEventListener("pointerup", () => patlat(el));
      kap.appendChild(el);
    };
    foto.src = a.foto; // dosya yoksa onload çalışmaz, fotoğraf eklenmez
  });
}

// =====================================================================
//  KAYDIRINCA BELİRME
// =====================================================================
const gozlemci = "IntersectionObserver" in window
  ? new IntersectionObserver((kayitlar) => {
      kayitlar.forEach((k) => {
        if (!k.isIntersecting) return;
        const el = k.target;
        gozlemci.unobserve(el);
        el.classList.add("gorundu");
        // animasyon bitince sınıfları kaldır ki hover efektleri bozulmasın
        setTimeout(() => el.classList.remove("reveal", "gorundu"), 900);
      });
    }, { threshold: 0.12 })
  : null;

function revealGozle() {
  document.querySelectorAll(".reveal:not(.gorundu)").forEach((el) => {
    if (gozlemci) gozlemci.observe(el); else el.classList.remove("reveal");
  });
}

// =====================================================================
//  BAŞLANGIÇ
// =====================================================================
$("#arama").addEventListener("input", urunleriCiz);
$("#siralama").addEventListener("change", urunleriCiz);

bolgeleriKur();
havaleBilgisiniGuncelle();
kategorileriCiz();
urunleriCiz();
sepetiCiz();
yorumlariCiz();
yuzenleriKur();

// Çerez tercihi daha önce verilmediyse bildirimi göster
if (!cerezTercihi()) $("#cerez").hidden = false;
else if (cerezTercihi() === "kabul") analitikYukle();

// Paylaşılan ürün bağlantısı (örn. site.com/#urun-5) ile açılış
const hashEslesme = location.hash.match(/^#urun-(\d+)$/);
if (hashEslesme) detayAc(+hashEslesme[1]);
