// Pixel art em 3D: cada forma é um sprite extrudado em cubos. Ao rolar, os
// mesmos cubos se reorganizam num gráfico de contribuições que escreve OLÁ MUNDO.
import {
  BoxGeometry,
  Color,
  ColorManagement,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  LinearSRGBColorSpace,
  MeshLambertMaterial,
  Object3D,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";

// As cores dos cubos são as mesmas do CSS, sem conversão de espaço de cor.
ColorManagement.enabled = false;

const INK = {
  G: "#2ea043",
  g: "#56d364",
  K: "#0b1a12",
  W: "#aff5b4",
  w: "#aff5b4",
  D: "#0e4429",
  A: "#58a6ff",
  S: "#0e4429",
  Y: "#f2cc60",
  y: "#d29922",
  O: "#f0883e",
  E: "#0d1117",
  b: "#c9d1d9",
  P: "#58a6ff",
  N: "#10233f",
  F: "#ffc2e0",
};
const SPRITES = {
  console: {
    depth: () => 3,
    rows: [
      "..gggg...........gggg..",
      ".GGGGGGGGGGGGGGGGGGGGG.",
      "GGGGGGKKKKKKKKKKKGGGGGG",
      "GGGDGGKKKKKKKKKKKGGGAAG",
      "GGDDDGKKWKKKKKKKKGGGAAG",
      "GGGDGGKKKWKKKKKKKGAAGGG",
      "GGGGGGKKWKKwwwKKKGAAGGG",
      "GGGGGGKKKKKKKKKKKGGGGGG",
      "GGGGGGKKKKKKKKKKKGGGGGG",
      "GGGGGGGGGGGGGGGGGGGGGGG",
      ".GGGGGGGSSGGGSSGGGGGGG.",
      "..GGGGGGGGGGGGGGGGGGG..",
    ],
  },
  pato: {
    depth: (c, r) => (c === "O" ? 3 : r < 6 ? 5 : 7),
    rows: [
      ".......YYYY....",
      "......YYYYYY...",
      "......YYYEYY...",
      "......YYYYYOOO.",
      "......YYYYYOO..",
      "Y......YYYY....",
      "YY...YYYYYYY...",
      "YYYYYYYYYYYYY..",
      "YYYyyyyyYYYYY..",
      "YYYYyyyyYYYYY..",
      ".YYYYYYYYYYY...",
      "..YYYYYYYYY....",
    ],
  },
  celular: {
    depth: () => 2,
    rows: [
      "bbbbbbbbb",
      "bNNNNNNNb",
      "bNWWWWNNb",
      "bNNNNNNNb",
      "bPPPPPPPb",
      "bPPPPPPPb",
      "bPPPPPPPb",
      "bNNNNNNNb",
      "bNNNNNgNb",
      "bNNNgNgNb",
      "bNgNgNgNb",
      "bNgNgNgNb",
      "bNNNNNNNb",
      "bNWWWNNNb",
      "bNNNNNNNb",
      "bbbbNbbbb",
      "bbbbbbbbb",
    ],
  },
  certidao: {
    depth: () => 2,
    rows: [
      "bbbbbbbbb....",
      "bbbbbbbbbb...",
      "bbDDDDDbbbb..",
      "bbbbbbbbbbbb.",
      "bbDDDDDDDbbb.",
      "bbbbbbbbbbbb.",
      "bbDDDDDDDbbb.",
      "bbbbbbbbbbbb.",
      "bbDDDDbbbbbb.",
      "bbbbbbbOOOOO.",
      "bbbbbbOOOOWOO",
      "bbDDbbOOOWOOO",
      "bbbbbbOWWOOOO",
      "bbbbbbOOWOOOO",
      "bbbbbbbOOOOO.",
    ],
  },
  flor: {
    depth: () => 3,
    rows: [
      ".....F...F.....",
      "..F....F....F..",
      ".....F.F.F.....",
      "F..F..FFF..F..F",
      "....FFOOOFF....",
      ".F.FF.OOO.FF.F.",
      "....FFOOOFF....",
      "F..F..FFF..F..F",
      ".....F.F.F.....",
      "..F....Y....F..",
      ".....F.Y.F.....",
      "......YY.......",
      "......Y........",
      ".....YY........",
      "....YY.........",
      "..YYY..........",
      "YYY............",
    ],
  },
  chave: {
    depth: () => 3,
    rows: [
      "..YYYYY............",
      ".YYYYYYY...........",
      "YYYY.YYYY..........",
      "YYY...YYYYYYYYYYYY.",
      "YY.....YYYYYYYYYYYY",
      "YYY...YYYyyyyyyyyy.",
      "YYYY.YYYY..YY.YY...",
      ".YYYYYYY...YY.YY...",
      "..yyyyy.......YY...",
    ],
  },
  capelo: {
    depth: (c, r) => (r < 7 ? 7 : 5),
    rows: [
      "........b........",
      "......bbbbb......",
      "....bbbbbbbbb....",
      "..bbbbbbbbbbbbb..",
      "bbbbbbbbbbbbbbbbb",
      "..bbbbbbbbbbbbbY.",
      "....bbbbbbbbb..Y.",
      "....PPbbbbbPP..Y.",
      "....PPPPPPPPP..Y.",
      "....PPPPPPPPP.YYY",
      ".....PPPPPPP..YYY",
      "..............Y.Y",
    ],
  },
};
// Cor das laterais e do verso.
const BASE = { console: "G", pato: "Y", flor: "F", chave: "y" };
const GLYPHS = {
  O: ["01110", "10001", "10001", "10001", "01110"],
  L: ["10000", "10000", "10000", "10000", "11111"],
  A: ["01110", "10001", "11111", "10001", "10001"],
  M: ["10001", "11011", "10101", "10001", "10001"],
  U: ["10001", "10001", "10001", "10001", "01110"],
  N: ["10001", "11001", "10101", "10011", "10001"],
  D: ["11110", "10001", "10001", "10001", "11110"],
};
const COLS = 53,
  ROWS = 7;

function build(name) {
  const { rows, depth } = SPRITES[name],
    w = rows[0].length,
    h = rows.length;
  const at = (x, y) => (rows[y] && rows[y][x] && rows[y][x] !== "." ? rows[y][x] : null);
  const has = (x, y, z) => {
    const c = at(x, y);
    return !!c && Math.abs(z) <= (depth(c, y) - 1) / 2;
  };
  const list = [];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const c = at(x, y);
      if (!c) continue;
      const half = (depth(c, y) - 1) / 2;
      for (let z = -half; z <= half; z++) {
        const hidden =
          has(x - 1, y, z) &&
          has(x + 1, y, z) &&
          has(x, y - 1, z) &&
          has(x, y + 1, z) &&
          has(x, y, z - 1) &&
          has(x, y, z + 1);
        if (hidden) continue;
        const face = name === "pato" ? Math.abs(z) === half : z === half;
        const base = BASE[name] ?? "b";
        const ink = face || "gGOYb".includes(c) ? c : base;
        list.push({
          x: x - (w - 1) / 2,
          y: (h - 1) / 2 - y,
          z,
          c: INK[ink],
          blink: ink === "w",
        });
      }
    }
  return { list, w, h };
}

function graph() {
  const lit = new Set();
  let cx = 2;
  for (const ch of "OLA MUNDO") {
    if (ch === " ") {
      cx += 3;
      continue;
    }
    GLYPHS[ch].forEach((row, r) =>
      [...row].forEach((b, i) => b === "1" && lit.add(`${cx + i},${r + 2}`)),
    );
    if (ch === "A") {
      lit.add(`${cx + 2},1`);
      lit.add(`${cx + 3},0`);
    }
    cx += 6;
  }
  const cells = [];
  for (let x = 0; x < COLS; x++)
    for (let y = 0; y < ROWS; y++) {
      const on = lit.has(`${x},${y}`),
        n = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      cells.push({
        x: x - (COLS - 1) / 2,
        y: (ROWS - 1) / 2 - y,
        c: on ? (n > 0.5 ? "#56d364" : "#39d353") : n > 0.86 ? "#0e4429" : "#1c232c",
      });
    }
  return cells;
}

export function createVoxels(still) {
  const shapes = Object.fromEntries(Object.keys(SPRITES).map((k) => [k, build(k)]));
  const cells = graph();
  const N = Math.max(cells.length, ...Object.values(shapes).map((s) => s.list.length));
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = LinearSRGBColorSpace;
  const el = renderer.domElement,
    scene = new Scene(),
    cam = new PerspectiveCamera(35, 1, 1, 200);
  cam.position.z = 50;
  scene.add(new HemisphereLight("#ffffff", "#30363d", 0.75 * Math.PI));
  const sun = new DirectionalLight("#ffffff", 0.75 * Math.PI);
  sun.position.set(-12, 18, 26);
  scene.add(sun);
  const mesh = new InstancedMesh(new BoxGeometry(0.9, 0.9, 0.9), new MeshLambertMaterial(), N);
  mesh.frustumCulled = false;
  const group = new Group();
  group.add(mesh);
  scene.add(group);

  const now = Array.from({ length: N }, () => ({
    x: (Math.random() - 0.5) * 70,
    y: (Math.random() - 0.5) * 44,
    z: (Math.random() - 0.5) * 50,
    s: 0,
    c: new Color("#2ea043"),
    r: Math.random(),
    a: Math.random() * 6.28,
  }));
  const goal = Array.from({ length: N }, () => ({
    x: 0,
    y: 0,
    z: 0,
    s: 0,
    c: new Color(),
    blink: false,
  }));
  const wall = Array.from({ length: N }, (_, i) => {
    const c = cells[i % cells.length];
    return { x: c.x, y: c.y, s: i < cells.length ? 1 : 0, c: new Color(c.c) };
  });
  // embaralha para que os cubos não viajem em fileiras
  const order = wall.map((_, i) => i).sort((a, b) => ((a * 7919) % N) - ((b * 7919) % N));

  let shape = "console",
    scroll = 0,
    before = 0,
    vw = 1,
    vh = 1,
    on = false,
    hero = false;
  let ry = -0.45,
    rx = 0.18,
    vy = 0,
    mx = 0,
    my = 0,
    near = 0,
    drag = null;
  const dummy = new Object3D(),
    tint = new Color(),
    ray = new Vector3();

  function set(name) {
    if (!shapes[name]) return;
    shape = name;
    const { list } = shapes[name];
    goal.forEach((g, i) => {
      const v = list[i];
      if (v) {
        g.x = v.x;
        g.y = v.y;
        g.z = v.z;
        g.s = 1;
        g.c.set(v.c);
        g.blink = v.blink;
      } else {
        g.s = 0;
        g.blink = false;
      }
    });
    if (still)
      now.forEach((n, i) => {
        const g = goal[i];
        n.x = g.x;
        n.y = g.y;
        n.z = g.z;
        n.s = g.s;
        n.c.copy(g.c);
      });
  }
  set(shape);

  function size() {
    const box = el.parentElement;
    if (!box || !box.clientWidth) return;
    renderer.setSize(box.clientWidth, box.clientHeight, false);
    cam.aspect = box.clientWidth / box.clientHeight;
    cam.updateProjectionMatrix();
    vh = 2 * 50 * Math.tan((17.5 * Math.PI) / 180);
    vw = vh * cam.aspect;
  }
  const watch = new ResizeObserver(size);
  const seen = new IntersectionObserver((e) => {
    on = e[e.length - 1].isIntersecting;
  });

  function mount(box, name, isHero = false) {
    watch.disconnect();
    seen.disconnect();
    on = false;
    if (!box) {
      el.remove();
      return;
    }
    box.prepend(el);
    hero = isHero;
    scroll = 0;
    set(name);
    size();
    watch.observe(box);
    seen.observe(box);
    on = true;
  }

  function frame(t) {
    if (!on) return;
    const s = shapes[shape],
      wide = !hero && innerWidth > 900;
    const dt = Math.min(0.5, Math.max(0.001, t - before)) * 60;
    before = t;
    const fit = Math.min(
      (vw * (hero ? (cam.aspect > 1.1 ? 0.47 : 0.8) : wide ? 0.34 : 0.72)) / s.w,
      (vh * (hero ? 0.5 : 0.62)) / s.h,
    );
    const fitWall = Math.min((vw * 0.92) / COLS, (vh * 0.5) / ROWS);
    const p = scroll,
      e = p * p * (3 - 2 * p);
    if (!drag) {
      vy *= 0.94;
      ry += vy + (still ? 0 : 0.0035 * dt);
    }
    group.rotation.set((rx + my * 0.22) * (1 - e), (Math.sin(ry) * 0.75 + mx * 0.3) * (1 - e), 0);
    group.scale.setScalar(fit + (fitWall - fit) * e);
    group.position.x = wide ? vw * 0.24 : 0;
    group.position.y = (hero ? vh * 0.07 : 0) + (still ? 0 : Math.sin(t * 1.3) * 0.35 * (1 - e));
    group.updateMatrixWorld();
    ray.set((mx * vw) / 2, (-my * vh) / 2, 0);
    group.worldToLocal(ray);
    for (let i = 0; i < N; i++) {
      const n = now[i],
        g = goal[i],
        w = wall[order[i]],
        k0 = still ? 1 : 1 - Math.pow(0.95 - n.r * 0.07, dt);
      n.x += (g.x - n.x) * k0;
      n.y += (g.y - n.y) * k0;
      n.z += (g.z - n.z) * k0;
      n.s += (g.s - n.s) * k0;
      n.c.lerp(g.c, k0);
      const k = Math.min(1, Math.max(0, p * 1.7 - n.r * 0.7)),
        q = k * k * (3 - 2 * k),
        out = Math.sin(q * Math.PI) * (5 + n.r * 9);
      let x = n.x + (w.x - n.x) * q + Math.cos(n.a) * out,
        y = n.y + (w.y - n.y) * q + Math.sin(n.a) * out * 0.7,
        z = n.z * (1 - q) + out * 0.8;
      if (near) {
        const dx = x - ray.x,
          dy = y - ray.y,
          d = Math.hypot(dx, dy);
        if (d < 3.6) {
          const f = (1 - d / 3.6) * near;
          z += f * 3;
          x += (dx / (d + 0.01)) * f;
          y += (dy / (d + 0.01)) * f;
        }
      }
      const off = g.blink && q < 0.1 && !still && t % 1.1 > 0.55;
      dummy.position.set(x, y, z);
      dummy.rotation.set(out * 0.25, out * 0.3, 0);
      dummy.scale.setScalar(Math.max(0.0001, n.s + (w.s - n.s) * q));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, tint.copy(n.c).lerp(w.c, q));
      if (off) mesh.setColorAt(i, tint.set(INK.K));
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    renderer.render(scene, cam);
  }

  el.addEventListener("pointerdown", (ev) => {
    drag = { x: ev.clientX, y: ev.clientY, moved: 0 };
    el.setPointerCapture(ev.pointerId);
  });
  el.addEventListener("pointermove", (ev) => {
    const b = el.getBoundingClientRect();
    mx = ((ev.clientX - b.left) / b.width) * 2 - 1;
    my = ((ev.clientY - b.top) / b.height) * 2 - 1;
    near = ev.pointerType === "mouse" && !still ? 1 : 0;
    if (drag) {
      vy = (ev.clientX - drag.x) * 0.006;
      ry += vy;
      drag.moved += Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y);
      drag.x = ev.clientX;
      drag.y = ev.clientY;
    }
  });
  el.addEventListener("pointerup", () => {
    if (drag && drag.moved < 7 && scroll < 0.3) next();
    drag = null;
  });
  el.addEventListener("pointercancel", () => {
    drag = null;
  });
  el.addEventListener("pointerleave", () => {
    near = 0;
  });
  function next() {
    const k = Object.keys(shapes);
    set(k[(k.indexOf(shape) + 1) % k.length]);
  }
  return {
    mount,
    frame,
    set,
    scroll: (v) => {
      scroll = v;
    },
  };
}
