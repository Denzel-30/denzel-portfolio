/* The 3D stage: a titanium phone, cards that lift out of its screen, and haze.
   Bundled with three.js into assets/stage.js by prepare.sh. 1 unit = 1 px at z 0. */
import * as THREE from "three";

const W = 1600, H = 1000, PHONE = { w: 470, h: 1000, d: 46, r: 74 }, BEZEL = 13;
const GLASS = { w: PHONE.w - BEZEL * 2, h: PHONE.h - BEZEL * 2, r: 62 };
const S = GLASS.w / 780; // glass px per screenshot px

function roundRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y).lineTo(x + w - r, y).absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r).absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h).absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r).absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
/** Maps a flat shape's UVs onto a pixel rectangle of a 780-wide screenshot. */
function crop(geo, w, h, x, y, cw, ch, imgH) {
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    uv.setXY(i, (x + (p.getX(i) / w + 0.5) * cw) / 780, 1 - (y + (0.5 - p.getY(i) / h) * ch) / imgH);
  }
  return geo;
}

window.buildStage = function buildStage(canvas, images, { daylight = false } = {}) {
  const gl = document.createElement("canvas");
  const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(25, W / H, 100, 9000);
  camera.position.z = H / 2 / Math.tan((12.5 * Math.PI) / 180);

  // Studio: black room, long softboxes. Turning it sweeps the highlights.
  const room = new THREE.Scene();
  const box = (x, y, z, w, h, c, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  };
  box(-10, 2, -3, 2.2, 16, "#dff6ff", 30);
  box(10, 1, -4, 1.4, 16, "#7fe9e6", 30);
  box(0, 11, 1, 14, 2.4, "#ffffff", 9);
  box(-6, 1, 10, 0.7, 14, "#ffffff", 5);
  box(7, -3, 9, 3, 7, "#0e5c66", 2.2);
  // Dim wrap, so metal never falls to pure black.
  box(-9, 0, 5, 9, 14, "#2c4a52", 1.5);
  box(9, 0, 4, 9, 14, "#1d4650", 1.5);
  if (daylight) { // White room; the black softbox backs give the metal its edges.
    room.clear(); room.background = new THREE.Color("#ffffff").multiplyScalar(1.15);
    box(-9, 1, 1, 3, 16, "#000000", 0); box(9, 1, 0, 2.4, 16, "#000000", 0);
    box(0, -9, 2, 14, 6, "#20292b", 1); box(-6, 3, 8, 1.6, 14, "#ffffff", 4);
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(room, 0.012).texture;

  const tex = (src) => {
    const t = new THREE.Texture(src);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
    return t;
  };
  const flat = (map, o = {}) => new THREE.MeshBasicMaterial({ map, toneMapped: false, ...o });
  // Only the reflections: black diffuse, added over what is beneath.
  // `cap` is the most it can add, so a softbox square on the glass veils the screen instead of whiting it out.
  const sheen = (k, cap) => new THREE.MeshStandardMaterial({ opacity: cap, color: 0x000000, metalness: 0, roughness: 0.09, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: k });

  const phone = new THREE.Group(); scene.add(phone);
  const titanium = new THREE.MeshStandardMaterial({ color: "#c9d0d1", metalness: 1, roughness: 0.3 });
  const extrude = (w, h, r, depth, bevel) => {
    const g = new THREE.ExtrudeGeometry(roundRect(w - bevel * 2, h - bevel * 2, r - bevel), { depth: depth - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 28 });
    g.translate(0, 0, -depth / 2 + bevel);
    return g;
  };
  phone.add(new THREE.Mesh(extrude(PHONE.w, PHONE.h, PHONE.r, PHONE.d, 7), titanium));
  for (const [x, y, h] of [[-1, 262, 34], [-1, 176, 66], [-1, 92, 66], [1, 160, 104]]) {
    const b = new THREE.Mesh(extrude(8, h, 4, 13, 1.5), titanium);
    b.position.set((x * PHONE.w) / 2 + x * 1.5, y, 0); phone.add(b);
  }
  const plate = (w, h, r, z, mat) => { const m = new THREE.Mesh(new THREE.ShapeGeometry(roundRect(w, h, r), 28), mat); m.position.z = z; phone.add(m); return m; };
  const front = PHONE.d / 2;
  plate(PHONE.w - 9, PHONE.h - 9, PHONE.r - 4, front + 0.4, new THREE.MeshBasicMaterial({ color: 0x020303 }));

  /** One screenshot on the glass, plus its blurred twin for when cards leave it. */
  const screens = images.map((im) => {
    const c = document.createElement("canvas"); c.width = 390; c.height = 844;
    const x = c.getContext("2d"); x.filter = "blur(7px)"; x.drawImage(im, -8, -8, 406, 860);
    const geo = () => new THREE.ShapeGeometry(roundRect(GLASS.w, GLASS.h, GLASS.r), 28);
    const sharp = flat(tex(im), { transparent: true }), soft = flat(tex(c), { transparent: true });
    const s = { im, state: { alpha: 0, on: 1, soft: 0, scroll: 0 }, geos: [geo(), geo()], sharp, soft };
    for (const [i, m] of [sharp, soft].entries()) {
      const mesh = new THREE.Mesh(s.geos[i], m);
      mesh.position.z = front + 0.8 + i * 0.3; mesh.renderOrder = 1 + i; phone.add(mesh);
    }
    return s;
  });
  const island = new THREE.Mesh(new THREE.ShapeGeometry(roundRect(124, 35, 17.5), 20), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  island.position.set(0, GLASS.h / 2 - 32, front + 1.6); island.renderOrder = 4; phone.add(island);
  const glare = plate(GLASS.w + 12, GLASS.h + 12, GLASS.r + 6, front + 2, sheen(0.2, 0.2)); glare.renderOrder = 5;

  // Soft contact shadow under every lifted card.
  const sc = document.createElement("canvas"); sc.width = 256; sc.height = 128;
  const sx = sc.getContext("2d"); sx.filter = "blur(14px)"; sx.fillStyle = "#000"; sx.fillRect(34, 34, 188, 60);
  const shadowTex = tex(sc);

  function card(index, x, y, w, h, grow, scroll) {
    const s = screens[index], k = S * grow, g = new THREE.Group(), cw = w * k, ch = h * k, r = 22;
    const edge = new THREE.Mesh(extrude(cw + 3, ch + 3, r + 1.5, 9, 2), new THREE.MeshStandardMaterial({ color: "#cfdcdc", metalness: 1, roughness: 0.2 }));
    const face = new THREE.Mesh(crop(new THREE.ShapeGeometry(roundRect(cw, ch, r), 20), cw, ch, x, y, w, h, s.im.naturalHeight), flat(tex(s.im)));
    face.position.z = 4.8;
    const shine = new THREE.Mesh(new THREE.ShapeGeometry(roundRect(cw, ch, r), 20), sheen(0.05, 0.1)); shine.position.z = 5.4;
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(cw * 1.36, ch * 2.1), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
    shadow.position.set(0, -20, -30); shadow.renderOrder = 6;
    for (const m of [edge, face, shine]) m.renderOrder = 8;
    g.add(shadow, edge, face, shine); phone.add(g);
    const home = { x: (x + w / 2 - 390) * S, y: GLASS.h / 2 - (y - scroll + h / 2) * S, z: front + 3, s: 1 / grow };
    const state = { ...home, rz: 0, shadow: 0, show: 0 };
    return { g, shadow, face, home, state };
  }
  const cards = [];

  // On a light ground the phone casts one wide, soft shadow behind it.
  const cc = document.createElement("canvas"); cc.width = cc.height = 256;
  const cx = cc.getContext("2d"); cx.filter = "blur(24px)"; cx.fillRect(76, 76, 104, 104);
  const cast = new THREE.Mesh(new THREE.PlaneGeometry(PHONE.w * 2.5, PHONE.h * 2.5), new THREE.MeshBasicMaterial({ map: tex(cc), transparent: true, depthWrite: false }));
  cast.visible = false; cast.renderOrder = -5; scene.add(cast);

  // Haze: one soft pool of coloured light, dithered so it never bands.
  const haze = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { c: { value: new THREE.Color() }, p: { value: new THREE.Vector4() }, seed: { value: 0 }, b: { value: new THREE.Color() } },
    vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1., 1.); }",
    fragmentShader: `varying vec2 v; uniform vec3 c; uniform vec4 p; uniform float seed; uniform vec3 b;
      float n(vec2 q){ return fract(sin(dot(q, vec2(12.9898, 78.233)) + seed) * 43758.5453); }
      void main(){ vec2 d = (v - p.xy) * vec2(1.6, 1.) / p.z; float g = exp(-dot(d, d) * 2.2);
        vec3 o = mix(b, c, g * p.w); gl_FragColor = vec4(o + (n(gl_FragCoord.xy) + n(gl_FragCoord.yx + 7.) - 1.) / 200., 1.); }`,
  }));
  haze.frustumCulled = false; haze.renderOrder = -10; scene.add(haze);

  const state = {
    phone: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, show: 0 },
    light: { turn: 0, k: 1, glare: 1 },
    haze: { x: 0.5, y: 0.5, r: 0.6, k: 0, color: { r: 0, g: 0.5, b: 0.52 }, ground: { r: 0, g: 0, b: 0 } },
  };
  const D = Math.PI / 180;
  function render() {
    const { phone: p, light: l, haze: z } = state;
    phone.visible = p.show > 0.5;
    phone.position.set(p.x, p.y, p.z); phone.rotation.set(p.rx * D, p.ry * D, p.rz * D);
    cast.visible = daylight && phone.visible;
    cast.position.set(p.x, p.y - 70, p.z - 240); cast.rotation.z = p.rz * D;
    cast.material.opacity = 0.4 * Math.abs(Math.cos(p.ry * D));
    cast.scale.set(Math.max(0.25, Math.abs(Math.cos(p.ry * D))), Math.max(0.3, Math.cos(p.rx * D)), 1);
    scene.environmentRotation.set(0, l.turn * D, 0); scene.environmentIntensity = l.k;
    glare.visible = l.glare > 0;
    glare.material.envMapIntensity = 0.2 * l.glare;
    screens.forEach(({ state: s, sharp, soft, geos, im }) => {
      geos.forEach((g) => crop(g, GLASS.w, GLASS.h, 0, s.scroll, 780, GLASS.h / S, im.naturalHeight).attributes.uv.needsUpdate = true);
      const v = s.on * (1 - 0.62 * s.soft);
      sharp.opacity = s.alpha; sharp.color.setScalar(v); sharp.visible = s.alpha > 0;
      soft.opacity = s.alpha * s.soft; soft.color.setScalar(v); soft.visible = s.soft * s.alpha > 0;
    });
    cards.forEach(({ g, shadow, face, state: c }) => {
      g.visible = c.show > 0.5;
      g.position.set(c.x, c.y, c.z); g.scale.setScalar(c.s); g.rotation.z = c.rz * D;
      shadow.material.opacity = 0.75 * c.shadow; face.material.color.setScalar(0.97);
    });
    haze.material.uniforms.c.value.setRGB(z.color.r, z.color.g, z.color.b);
    haze.material.uniforms.b.value.setRGB(z.ground.r, z.ground.g, z.ground.b);
    haze.material.uniforms.p.value.set(z.x, z.y, z.r, z.k);
    renderer.render(scene, camera);
  }

  const out = canvas.getContext("2d", { alpha: false });
  const probe = () => {
    const { phone: p } = state;
    return [[p.x, p.y, p.z / 4, p.ry * 4, p.rz * 8, p.rx * 4], ...cards.filter((c) => c.state.show > 0.5).map(({ state: c }) => [c.x, c.y, c.z / 3, c.rz * 5])];
  };
  /** Averages several renders across an open shutter, more when things move faster. */
  function frame(tl, t, fps = 60, shutter = 0.62) {
    const at = (x) => tl.time(Math.max(0, x), true);
    const dt = shutter / fps;
    let n = 1;
    if (tl.time() !== undefined) {
      at(t - dt / 2); const a = probe(), sa = state.phone.show; at(t + dt / 2); const b = probe();
      const far = state.phone.show && sa ? Math.max(...a.map((v, i) => (b[i] ? Math.hypot(...v.map((q, j) => q - b[i][j])) : 0))) : 0;
      n = Math.min(14, Math.max(1, Math.ceil(far / 2.2)));
    }
    haze.material.uniforms.seed.value = Math.round(t * fps) % 97;
    for (let i = 0; i < n; i++) {
      at(n === 1 ? t : t + ((i + 0.5) / n - 0.5) * dt);
      render();
      out.globalAlpha = 1 / (i + 1);
      out.drawImage(gl, 0, 0);
    }
    out.globalAlpha = 1;
    at(t);
    return n;
  }
  return { state, screens: screens.map((s) => s.state), card: (...a) => { const c = card(...a); cards.push(c); return c; }, frame };
};
