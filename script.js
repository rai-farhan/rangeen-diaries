// Rangeen Diaries — garlands, 3D marigold background, motion
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Garlands ---------- */
function createMarigoldSegmentSvg() {
  let svg = `<svg class="garland-svg" viewBox="0 0 220 60" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 20 Q110 45 220 20" fill="none" stroke="var(--zari)" stroke-width="3" />`;
  for (let x = 20; x <= 200; x += 45) {
    const y = 20 + Math.sin((x / 220) * Math.PI) * 18;
    svg += `<g transform="translate(${x}, ${y})">`;
    for (let i = 0; i < 8; i++) svg += `<ellipse rx="6" ry="16" fill="var(--haldi)" transform="rotate(${i * 45})" />`;
    for (let i = 0; i < 8; i++) svg += `<ellipse rx="4" ry="11" fill="var(--zari)" transform="rotate(${i * 45 + 22.5})" />`;
    svg += '<circle r="7" fill="var(--anaar)" /><circle r="3" fill="var(--haldi)" /></g>';
  }
  return svg + '</svg>';
}

function initTopNavGarland() {
  const track = document.getElementById('topNavGarlandTrack');
  if (!track) return;
  // one source of truth for the WhatsApp link: the hero CTA
  const cta = document.querySelector('.cta-button');
  const navItems = [
    { label: 'Shop', href: '#shop', style: '' },
    { label: 'Order Now', href: cta ? cta.href : '#', style: 'card-gold' },
  ];
  const seg = createMarigoldSegmentSvg();
  let html = '';
  for (let i = 0; i < 8; i++) {
    const item = navItems[i % navItems.length];
    html += `<div class="garland-unit">${seg}
      <a href="${item.href}" class="hanging-block">
        <div class="hanging-string"></div>
        <div class="hanging-card ${item.style}">${item.label}</div>
      </a></div>`;
  }
  // second copy is decorative: the loop needs it, keyboard/screen readers don't
  track.innerHTML = html + `<div style="display:contents" aria-hidden="true" inert>${html}</div>`;
}

function initBottomGarland() {
  const track = document.getElementById('bottomGarlandTrack');
  if (!track) return;
  const unit = `<div class="garland-unit">${createMarigoldSegmentSvg()}</div>`;
  track.innerHTML = unit.repeat(16);
}

/* ---------- Title: per-letter 3D flip ---------- */
function initTitle() {
  const el = document.getElementById('animatedTitle');
  if (!el) return;
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  const colors = ['var(--on-dark)', 'var(--haldi)'];
  let n = 0;
  el.innerHTML = text.split(' ').map((w, wi) =>
    `<span class="word" aria-hidden="true" style="color:${colors[wi % 2]}">` +
    [...w].map(c => `<span class="ch" style="--i:${n++}">${c}</span>`).join('') +
    '</span>'
  ).join(' ');
}

/* ---------- Card motifs ---------- */
function initMotifs() {
  const m2 = document.getElementById('m2');
  if (m2) {
    let s = '<rect width="120" height="120" fill="var(--anaar)"/>';
    for (let i = 0; i < 12; i++) s += `<ellipse cx="60" cy="27" rx="11" ry="23" fill="var(--haldi)" stroke="var(--zari)" stroke-width="1.5" transform="rotate(${i * 30} 60 60)"/>`;
    for (let i = 0; i < 12; i++) s += `<ellipse cx="60" cy="41" rx="7" ry="14" fill="var(--zari)" opacity=".9" transform="rotate(${15 + i * 30} 60 60)"/>`;
    m2.innerHTML = s + '<circle cx="60" cy="60" r="11" fill="var(--jamun)"/><circle cx="60" cy="60" r="4" fill="var(--haldi)"/>';
  }
  const m3 = document.getElementById('m3');
  if (m3) {
    m3.innerHTML =
      '<rect width="120" height="120" fill="var(--pista)"/>' +
      '<polygon points="38,0 82,0 82,84 60,68 38,84" fill="var(--anaar)"/>' +
      '<path d="M20 98 Q60 124 100 98" fill="none" stroke="var(--jamun)" stroke-width="6" stroke-linecap="round"/>';
  }
  const m4 = document.getElementById('m4');
  if (m4) {
    m4.innerHTML =
      '<defs><pattern id="tape" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="6" height="12" fill="var(--aasman)"/><rect x="6" width="6" height="12" fill="var(--surface)"/></pattern></defs>' +
      '<rect width="120" height="120" fill="var(--haldi)"/>' +
      '<rect x="12" y="14" width="96" height="92" fill="none" stroke="var(--jamun)" stroke-width="2.5" stroke-dasharray="6 5"/>' +
      '<rect x="34" y="4" width="52" height="16" fill="url(#tape)" transform="rotate(-6 60 12)"/>' +
      '<text x="60" y="66" text-anchor="middle" font-family="VT323, monospace" font-size="30" fill="var(--jamun)">dear diary</text>' +
      '<text x="60" y="88" text-anchor="middle" font-family="VT323, monospace" font-size="17" fill="var(--anaar)">today was loud</text>';
  }
}

/* ---------- Pointer craft: hero tilt, card tilt, magnetic CTA ---------- */
function initPointerEffects() {
  if (reduceMotion || !finePointer) return;

  const stage = document.getElementById('heroStage');
  if (stage) {
    addEventListener('pointermove', e => {
      const nx = e.clientX / innerWidth * 2 - 1;
      const ny = e.clientY / innerHeight * 2 - 1;
      stage.style.setProperty('--ry', (nx * 8).toFixed(2) + 'deg');
      stage.style.setProperty('--rx', (-ny * 6).toFixed(2) + 'deg');
    }, { passive: true });
  }

  document.querySelectorAll('.tilt-inner').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.classList.add('is-active');
      card.style.setProperty('--ry', ((px - 0.5) * 16).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((0.5 - py) * 12).toFixed(2) + 'deg');
      card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-active');
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  });

  document.querySelectorAll('.cta-button').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + 'px');
      btn.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px');
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.removeProperty('--mx');
      btn.style.removeProperty('--my');
    });
  });
}

/* ---------- Scroll: progress line + reveal ---------- */
function initScroll() {
  const bar = document.getElementById('scrollProgress');
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();

  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  items.forEach(el => io.observe(el));
}

/* ---------- Shader gradient background (glossy flowing crimson waves) ---------- */
const BG_FRAG = `
precision highp float;
uniform float uTime, uAspect, uScroll;
uniform vec2 uMouse;
uniform vec3 c1, c2, c3;
varying vec2 vUv;

// 3D simplex noise — Ashima Arts / Stefan Gustavson (MIT)
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.); const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.; vec4 s1=floor(b1)*2.+1.; vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

// height field: domain-warped noise (density 1.3, frequency 5.5, slowed from speed 0.3)
float field(vec2 p){
  float t = uTime * 0.12;
  vec3 q = vec3(p * 1.3, t);
  vec2 w = vec2(snoise(q + vec3(1.7, 9.2, 0.)), snoise(q + vec3(8.3, 2.8, 0.)));
  return snoise(vec3(p * 1.375 + w * 0.8, t * 0.8));
}

void main(){
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.);
  p = mat2(0.64, -0.77, 0.77, 0.64) * p;
  p += uMouse * 0.03 + vec2(0., uScroll);

  float e = 0.004;
  float h = field(p);
  float hx = field(p + vec2(e, 0.));
  float hy = field(p + vec2(0., e));
  vec3 n = normalize(vec3(-(hx - h) / e * 0.35, -(hy - h) / e * 0.35, 1.));

  float t = h * 0.5 + 0.5;
  vec3 col = mix(c3, c1, smoothstep(0.12, 0.55, t));
  col = mix(col, c2, smoothstep(0.62, 1.0, t));

  vec3 L = normalize(vec3(-0.5, 0.6, 0.65));
  float diff = clamp(dot(n, L), 0., 1.);
  float spec = pow(max(dot(n, normalize(L + vec3(0., 0., 1.))), 0.), 48.);
  float fres = pow(1. - n.z, 2.);
  col *= 0.62 + 0.55 * diff;
  col += spec * 0.5 * vec3(1., .9, .95) + fres * 0.3 * c2;   // glossy "reflection 0.8" sheen

  float vig = smoothstep(1.2, 0.2, length((vUv - 0.5) * vec2(uAspect * 0.8, 1.)));
  col *= mix(0.4, 1., vig);
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.; // dither vs banding
  gl_FragColor = vec4(col, 1.);
}`;

function initShaderBg() {
  const canvas = document.getElementById('bgShader');
  if (!canvas || !window.THREE) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  } catch (e) {
    canvas.remove(); // no WebGL: the CSS gradient on <html> stands in
    return;
  }
  // shortcut: rendered at half resolution and upscaled; the gradient is soft so it can't be seen. Raise if banding shows.
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2) * 0.5);

  const uniforms = {
    uTime: { value: 0 }, uAspect: { value: 1 }, uScroll: { value: 0 },
    uMouse: { value: new THREE.Vector2() },
    c1: { value: new THREE.Color('#d41444') },
    c2: { value: new THREE.Color('#ffa9d0') },
    c3: { value: new THREE.Color('#810b46') },
  };
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: BG_FRAG,
    depthTest: false,
    depthWrite: false,
  })));

  let tx = 0, ty = 0;
  addEventListener('pointermove', e => {
    tx = e.clientX / innerWidth * 2 - 1;
    ty = -(e.clientY / innerHeight * 2 - 1);
  }, { passive: true });

  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    uniforms.uAspect.value = innerWidth / innerHeight;
  };
  const frame = ms => {
    uniforms.uTime.value = ms * 0.001;
    const m = uniforms.uMouse.value;
    m.x += (tx - m.x) * 0.02;
    m.y += (ty - m.y) * 0.02;
    uniforms.uScroll.value = scrollY * 0.0004;
    renderer.render(scene, camera);
  };

  resize();
  if (reduceMotion) {
    frame(0);
    addEventListener('resize', () => { resize(); frame(0); });
    return;
  }
  addEventListener('resize', resize);
  const loop = ms => { frame(ms); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}

/* ---------- 3D marigold field (Three.js) ---------- */
// one ruffled marigold petal: narrow base, wide frilled tip, cupped; vertex colour darkens toward the base
function petalGeometry() {
  const g = new THREE.PlaneGeometry(1, 1, 8, 10);
  const p = g.attributes.position;
  const col = [];
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5;
    const w = Math.sin(Math.PI * (0.1 + 0.8 * v)) * (0.35 + 0.65 * v);
    const x = (u - 0.5) * w;
    let z = -0.2 * v * v + 0.9 * x * x;                 // cup along the length, curl at the sides
    z += 0.045 * Math.sin(u * Math.PI * 5) * v * v * v;  // frilly tip
    p.setXYZ(i, x, v, z);
    const shade = 0.45 + 0.55 * Math.pow(v, 0.6);
    col.push(shade, shade * 0.9, shade * 0.82);           // warmer, darker toward the centre
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function init3D() {
  const canvas = document.getElementById('bg3d');
  if (!canvas || !window.THREE) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) {
    canvas.remove(); // no WebGL: the CSS gradient background still carries the page
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const lin = hex => new THREE.Color(hex).convertSRGBToLinear();

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(lin('#7a0d3c'), 18, 40); // far flowers melt into the crimson
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 14;
  scene.add(new THREE.HemisphereLight(lin('#fff1e0'), lin('#5a1030'), 0.9));
  const key = new THREE.DirectionalLight(lin('#fff0d8'), 2.2);
  key.position.set(5, 8, 10);
  scene.add(key);
  const rim = new THREE.DirectionalLight(lin('#ffa9d0'), 1.4); // pink back light from the background
  rim.position.set(-6, -3, -8);
  scene.add(rim);

  const small = innerWidth < 700;
  const COUNT = small ? 12 : 26;

  // petal layout of one flower: six rings from flat outer petals to an upright pom-pom centre
  const RINGS = [[16, 0.22, 1], [14, 0.5, 0.9], [12, 0.8, 0.78], [10, 1.05, 0.64], [8, 1.3, 0.5], [6, 1.5, 0.36]];
  const dummy = new THREE.Object3D();
  const local = [], ringOf = [];
  RINGS.forEach(([n, tilt, len], r) => {
    for (let k = 0; k < n; k++) {
      dummy.position.set(0, 0, r * 0.035);
      dummy.rotation.set(
        tilt + (Math.random() - 0.5) * 0.16,
        (Math.random() - 0.5) * 0.5,
        (k / n + r * 0.13) * Math.PI * 2 + (Math.random() - 0.5) * 0.15,
        'ZXY'
      );
      dummy.scale.set(len * (0.9 + Math.random() * 0.2), len, len);
      dummy.updateMatrix();
      local.push(dummy.matrix.clone());
      ringOf.push(r);
    }
  });
  const PER = local.length;

  const petals = new THREE.InstancedMesh(
    petalGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }),
    COUNT * PER
  );
  const cores = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.16, 12, 10),
    new THREE.MeshStandardMaterial({ color: lin('#8a4a10'), roughness: 0.9 }),
    COUNT
  );
  const calyxGeo = new THREE.SphereGeometry(0.34, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  calyxGeo.rotateX(Math.PI / 2); // green cup behind the flower, seen when it turns
  calyxGeo.scale(1, 1, 0.7);
  const calyx = new THREE.InstancedMesh(
    calyxGeo,
    new THREE.MeshStandardMaterial({ color: lin('#4d6b23'), roughness: 0.7, side: THREE.DoubleSide }),
    COUNT
  );
  [petals, cores, calyx].forEach(m => { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); });

  const TONES = [lin('#f57c12'), lin('#f9b322'), lin('#e8641a')];
  const deep = lin('#c2410c');
  const tmp = new THREE.Color();
  const flowers = [];
  for (let i = 0; i < COUNT; i++) {
    const z = -8 + Math.random() * 10;
    // place flowers beside the text column, from the visible half-width at this depth.
    // shortcut: computed once at load, so a big window resize leaves them where they were.
    const halfW = (14 - z) * Math.tan(Math.PI / 8) * (innerWidth / innerHeight);
    const minX = halfW * (innerWidth / innerHeight < 0.8 ? 0.98 : 0.6);
    const x = (Math.random() < 0.5 ? -1 : 1) * (minX + Math.random() * (halfW * 1.15 - minX));
    flowers.push({
      x, z, y: (Math.random() * 2 - 1) * 11,
      s: 0.7 + Math.random() * 0.7,
      spin: (Math.random() - 0.5) * 0.25,
      ph: Math.random() * Math.PI * 2,
      rise: 0.06 + Math.random() * 0.1,
    });
    const tone = TONES[i % TONES.length];
    for (let j = 0; j < PER; j++) {
      tmp.copy(tone).lerp(deep, ringOf[j] * 0.07);
      tmp.offsetHSL((Math.random() - 0.5) * 0.02, 0, (Math.random() - 0.5) * 0.05);
      petals.setColorAt(i * PER + j, tmp);
    }
  }

  // gold zari dust
  const DUST = small ? 120 : 320;
  const pos = new Float32Array(DUST * 3);
  for (let i = 0; i < pos.length; i += 3) {
    pos[i] = (Math.random() * 2 - 1) * 14;
    pos[i + 1] = (Math.random() * 2 - 1) * 10;
    pos[i + 2] = -10 + Math.random() * 14;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    color: lin('#f9d77e'), size: 0.06, transparent: true, opacity: 0.9,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(dust);

  const M = new THREE.Matrix4();
  const WRAP = 22; // flowers wrap vertically outside the visible range
  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('pointermove', e => {
    tx = e.clientX / innerWidth * 2 - 1;
    ty = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }

  function frame(ms) {
    const t = ms * 0.001;
    mx += (tx - mx) * 0.03;
    my += (ty - my) * 0.03;
    camera.position.x = mx * 1.2;
    camera.position.y = -my * 0.8;
    camera.lookAt(0, 0, 0);
    const sc = scrollY * 0.006;

    for (let i = 0; i < COUNT; i++) {
      const f = flowers[i];
      const y = ((f.y + t * f.rise + sc + WRAP / 2) % WRAP + WRAP) % WRAP - WRAP / 2;
      dummy.position.set(f.x + Math.sin(t * 0.25 + f.ph) * 0.5, y, f.z);
      dummy.rotation.set(Math.sin(t * 0.3 + f.ph) * 0.6, Math.cos(t * 0.25 + f.ph) * 0.6, f.ph + t * f.spin, 'XYZ');
      dummy.scale.setScalar(f.s);
      dummy.updateMatrix();
      cores.setMatrixAt(i, dummy.matrix);
      calyx.setMatrixAt(i, dummy.matrix);
      for (let j = 0; j < PER; j++) {
        M.multiplyMatrices(dummy.matrix, local[j]);
        petals.setMatrixAt(i * PER + j, M);
      }
    }
    petals.instanceMatrix.needsUpdate = true;
    cores.instanceMatrix.needsUpdate = true;
    calyx.instanceMatrix.needsUpdate = true;
    dust.rotation.y = t * 0.015;
    dust.position.y = sc * 0.4;
    renderer.render(scene, camera);
  }

  resize();
  if (reduceMotion) {
    frame(0); // one still frame, no loop
    addEventListener('resize', () => { resize(); frame(0); });
    return;
  }
  addEventListener('resize', resize);
  const loop = ms => { frame(ms); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}

document.addEventListener('DOMContentLoaded', () => {
  initTitle();
  initTopNavGarland();
  initBottomGarland();
  initMotifs();
  initPointerEffects();
  initScroll();
  initShaderBg();
  init3D();
});
