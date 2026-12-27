const canvas = document.querySelector("canvas"),
  c = canvas.getContext("2d"),
  land = document.createElement("canvas"),
  p = land.getContext("2d", { willReadFrequently: true });
const W = (land.width = 1680),
  H = (land.height = 1560),
  proj = ([x, y]) => [(x - 93.5) * 120, (6.5 - y) * 120],
  points = regions.map((r) => proj(r.slice(1))),
  area = new Int8Array(W * H).fill(-1);
const colors = [
  "#b45540",
  "#ba9146",
  "#719652",
  "#447e69",
  "#488370",
  "#81749b",
  "#437b87",
  "#b87e55",
  "#99875a",
  "#638d84",
  "#9a5355",
  "#b88959",
  "#667fa1",
  "#aa8550",
  "#588673",
  "#69884a",
  "#9d6b82",
];
let sel = 0,
  zoom = 1,
  dx = 0,
  dy = 0,
  mode = 0,
  cache = "",
  X,
  Y,
  scale;
function path(a) {
  p.beginPath();
  for (let ring of a) {
    ring.forEach((pt, i) => p[i ? "lineTo" : "moveTo"](...proj(pt)));
    p.closePath();
  }
}
const island = shores.find((a) => a[0].length === 1440);
path(island);
p.fillStyle = "#fff";
p.fill("evenodd");
let mask = p.getImageData(0, 0, W, H).data;
let seed = 30,
  rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
  noise = Float32Array.from({ length: 65536 }, rng);
function n(x, y) {
  let a = x | 0,
    b = y | 0,
    f = x - a,
    g = y - b,
    i = (a + b * 257) & 65535;
  return (
    (noise[i] * (1 - f) + noise[(i + 1) & 65535] * f) * (1 - g) +
    (noise[(i + 257) & 65535] * (1 - f) + noise[(i + 258) & 65535] * f) * g
  );
}
const light = new Float32Array(W * H);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    let i = y * W + x;
    if (!mask[i * 4 + 3]) continue;
    let u = x + 35 * n(x / 40, y / 40) + 9 * n(x / 7, y / 7) - 22,
      v = y + 28 * n(y / 27, x / 27) + 8 * n(y / 6, x / 6) - 18;
    let best = Infinity;
    for (let k = 0; k < points.length; k++) {
      let [a, b] = points[k],
        dist = (u - a) ** 2 + (v - b) ** 2;
      if (dist < best) {
        best = dist;
        area[i] = k;
      }
    }
    light[i] =
      0.72 +
      0.27 * n(x / 50, y / 50) +
      0.19 * n(x / 10, y / 10) +
      0.17 * rng() +
      0.38 * (n(x / 7, y / 7) - n((x + 2) / 7, (y + 2) / 7));
  }
function paint() {
  p.fillStyle = "#103349";
  p.fillRect(0, 0, W, H);
  for (let r of shores) {
    path(r);
    p.strokeStyle = "#528795";
    p.lineWidth = 2;
    p.stroke();
    p.fillStyle = "#3f5756";
    p.fill("evenodd");
  }
  let im = p.getImageData(0, 0, W, H),
    d = im.data;
  let palette = s.z.map((z) => {
    let rgb = (
      mode === 0
        ? z.joined
          ? colors[0]
          : colors[z.i]
        : [
            "",
            "#79a668",
            "#dfac58",
            "#4abaaf",
            "#789663",
            "#a991cb",
            "#63cda3",
          ][mode]
    )
      .slice(1)
      .match(/../g)
      .map((h) => parseInt(h, 16));
    let a = [
      1,
      0.5 + z.p / 11000,
      0.48 + Math.min(0.8, z.g / 800),
      z.trade ? 1.25 : 0.52,
      0.94,
      0.45 + z.rel / 130,
      0.38 + z.w / 105,
    ][mode];
    return rgb.map((v) => v * a);
  });
  for (let i = 0; i < area.length; i++) {
    let k = area[i],
      j = i * 4;
    if (k < 0) {
      let a =
        noise[i & 65535] * 5 +
        4 * Math.sin((i % W) * 0.017 + Math.floor(i / W) * 0.032);
      d[j] += a;
      d[j + 1] += a;
      d[j + 2] += a;
      continue;
    }
    let edge = area[i + 1] !== k || area[i + W] !== k,
      outline = area[i - 1] !== k || area[i - W] !== k;
    for (let t = 0; t < 3; t++)
      d[j + t] = edge
        ? [250, 217, 149][t]
        : outline
          ? [51, 43, 35][t]
          : palette[k][t] * light[i] * (sel === k ? 1.23 : 1);
  }
  p.putImageData(im, 0, 0);
  for (let [x1, y1, x2, y2] of [
    [0, 0, 90, 0],
    [W, 0, W - 90, 0],
    [0, 0, 0, 90],
    [0, H, 0, H - 90],
  ]) {
    let g = p.createLinearGradient(x1, y1, x2, y2);
    g.addColorStop(0, "#103349");
    g.addColorStop(1, "#10334900");
    p.fillStyle = g;
    p.fillRect(0, 0, W, H);
  }
  path([
    [
      [98.52, 2.87],
      [98.9, 2.65],
      [99.16, 2.44],
      [99.02, 2.36],
      [98.8, 2.4],
      [98.58, 2.59],
      [98.52, 2.87],
    ],
    [
      [98.65, 2.77],
      [98.89, 2.56],
      [98.8, 2.52],
      [98.68, 2.6],
    ],
  ]);
  p.fillStyle = "#215879";
  p.fill("evenodd");
}
function key() {
  return [
    mode,
    sel,
    mode ? Math.floor(s.day / 30) : realm().n,
    s.z.map((x) => +x.trade).join(""),
  ].join("/");
}
function draw() {
  if (cache !== key()) {
    paint();
    cache = key();
  }
  let w = innerWidth,
    h = innerHeight;
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  scale = Math.min(w / 1420, (h - 125) / 1450) * zoom;
  X = w * 0.5 + dx - 805 * scale;
  Y = h * 0.5 + dy + 10 - 790 * scale;
  c.fillStyle = "#103349";
  c.fillRect(0, 0, w, h);
  c.drawImage(land, X, Y, W * scale, H * scale);
  function label(t, x, y, f, col) {
    c.fillStyle = col;
    c.font = f + "px Georgia";
    c.textAlign = "center";
    c.fillText(t, x, y);
  }
  for (let [t, x, y] of [
    ["S A M U D R A   H I N D I A", 365, 1230],
    ["SELAT MALAKA", 930, 338],
    ["SEMENANJUNG MELAYU", 1190, 498],
    ["NIAS", 480, 650],
  ])
    label(
      t,
      X + x * scale,
      Y + y * scale,
      cap(scale * 17, 10, 21),
      "#c7d3c480",
    );
  let coords = points.map(([x, y]) => [X + x * scale, Y + y * scale]);
  s.z.forEach((z, i) => {
    if (i && (z.trade || z.joined)) {
      c.beginPath();
      c.moveTo(...coords[0]);
      c.lineTo(...coords[i]);
      c.setLineDash([4, 5]);
      c.lineDashOffset = -Date.now() / 140;
      c.lineWidth = 1.6;
      c.strokeStyle = "#ffdb83";
      c.stroke();
      c.setLineDash([]);
    }
  });
  let taken = [];
  for (let i of [sel, ...names.map((_, i) => i).filter((i) => i !== sel)]) {
    let [a, b] = coords[i],
      z = s.z[i];
    if (scale > 1.25) {
      let u = cap(scale * 0.7, 1, 2.3);
      c.save();
      c.translate(a, b);
      c.scale(u, u);
      for (let j = 0; j < z.f; j++) {
        c.fillStyle = "#58492c";
        c.fillRect(-25, -j * 4 - 5, 14, 4);
        c.fillStyle = "#d1b459";
        c.fillRect(-24, -j * 4 - 5, 12, 2);
      }
      for (let j = 0; j <= z.market; j++) {
        let x = (j % 3) * 10 - 4,
          y = -10 - Math.floor(j / 3) * 12;
        c.fillStyle = "#402421";
        c.fillRect(x - 4, y, 9, 6);
        c.fillStyle = "#f2c589";
        c.fillRect(x - 3, y, 7, 4);
        c.fillStyle = "#4c281e";
        c.fillRect(x, y, 2, 5);
        for (let k = -5; k <= 5; k++) {
          c.fillStyle = "#40201e";
          c.fillRect(x + k, y - 5 - Math.floor(k * k * 0.17), 1, 6);
          c.fillStyle = "#ac4a31";
          c.fillRect(x + k, y - 4 - Math.floor(k * k * 0.17), 1, 3);
        }
        c.fillStyle = "#eee3c59a";
        c.fillRect(
          x + Math.sin(Date.now() / 660),
          y - 7 - ((Date.now() / 360) % 6),
          2,
          2,
        );
      }
      c.restore();
    }
    c.beginPath();
    c.arc(a, b, sel === i ? 6 : 4, 0, Math.PI * 2);
    c.fillStyle = z.joined ? "#ffd16e" : "#f6e6c0";
    c.fill();
    c.strokeStyle = "#442923";
    c.lineWidth = 2;
    c.stroke();
    let str =
        z.name +
        [
          "",
          " " + z.p,
          " " + R(z.g) + " G",
          z.trade ? " ↔" : "",
          "",
          " " + R(z.rel),
          " " + R(z.w),
        ][mode],
      f = cap(scale * 15, 12, 19);
    c.font = "bold " + f + "px Georgia";
    let width = c.measureText(str).width + 12;
    if (
      taken.some(
        ([x, y, l]) =>
          Math.abs(a - x) < (width + l) / 2 && Math.abs(b - y) < f + 8,
      )
    )
      continue;
    taken.push([a, b, width]);
    c.fillStyle = sel === i ? "#6c2627f5" : "#122328d9";
    c.fillRect(a - width / 2, b + 7, width, f + 6);
    c.lineWidth = 1;
    c.strokeStyle = z.joined || i === sel ? "#ecbd70" : "#ad9477";
    c.strokeRect(a - width / 2, b + 7, width, f + 6);
    c.textAlign = "center";
    c.fillStyle = "#ffe9bd";
    c.fillText(str, a, b + f + 6);
  }
}
function resetMap() {
  zoom = 1;
  dx = dy = 0;
  draw();
}
function focusRegion(i, z = 3.1) {
  sel = i;
  zoom = z;
  let q = Math.min(innerWidth / 1420, (innerHeight - 125) / 1450) * zoom;
  dx = (805 - points[i][0]) * q + (innerWidth > 850 ? 105 : 0);
  dy = (790 - points[i][1]) * q - (innerWidth < 701 ? innerHeight * 0.2 : 0);
  draw();
}
function magnify(f, x = innerWidth / 2, y = innerHeight / 2 + 10) {
  let a = cap(zoom * f, 0.85, 9) / zoom;
  dx = dx * a + (x - innerWidth / 2) * (1 - a);
  dy = dy * a + (y - innerHeight / 2 - 10) * (1 - a);
  zoom *= a;
  draw();
}
let fingers = new Map(),
  moved = false,
  dist = () =>
    Math.hypot(
      ...["clientX", "clientY"].map(
        (k) => [...fingers.values()][0][k] - [...fingers.values()][1][k],
      ),
    );
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, e);
  moved = fingers.size > 1;
};
canvas.onpointermove = (e) => {
  let a = fingers.get(e.pointerId);
  if (!a) return;
  let d = fingers.size === 2 ? dist() : 0;
  if (
    !moved &&
    Math.abs(e.clientX - a.clientX) + Math.abs(e.clientY - a.clientY) < 3
  )
    return;
  moved = true;
  fingers.set(e.pointerId, e);
  if (d) magnify(dist() / d);
  else {
    dx += e.clientX - a.clientX;
    dy += e.clientY - a.clientY;
    draw();
  }
};
canvas.onpointerup = (e) => {
  fingers.delete(e.pointerId);
  if (!moved) {
    let x = (e.clientX - X) / scale,
      y = (e.clientY - Y) / scale,
      k = x >= 0 && x < W ? area[Math.floor(y) * W + Math.floor(x)] : -1;
    let i = points.findIndex(
      ([u, v]) =>
        Math.abs((x - u) * scale) < 28 &&
        (y - v) * scale > -6 &&
        (y - v) * scale < 28,
    );
    if (i >= 0) k = i;
    if (k >= 0) {
      sel = k;
      panel("region");
    } else panel("");
  }
};
canvas.onpointercancel = () => fingers.clear();
canvas.onwheel = (e) =>
  magnify(Math.exp(-e.deltaY * 0.001), e.clientX, e.clientY);
setInterval(draw, 150);
