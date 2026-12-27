const $ = (q) => document.querySelector(q),
  side = $("aside"),
  menu = $("section"),
  hud = $("#hud"),
  B = (t, f, g = "") => `<button class="${g}" onclick="${f}">${t}</button>`,
  fmt = (n) => n.toLocaleString("id-ID", { maximumFractionDigits: 1 }),
  signed = (n) => (n > 0 ? "+" : "") + fmt(n);
let speed = 0,
  page = "",
  locked = false,
  timer;
const labels = {
  g: "Kas",
  p: "Penduduk",
  leg: "Legitimasi",
  stable: "Stabilitas",
  loyal: "Kesetiaan",
  welfare: "Kesejahteraan",
  food: "Beras",
  price: "Harga beras",
  born: "Kelahiran",
  dead: "Kematian",
  net: "Migrasi neto",
  change: "Alih profesi",
  w: "Kesejahteraan",
  income: "Upah rata-rata",
  cost: "Biaya hidup",
  access: "Akses pangan",
  l: "Kesetiaan",
  rel: "Hubungan",
  arr: "Masuk",
  outward: "Keluar",
  out: "Panen",
  need: "Kebutuhan",
  wood: "Kayu",
};
function metric(k, i = -1, d = 0) {
  let a = i < 0 ? realm() : s.z[i],
    v = k === "access" ? fmt(a[k] * 100) + "%" : fmt(a[k]);
  return `<button class="metric" onmouseenter="hoverTip('${k}',${i},${d},this)" onmouseleave="delayClose()" onclick="tip('${k}',${i},${d},this,true)"><span>${labels[k]}</span> <strong>${v}${["price", "g", "cost", "income"].includes(k) ? " G" : ""}</strong> <em>ⓘ</em></button>`;
}
function delayClose() {
  clearTimeout(timer);
  if (!locked) timer = setTimeout(() => clearTips(), 480);
}
function hoverTip(k, i, d, el) {
  clearTimeout(timer);
  if (!locked) timer = setTimeout(() => tip(k, i, d, el), 180);
}
function clearTips(d = 0) {
  clearTimeout(timer);
  document.querySelectorAll("article").forEach((v, i) => {
    if (i >= d) v.remove();
  });
  if (!d) locked = false;
}
function tip(k, i, d, el, pin = false) {
  clearTips(d);
  locked = pin;
  let a = realm(),
    x = s.z[Math.max(i, 0)],
    val = (i < 0 ? a : x)[k],
    idx = ["p", "w", "born", "dead", "net", "change"].indexOf(k),
    old = i < 0 ? s.history.at(-1)?.[k] : x.record.at(-2)?.[idx],
    local = i >= 0;
  let [desc, next, advice] = {
    g: [
      "Kas wilayah. Per bulan warga ÷ 850 + 0,002 per perajin dan pedagang + 2 per pasar − 0,45 per balai pengobatan. Toba juga menerima upeti dan hasil dagang.",
      "p",
      "Pasar membiayai konstruksi dan utusan.",
    ],
    p: [
      local
        ? `Awal ${x.prev} + ${x.born} lahir − ${x.dead} wafat + (${x.net}) migrasi. Angkatan kerja 56%.`
        : `${a.n} anggota. Bulan ini +${a.born} lahir − ${a.dead} wafat, migrasi ${signed(a.net)}. Integrasi juga mengubah total.`,
      "net",
      "Perbaiki layanan dan buka pasar untuk menarik penduduk.",
    ],
    leg: [
      `Mandat = 22 dasar + ${fmt(a.welfare * 0.2)} kesejahteraan + ${fmt(a.loyal * 0.25)} kesetiaan + ${s.fame} reputasi + ${a.n * 2} wilayah. Maksimum 100.`,
      "loyal",
      "Butuh 55 untuk musyawarah. Setiap bab memberi 4 reputasi.",
    ],
    stable: [
      "Rata-rata legitimasi dan kesetiaan anggota.",
      "leg",
      "Raih 80 mulai 1605 untuk bab terakhir.",
    ],
    loyal: [
      "Rata-rata kesetiaan provinsi anggota, tanpa pembobotan populasi.",
      "welfare",
      "Otonomi dan tingkat hidup menjaga persatuan.",
    ],
    welfare: [
      "Rata-rata kesejahteraan anggota tertimbang jumlah warga. Setiap 5 poin menyumbang 1 legitimasi.",
      "p",
      "Perbaiki pasokan beras dan pendapatan.",
    ],
    w: [
      `Akses pangan ${fmt(20 * x.access)} + daya beli ${fmt(45 * Math.min(1.25, x.income / x.cost))} + layanan ${2 * x.clinic} + cadangan ${fmt(Math.min(10, (x.food / x.need) * 5))}. Daya beli = upah ÷ biaya, batas 1,25.`,
      "cost",
      "Menaikkan kelahiran, menekan kematian dan menarik migran. Bangun sawah atau pasar.",
    ],
    born: [
      local
        ? `Per 1.000 warga per tahun = 26 + 0,13 × kesejahteraan. Laju ${fmt(x.rate)}. Pecahan dibawa ke bulan berikutnya.`
        : "Total kelahiran anggota bulan ini.",
      "w",
      "Tingkatkan daya beli untuk mendukung pertumbuhan alami.",
    ],
    dead: [
      local
        ? `Per 1.000 per tahun = 31 − 0,11 × kesejahteraan + 30 × kekurangan pangan − 1,2 per balai. Laju ${fmt(x.mort)}.`
        : "Jumlah kematian bulan ini.",
      "access",
      "Jaga stok saat kemarau dan bangun balai pengobatan.",
    ],
    net: [
      local
        ? `${x.arr} masuk − ${x.outward} keluar. Tujuan arus keluar · ${x.outward ? x.dest : "tidak ada"}.`
        : "Selisih migrasi seluruh anggota. Perpindahan internal saling meniadakan.",
      local ? "outward" : "welfare",
      "Tambah pasar dan jalin dagang agar warga bertahan.",
    ],
    arr: [
      "Warga yang memilih wilayah ini dari 16 zona lain.",
      "outward",
      "Jaga tingkat hidup lebih tinggi dari tetangga.",
    ],
    outward: [
      `Daya tarik terbaik ${fmt(x.pull || 0)}. Selisih kesejahteraan + 2 × selisih pasar + 4 jika tujuan berdagang − 3 × jarak derajat − 2. Arus maksimal 0,2% per bulan.`,
      "w",
      "Pasar menahan arus keluar.",
    ],
    change: [
      local
        ? x.move +
          ". Peralihan dari pekerjaan paling berlebih ke kekurangan terbesar. Maksimum 0,2% penduduk per bulan."
        : "Jumlah warga anggota yang berpindah profesi bulan ini.",
      "income",
      "Sawah menambah kebutuhan petani. Pasar membuka kerja untuk perajin dan pedagang.",
    ],
    income: [
      "Rata-rata upah tertimbang tenaga kerja sebelum alih profesi. Harga beras memengaruhi upah tani.",
      "price",
      "Pasar dan perjanjian dagang menaikkan upah.",
    ],
    cost: [
      "Keranjang kebutuhan = 4 G + 70% harga beras.",
      "price",
      "Harga tinggi mengurangi daya beli. Tambah produksi lokal.",
    ],
    access: [
      `Stok awal ${fmt(x.open || 0)} + panen ${fmt(x.out)} dibagi kebutuhan ${fmt(x.need)}, maksimum 100%.`,
      "food",
      "Kekurangan pangan menaikkan angka kematian.",
    ],
    food: [
      "Cadangan setelah konsumsi. Kapasitas 0,24 unit per warga awal bulan.",
      "out",
      "Tambah sawah sebelum kemarau.",
    ],
    out: [
      "(0,298 per petani + 0,36 per nelayan pesisir atau 0,23 di pedalaman + 40 per sawah) × musim.",
      "need",
      "Hujan ×1,18. Kemarau ×0,85. Panen buruk tiap 29 bulan ×0,55.",
    ],
    need: [
      "Konsumsi per bulan = 0,1 × penduduk awal.",
      "p",
      "Produksi rendah menguras cadangan.",
    ],
    price: [
      `7 × (${fmt(x.need)} kebutuhan + 100) ÷ (${fmt(x.out)} panen + 65% × ${fmt(x.open || 0)} stok awal). Batas 3–18 G.`,
      "out",
      "Bangun sawah untuk menekan biaya hidup.",
    ],
    wood: [
      "Bahan bangunan bertambah 3 tiap bulan sampai 120.",
      "g",
      "Sediakan 12 kayu dan 50 G untuk proyek.",
    ],
    l: [
      "Bergerak 8% menuju 17 + 82% kesejahteraan. Otonomi +0,3, anggota nonibu kota tanpa otonomi −0,22.",
      "w",
      "Di bawah 30 provinsi dapat keluar.",
    ],
    rel: [
      "Utusan +16, otonomi +10, perdagangan +0,8 per bulan.",
      "l",
      "Perdagangan perlu 45. Musyawarah perlu 70.",
    ],
  }[k];
  let v = document.createElement("article");
  v.onmouseenter = () => clearTimeout(timer);
  v.onmouseleave = delayClose;
  v.innerHTML =
    B("×", "clearTips()", "close") +
    "<small>" +
    (local ? x.name : "Pemerintahan") +
    (pin ? " · Jeda" : "") +
    " · " +
    (d + 1) +
    "/3</small><h3>" +
    labels[k] +
    "　" +
    (k === "access" ? fmt(val * 100) + "%" : fmt(val)) +
    "</h3>" +
    (old != null ? "Δ bulan lalu " + signed(val - old) : "") +
    "<p>" +
    (!s.day || s.day < 30
      ? "Nilai awal. Berlaku setelah bulan pertama. "
      : "") +
    desc +
    "</p><b>" +
    advice +
    "</b><hr>" +
    (d < 2
      ? metric(
          next,
          local ? i : ["w", "access", "income"].includes(next) ? 0 : -1,
          d + 1,
        )
      : "") +
    B(
      pin ? "Lanjutkan" : "Kunci",
      pin ? "clearTips()" : "locked=true;this.textContent='Waktu dijeda'",
    ) +
    B("Panduan", "clearTips();panel('help')");
  document.body.append(v);
  let r = el.getBoundingClientRect(),
    left =
      r.right + 5 + v.offsetWidth < innerWidth
        ? r.right + 5
        : r.left - v.offsetWidth - 5;
  v.style.left = cap(left, 4, innerWidth - v.offsetWidth - 4) + "px";
  v.style.top =
    cap(
      innerWidth < 660
        ? r.top > innerHeight / 2
          ? 4
          : innerHeight - v.offsetHeight - 4
        : r.top,
      4,
      innerHeight - v.offsetHeight - 4,
    ) + "px";
}
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("article,.metric")) clearTips();
});
onkeydown = (e) => {
  if (e.key === "Escape") {
    if ($("article")) clearTips();
    else panel("");
  }
  if (e.code === "Space" && !menu.innerHTML && e.target === document.body) {
    speed = speed ? 0 : 1;
    frame();
  }
};
