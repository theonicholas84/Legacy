function main() {
  resetMap();
  speed = 0;
  page = "";
  side.innerHTML = hud.innerHTML = "";
  clearTips();
  menu.innerHTML =
    "<div><small>SUMATRA  /  0.2　✦　1600</small><h1>LEGACY</h1>" +
    B("Kampanye baru", "startScreen()", "gold") +
    (localStorage.legacy2 ? B("Lanjutkan", "loadGame('legacy2')") : "") +
    B("Muat permainan", "files()") +
    B("Atlas dunia", "atlas()") +
    B("Pengaturan", "settings()") +
    B("Ensiklopedia", "guide()") +
    "</div>";
}
const back = () => B("← Kembali", "main()");
function startScreen() {
  menu.innerHTML =
    "<div><small>01 / SEJARAH ALTERNATIF</small><h2>Balige, 1600</h2><p>Sebagai Sisingamangaraja I, satukan Toba, Karo, dan Mandailing melalui perdagangan dan musyawarah. Skenario, tokoh pendukung, batas dan angka adalah rekaan.</p><p>Bangun sawah di Toba, lalu tekan ▶. Pilih huta lain untuk mengirim utusan.</p>" +
    B("Mulai kampanye", "run(fresh())", "gold") +
    back() +
    "</div>";
}
function guide() {
  menu.innerHTML = "<div>" + help() + back() + "</div>";
}
function help() {
  return (
    "<h2>Panduan</h2>Pilih penanda atau cari wilayah di Atlas. Geser dan perbesar peta untuk membaca nama yang berdekatan. Arahkan kursor untuk pratinjau. Ketuk angka ⓘ untuk mengunci penjelasan dan menjeda waktu sampai tooltip ditutup. Buka istilah di dalamnya hingga tiga tingkat. Escape menutup.<hr>Bangun sawah Toba dan jalankan waktu. Kirim utusan ke Karo dan Mandailing. Dagang pada relasi 45, tawarkan otonomi dan capai 70. Pertahankan syarat selama enam bulan. Kawasan lain adalah mitra luar.<hr>Setahun terdiri atas 12 bulan masing-masing 30 hari. Kondisi dihitung per bulan. Bandingkan arus warga dan upah pada tab Masyarakat. Perubahan keanggotaan juga mengubah angka nasional.<hr>" +
    note
  );
}
const note =
  "Sekitar 1600 · garis pantai Natural Earth. Warna menunjukkan zona pengaruh perkiraan, termasuk pusat niaga dan kawasan sungai. Tiga provinsi Batak adalah pembagian skenario. Wilayah luar pulau utama hanya latar. Rujukan sejarah ada di README.";
function atlas() {
  menu.innerHTML =
    "<div><h2>Atlas Sumatra</h2>" +
    note +
    names
      .map((n, i) =>
        B(
          n + " · " + chiefs[i],
          `focusRegion(${i},2);dx+=innerWidth*.15;draw()`,
        ),
      )
      .join("") +
    back() +
    "</div>";
}
function settings() {
  menu.innerHTML =
    "<div><h2>Pengaturan</h2>" +
    B(
      "Simpan otomatis bulanan · " +
        (localStorage.off === "1" ? "mati" : "aktif"),
      "localStorage.off=localStorage.off==='1'?0:1;settings()",
    ) +
    back() +
    "</div>";
}
function files() {
  menu.innerHTML =
    "<div><h2>Muat permainan</h2>" +
    ["legacy2", "slot2"]
      .map((k) =>
        localStorage[k]
          ? B(
              (k === "slot2" ? "Manual" : "Terakhir") +
                " · hari " +
                JSON.parse(localStorage[k]).day,
              `loadGame('${k}')`,
            )
          : "",
      )
      .join("") +
    '<p>Impor JSON</p><input type=file accept=".json" onchange="importGame(this)">' +
    back() +
    "</div>";
}
function loadGame(k) {
  run(JSON.parse(localStorage[k]));
}
async function importGame(el) {
  try {
    let a = JSON.parse(await el.files[0].text());
    for (let x of a.z) {
      for (let k of [
        "wood",
        "wait",
        "talk",
        "f",
        "market",
        "price",
        "rel",
        "g",
        "l",
        "food",
        "p",
      ])
        if (!Number.isFinite(x[k])) throw Error();
      if (
        x.job &&
        (!["f", "market"].includes(x.job.key) || !Number.isInteger(x.job.left))
      )
        throw Error();
    }
    if (!Number.isFinite(a.fame) || !Number.isInteger(a.chapter)) throw Error();
    if (
      a.z.length !== names.length ||
      !a.z.every(
        (x, i) =>
          x.j?.length === 5 &&
          x.j.every(Number.isFinite) &&
          Array.isArray(x.record) &&
          Number.isFinite(x.w) &&
          x.i === i &&
          x.name === names[i] &&
          Number.isFinite(x.p),
      ) ||
      !Number.isInteger(a.day) ||
      !Array.isArray(a.history) ||
      !Array.isArray(a.events) ||
      !Array.isArray(a.log)
    )
      throw Error();
    run(a);
  } catch {
    alert("Berkas tidak sesuai");
  }
}
function save(k = "legacy2") {
  localStorage[k] = JSON.stringify(s);
}
function download() {
  let a = document.createElement("a");
  a.download = "Legacy.json";
  a.href = URL.createObjectURL(new Blob([JSON.stringify(s)]));
  a.click();
}
function run(a) {
  s = a;
  menu.innerHTML = "";
  sel = dx = dy = speed = 0;
  focusRegion(0);
  frame();
  panel(s.events.length ? "event" : "region");
}
const modes = [
  "Politik",
  "Populasi",
  "Ekonomi",
  "Dagang",
  "Medan",
  "Relasi",
  "Kesejahteraan",
];
const menus = [
  ["region", "⌂", "Wilayah"],
  ["people", "♙", "Masyarakat"],
  ["market", "⚖", "Pasar"],
  ["atlas", "◎", "Atlas"],
  ["journal", "✧", "Jurnal"],
  ["event", "✉", "Kabar"],
  ["save", "☰", "Menu"],
];
function frame() {
  let a = realm(),
    h = s.z[0];
  hud.innerHTML =
    "<header>" +
    B("◆<br><small>TOBA</small>", "focusRegion(0);panel('region')", "crest") +
    ["g", "p", "leg", "stable", "welfare"].map((k) => metric(k)).join("") +
    "<div class=clock><div id=date></div>" +
    [0, 1, 2, 3, 5]
      .map((v) =>
        B(
          ["Jeda", "▶", "2×", "3×", "", "5×"][v],
          `speed=${v};frame()`,
          speed === v ? "gold" : "",
        ),
      )
      .join("") +
    "</div></header><nav>" +
    menus
      .map(
        ([k, t, n]) =>
          `<button class="${page === k ? "active" : ""}" title="${n}" onclick="panel('${k}')"><i>${t}</i><span>${n}${k === "event" && s.events.length ? " " + s.events.length : ""}</span></button>`,
      )
      .join("") +
    "</nav><footer>" +
    B("−", "magnify(.8)") +
    '<select onchange="mode=this.selectedIndex;draw()">' +
    modes
      .map(
        (n, i) =>
          "<option " + (mode === i ? "selected" : "") + ">" + n + "</option>",
      )
      .join("") +
    "</select>" +
    B("＋", "magnify(1.25)") +
    B("Sumatra", "resetMap();panel('')") +
    "</footer><div class=out>" +
    B(
      "✧　Bab " +
        Math.min(7, s.chapter + 1) +
        "　·　" +
        a.n +
        " / 3<br>" +
        (goals[s.chapter] || "Kerajaan berdiri"),
      "panel('journal')",
    ) +
    B(
      "♙　Perubahan warga / bln<br> Lahir +" +
        a.born +
        "　 Wafat −" +
        a.dead +
        "　 Arus " +
        signed(a.net),
      "panel('people')",
    ) +
    B("✉　Kabar tertunda　" + s.events.length, "panel('event')") +
    "</div>";
  dateText();
}
function dateText() {
  $("#date").textContent =
    (s.day % 30) +
    1 +
    " " +
    "Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des".split(" ")[
      Math.floor(s.day / 30) % 12
    ] +
    " " +
    (1600 + Math.floor(s.day / 360)) +
    "  ·  " +
    (s.day % 360 < 180 ? "Hujan" : "Kemarau");
}
const safe = (v) => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
function spark(x, k) {
  let arr = x.record.map((r) => r[k]);
  if (arr.length < 2) return "<small>Grafik tersedia setelah 2 bulan</small>";
  let low = Math.min(...arr),
    hi = Math.max(...arr);
  return (
    '<svg viewBox="0 0 300 55"><path stroke="#526257" d="M0 10H300 M0 30H300 M0 50H300"/><polyline stroke="#e0b572" fill="none" stroke-width="2" points="' +
    arr
      .map((v, i) =>
        [
          (i * 300) / (arr.length - 1),
          49 - (43 * (v - low)) / (hi - low || 1),
        ].join(","),
      )
      .join(" ") +
    '"/></svg><small>' +
    fmt(arr[0]) +
    " → " +
    fmt(arr.at(-1)) +
    " · " +
    arr.length +
    " bulan</small>"
  );
}
function panel(k) {
  if (k !== page) clearTips();
  let pos = k === page ? side.scrollTop : 0;
  page = k;
  frame();
  if (!k) {
    side.innerHTML = "";
    return;
  }
  let x = s.z[sel],
    a = realm(),
    h = s.z[0],
    v = "",
    button = (t, n) => B(t, `act(${n})`),
    title = (t) => "<h2>" + t + "</h2>",
    grid = (...keys) =>
      "<div class=grid>" + keys.map((t) => metric(t, sel)).join("") + "</div>";
  if (k === "region" || k === "people") {
    v =
      title(x.name) +
      "<div class=tabs>" +
      B("Wilayah", "panel('region')", k === "region" ? "gold" : "") +
      B("Masyarakat", "panel('people')", k === "people" ? "gold" : "") +
      B("◎", `focusRegion(${sel})`) +
      "</div>";
  }
  if (k === "people") {
    v +=
      grid("p", "w", "born", "dead", "arr", "outward", "net", "change") +
      "<h3>Tren penduduk</h3>" +
      spark(x, 0) +
      "<h3>Angkatan kerja · " +
      fmt(sum(x.j)) +
      "</h3>" +
      jobs
        .map(
          (n, i) =>
            `<div class=job><span>${n}</span><progress value="${x.j[i]}" max="${sum(x.j)}"></progress> ${fmt(x.j[i])} <b>${x.pay ? fmt(x.pay[i]) + " G" : "—"}</b></div>`,
        )
        .join("") +
      "<p>" +
      safe(x.move) +
      " · " +
      x.change +
      " orang</p>" +
      grid("income", "cost", "access", "l") +
      "<h3>Tren kesejahteraan</h3>" +
      spark(x, 1);
  }
  if (k === "region") {
    v +=
      "<h3>" +
      chiefs[sel] +
      "</h3>" +
      regions[sel][4] +
      "<p>" +
      (x.joined
        ? "◆ Anggota"
        : sel > 2
          ? "Mitra luar · perdagangan saja"
          : "Provinsi Batak · otonom") +
      "</p>" +
      grid("p", "w", "g", "wood", "food", "price", "l", "rel");
    if (x.joined) {
      v += "<h3>Pembangunan</h3>";
      if (x.job)
        v +=
          "Selesai dalam " +
          x.job.left +
          " bulan · " +
          { f: "Sawah", market: "Pasar", clinic: "Balai pengobatan" }[
            x.job.key
          ];
      else
        v +=
          "50 G · 12 kayu · 600 warga · 3 bulan" +
          [
            "Sawah · panen +40",
            "Pasar · upah dan dagang",
            "Balai pengobatan · mortalitas turun",
          ]
            .map((n, i) => {
              let lv = x[["f", "market", "clinic"][i]],
                t = n + "　" + lv + "/5";
              return x.g >= 50 && x.wood >= 12 && x.p >= 600 && lv < 5
                ? button(t, [0, 1, 8][i])
                : "<p>" +
                    t +
                    " · " +
                    (lv >= 5 ? "maksimum" : "sumber daya kurang") +
                    "</p>";
            })
            .join("");
    }
    if (sel) {
      v +=
        "<h3>Diplomasi · " +
        (x.trade ? "Mitra dagang" : "Tanpa dagang") +
        "</h3>";
      if (x.rel < 100)
        v += x.wait
          ? "Utusan kembali dalam " + x.wait + " bulan"
          : h.g >= 15
            ? button("Utusan　−15 G · +16 relasi", 2)
            : "Utusan perlu 15 G";
      if (!x.trade)
        v +=
          x.rel >= 45
            ? button("Sepakati perdagangan", 3)
            : " Dagang perlu relasi 45.";
      if (sel < 3) {
        if (!x.auto) v += button("Jamin otonomi　+10 relasi", 4);
        if (!x.joined)
          v += x.talk
            ? "Musyawarah · " + x.talk + " bulan"
            : ready(x)
              ? button("Mulai musyawarah · 6 bulan", 5)
              : "<hr>Dewan menunggu " +
                [
                  x.rel < 70 ? "relasi 70" : "",
                  !x.trade ? "perjanjian dagang" : "",
                  a.leg < 55 ? "legitimasi 55" : "",
                  x.i % 2 && !x.auto ? "otonomi" : "",
                  x.l < 50 ? "kesetiaan 50" : "",
                ]
                  .filter(Boolean)
                  .join(", ");
      }
    }
  }
  if (k === "atlas" || k === "market")
    v =
      title(k === "atlas" ? "Atlas Sumatra" : "Pasar beras") +
      (k === "atlas" ? note : "Wilayah · panen / kebutuhan · harga") +
      s.z
        .map((z) =>
          B(
            z.name +
              "　" +
              (k === "atlas"
                ? chiefs[z.i]
                : fmt(z.out) +
                  " / " +
                  fmt(z.need) +
                  " · " +
                  fmt(z.price) +
                  " G"),
            `focusRegion(${z.i});panel('region')`,
          ),
        )
        .join("");
  if (k === "journal")
    v =
      title(
        s.chapter >= 5
          ? "Kerajaan Batak"
          : s.chapter >= 4
            ? "Konfederasi Klan"
            : a.n >= 2
              ? "Persekutuan Huta"
              : "Huta Balige",
      ) +
      a.n +
      " / 3 provinsi " +
      metric("loyal") +
      "<hr>" +
      goals
        .map(
          (t, i) => (i < s.chapter ? "✓ " : i === s.chapter ? "➤ " : "○ ") + t,
        )
        .join("<br>") +
      "<hr>" +
      s.log.map(safe).join("<br>");
  if (k === "event")
    v =
      title("Kabar huta") +
      (s.events.length
        ? "<h3>" +
          safe(s.events[0]) +
          "</h3>Bagikan cadangan atau pungut iuran untuk kas bersama." +
          (h.food >= 30
            ? button("Berbagi · −30 beras, +2 reputasi", 6)
            : "<p>Perlu 30 beras</p>") +
          button("Iuran · +25 G, −6 kesetiaan Toba", 7)
        : "Belum ada keputusan tertunda.");
  if (k === "help") v = help();
  if (k === "save") {
    speed = 0;
    frame();
    v =
      title("Legacy · 0.2") +
      B("Simpan manual", "save('slot2');this.textContent='Tersimpan'") +
      B("Ekspor JSON", "download()") +
      B("Ensiklopedia", "panel('help')") +
      B("Simpan & kembali ke awal", "save();main()");
  }
  side.innerHTML = B("×", "panel('')", "close") + v;
  side.scrollTop = pos;
}
function act(n) {
  let x = s.z[sel],
    h = s.z[0];
  if (n < 2) build(x, n ? "market" : "f");
  if (n === 2) {
    h.g -= 15;
    x.rel = cap(x.rel + 16);
    x.wait = 2;
  }
  if (n === 3) x.trade = true;
  if (n === 4) {
    x.auto = true;
    x.rel = cap(x.rel + 10);
  }
  if (n === 5) x.talk = 6;
  if (n === 8) build(x, "clinic");
  if (n === 6 || n === 7) {
    log(s.events.shift() + (n === 6 ? " · berbagi" : " · iuran"));
    if (n === 6) {
      h.food -= 30;
      s.fame += 2;
    } else {
      h.g += 25;
      h.l = cap(h.l - 6);
    }
  }
  panel(page);
}
setInterval(() => {
  if (!speed || locked) return;
  for (let i = 0; i < speed; i++) {
    tick();
    if (s.day % 30 === 0) {
      if (localStorage.off !== "1") save();
      panel(page);
    }
  }
  dateText();
}, 100);
main();
if ("serviceWorker" in navigator && location.protocol !== "file:")
  navigator.serviceWorker.register("./sw.js");
