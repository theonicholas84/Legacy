// Titik acuan, bukan batas administratif.
const regions = [
  [
    "Toba",
    99.06,
    2.32,
    "Balige · Sisingamangaraja I",
    "Pusat kampanye di selatan Danau Toba.",
  ],
  [
    "Karo",
    98.48,
    3.11,
    "Dewan dataran tinggi",
    "Jalur pedalaman menuju pesisir timur.",
  ],
  [
    "Mandailing",
    99.57,
    0.86,
    "Dewan lembah",
    "Lembah selatan dan jalur ke Minangkabau.",
  ],
  [
    "Aceh",
    95.68,
    5.29,
    "Kesultanan Aceh",
    "Pusat kekuasaan di ujung utara Sumatra.",
  ],
  ["Pasai", 97.17, 5.1, "Lingkup Aceh", "Bandar utara di bawah pengaruh Aceh."],
  ["Aru", 98.84, 3.69, "Pesisir timur", "Kawasan persaingan Aceh dan Johor."],
  ["Barus", 98.4, 2.02, "Bandar Barus", "Pelabuhan perdagangan pantai barat."],
  [
    "Siak",
    102.04,
    0.8,
    "DAS Siak",
    "Wilayah sungai, bukan kesultanan Siak abad ke-18.",
  ],
  ["Kampar", 101.49, 0.22, "DAS Kampar", "Koridor dagang menuju Selat Malaka."],
  [
    "Indragiri",
    102.57,
    -0.43,
    "Kerajaan Indragiri",
    "Jaringan sungai pesisir timur.",
  ],
  [
    "Minangkabau",
    100.61,
    -0.48,
    "Pagaruyung",
    "Nagari pedalaman dengan beragam pusat kuasa.",
  ],
  [
    "Pariaman",
    100.15,
    -0.62,
    "Bandar pesisir",
    "Jalur niaga Tiku dan Pariaman.",
  ],
  [
    "Jambi",
    103.61,
    -1.6,
    "Kerajaan Jambi",
    "Perdagangan sepanjang Batanghari.",
  ],
  [
    "Palembang",
    104.75,
    -2.98,
    "Kerajaan Palembang",
    "Pusat niaga di Sungai Musi.",
  ],
  [
    "Lampung",
    105.13,
    -5.03,
    "Jaringan Banten",
    "Perdagangan lada yang terhubung ke Banten.",
  ],
  [
    "Indrapura",
    101.04,
    -2.04,
    "Bandar Indrapura",
    "Pusat perdagangan di pantai barat.",
  ],
  [
    "Bengkulu",
    102.37,
    -3.77,
    "Pesisir lada",
    "Beberapa komunitas pesisir dan pedalaman.",
  ],
];
const names = regions.map((r) => r[0]),
  chiefs = regions.map((r) => r[3]),
  jobs = ["Petani", "Nelayan", "Perajin", "Pedagang", "Pekerja"],
  sum = (a) => a.reduce((n, v) => n + v, 0),
  avg = (a) => sum(a) / a.length,
  cap = (x, a = 0, b = 100) => Math.max(a, Math.min(x, b)),
  R = Math.round;
const coastal = (i) => [3, 4, 5, 6, 11, 14, 15, 16].includes(i);
function fresh() {
  return {
    day: 0,
    chapter: 0,
    fame: 0,
    log: ["1600 · Musyawarah pertama di Balige"],
    events: [],
    history: [],
    z: names.map((name, i) => {
      let p = 3000 + ((i * 1391) % 4100),
        workers = Math.floor(p * 0.56),
        j = [0.47, 0.09, 0.12, 0.1].map((n) => Math.floor(workers * n));
      j.push(workers - sum(j));
      return {
        name,
        i,
        p,
        g: i ? 85 : 160,
        wood: 28,
        f: 1,
        market: 0,
        clinic: 0,
        food: p * 0.12,
        price: 7,
        l: 65,
        rel: i ? 25 + (i % 5) * 5 : 100,
        joined: !i,
        trade: false,
        auto: false,
        talk: 0,
        wait: 0,
        job: null,
        j,
        w: 65,
        born: 0,
        dead: 0,
        arr: 0,
        outward: 0,
        change: 0,
        bc: 0,
        dc: 0,
        net: 0,
        record: [],
        income: 9,
        cost: 7,
        access: 1,
        need: p * 0.1,
        out: 0,
        prev: p,
        rate: 0,
        mort: 0,
        move: "Belum ada",
        initial: p,
      };
    }),
  };
}
let s = fresh();
const members = () => s.z.filter((x) => x.joined);
function realm() {
  let a = members(),
    total = (k) => sum(a.map((x) => x[k])),
    p = total("p"),
    loyal = avg(a.map((x) => x.l)),
    welfare = sum(a.map((x) => x.w * x.p)) / p,
    leg = cap(22 + welfare * 0.2 + loyal * 0.25 + s.fame + a.length * 2);
  return {
    n: a.length,
    p,
    loyal,
    welfare,
    leg,
    stable: (leg + loyal) / 2,
    g: a[0].g,
    food: a[0].food,
    price: a[0].price,
    born: total("born"),
    dead: total("dead"),
    net: total("net"),
    change: total("change"),
  };
}
function log(t) {
  s.log.unshift(1600 + Math.floor(s.day / 360) + " · " + t);
  s.log.length = Math.min(80, s.log.length);
}
const goals = [
  "Bangun sawah atau pasar di Toba",
  "Raih legitimasi 60",
  "Satukan dua provinsi Batak",
  "Satukan ketiganya dengan legitimasi 65",
  "Dirikan kerajaan · legitimasi 75 dan kesejahteraan 65",
  "Jalin dagang dengan Barus atau Pariaman",
  "Capai stabilitas 80 mulai 1605",
];
function ready(x) {
  return (
    x.i > 0 &&
    x.i < 3 &&
    x.rel >= 70 &&
    x.trade &&
    realm().leg >= 55 &&
    (!(x.i % 2) || x.auto) &&
    x.l >= 50
  );
}
function build(x, key) {
  if (x.job || x.g < 50 || x.wood < 12 || x.p < 600 || x[key] >= 5) return;
  x.g -= 50;
  x.wood -= 12;
  x.job = { key, left: 3 };
}
function month() {
  let m = s.day / 30,
    h = s.z[0],
    before = realm(),
    wet = m % 12 < 6;
  s.history.push(before);
  if (s.history.length > 24) s.history.shift();
  for (let x of s.z) {
    x.prev = x.p;
    x.arr = x.outward = x.net = x.change = 0;
    x.move = "Tidak berubah";
    if (x.wait) x.wait--;
    if (x.job && !--x.job.left) {
      x[x.job.key]++;
      x.job = null;
      log(x.name + " selesai membangun");
    }
    x.wood = cap(x.wood + 3, 0, 120);
    let [far, fish, craft, merch] = x.j;
    x.need = x.p / 10;
    x.open = x.food;
    x.out =
      (far * 0.298 + fish * (coastal(x.i) ? 0.36 : 0.23) + 40 * x.f) *
      (wet ? 1.18 : 0.85) *
      (m % 29 === 0 ? 0.55 : 1);
    x.price = cap((7 * (x.need + 100)) / (x.out + x.open * 0.65), 3, 18);
    x.access = Math.min(1, (x.open + x.out) / x.need);
    x.food = cap(x.open + x.out - x.need, 0, x.p * 0.24);
    x.pay = [
      5 + x.price * 0.49,
      coastal(x.i) ? 10 : 7,
      8 + x.market * 0.65,
      7 + x.market * 0.7 + (x.trade ? 3 : 0),
      6.2,
    ];
    x.income = sum(x.j.map((n, i) => n * x.pay[i])) / sum(x.j);
    x.cost = 4 + x.price * 0.7;
    x.w = cap(
      20 * x.access +
        45 * Math.min(1.25, x.income / x.cost) +
        Math.min(10, x.clinic * 2) +
        Math.min(10, (x.food / x.need) * 5),
    );
    x.l = cap(
      x.l +
        (0.82 * x.w + 17 - x.l) * 0.08 +
        (x.auto ? 0.3 : 0) -
        (x.i && x.joined && !x.auto ? 0.22 : 0),
    );
    x.rate = 26 + x.w * 0.13;
    x.mort = 31 - x.w * 0.11 + 30 * (1 - x.access) - x.clinic * 1.2;
    x.bc += (x.p * x.rate) / 12000;
    x.dc += (x.p * x.mort) / 12000;
    x.born = Math.floor(x.bc);
    x.dead = Math.floor(x.dc);
    x.bc -= x.born;
    x.dc -= x.dead;
    x.p += x.born - x.dead;
    x.g +=
      x.p / 850 +
      craft * 0.002 +
      merch * 0.002 +
      2 * x.market +
      (x.trade ? 2 : 0) -
      x.clinic * 0.45;
    if (!x.i) continue;
    if (x.trade) {
      h.g += wet ? 2 : 3;
      x.rel = cap(x.rel + 0.8);
    }
    if (x.joined) {
      let tax = x.auto ? 1 : 3;
      x.g -= tax;
      h.g += tax;
      if (x.l < 30) {
        x.joined = false;
        x.rel = 30;
        log(x.name + " keluar dari persekutuan");
      }
    }
    if (x.talk && !--x.talk) {
      if (ready(x)) {
        x.joined = true;
        log(x.name + " bergabung");
      } else log(x.name + " menunda kesepakatan");
    }
    if (!x.joined && x.g >= 70 && m % 6 === x.i % 6)
      build(
        x,
        x.food < x.need && x.f < 5
          ? "f"
          : x.market < 4
            ? "market"
            : x.clinic < 2
              ? "clinic"
              : "f",
      );
  }
  // Migrasi internal dua arah, satu tujuan per asal per bulan
  for (let x of s.z) {
    let dest = x,
      best = 0;
    for (let y of s.z) {
      if (y === x) continue;
      let d = Math.hypot(
          regions[x.i][1] - regions[y.i][1],
          regions[x.i][2] - regions[y.i][2],
        ),
        score =
          y.w - x.w + 2 * (y.market - x.market) + (y.trade ? 4 : 0) - 3 * d - 2;
      if (score > best) {
        best = score;
        dest = y;
      }
    }
    x.pull = best;
    x.dest = dest.name;
    if (best > 0) {
      let n = Math.min(
        Math.floor(x.p * 0.002),
        Math.ceil((best * x.p) / 50000),
      );
      x.outward = n;
      dest.arr += n;
    }
  }
  for (let x of s.z) {
    x.net = x.arr - x.outward;
    x.p += x.net;
    let delta = Math.floor(x.p * 0.56) - sum(x.j);
    x.j[4] += delta;
    if (x.j[4] < 0) {
      x.j[0] += x.j[4];
      x.j[4] = 0;
    }
    let target = [
      0.43 + x.f * 0.015 + (x.access < 1 ? 0.06 : 0),
      coastal(x.i) ? 0.15 : 0.07,
      0.105 + x.market * 0.009,
      0.075 + x.market * 0.009 + (x.trade ? 0.05 : 0),
    ];
    target[0] = Math.min(target[0], 0.95 - sum(target.slice(1)));
    target.push(1 - sum(target));
    let gap = target.map((v, i) => v * sum(x.j) - x.j[i]),
      to = gap.indexOf(Math.max(...gap)),
      from = gap.indexOf(Math.min(...gap));
    x.change = Math.max(
      0,
      Math.floor(Math.min(-gap[from], gap[to], x.p * 0.002)),
    );
    x.j[from] -= x.change;
    x.j[to] += x.change;
    if (x.change) x.move = jobs[from] + " → " + jobs[to];
    x.record.push([x.p, x.w, x.born, x.dead, x.net, x.change]);
    if (x.record.length > 24) x.record.shift();
  }
  let a = realm();
  if (
    [
      h.f > 1 || h.market,
      a.leg >= 60,
      a.n >= 2,
      a.n === 3 && a.leg >= 65,
      a.n === 3 && a.leg >= 75 && a.welfare >= 65,
      s.z[6].trade || s.z[11].trade,
      m >= 60 && a.stable >= 80,
    ][s.chapter]
  ) {
    log("Bab selesai · " + goals[s.chapter++]);
    s.fame += 4;
  }
  if (m === 3 || m % 29 === 0 || (m === 12 && s.z.some((x) => x.trade)))
    s.events.push(
      m === 3
        ? "Jamuan tetua"
        : m === 12
          ? "Saudagar pesisir"
          : "Panen menyusut",
    );
}
function tick() {
  if (++s.day % 30 === 0) month();
}
