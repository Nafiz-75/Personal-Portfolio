import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  PlaneGeometry,
  ShaderMaterial,
  Mesh,
  TextureLoader,
  SRGBColorSpace,
  LinearFilter,
  Vector2,
  Color,
  BufferGeometry,
  Float32BufferAttribute,
  Points,
  Raycaster,
  AdditiveBlending,
  NormalBlending
} from 'three';

/* ------------------------------------------------------------------
   Works gallery — a curved ribbon of project "screens".
   • Vertical scroll drives horizontal travel along an arc.
   • The active screen is full colour and flat; neighbours bend away,
     desaturate and sink in depth.
   • Scroll velocity bends + chromatically splits the images; the cursor
     leaves a soft ripple on the hovered screen.
------------------------------------------------------------------- */

const vertex = /* glsl */ `
  uniform float uBend;
  uniform float uVel;
  uniform float uTime;
  uniform float uActive;
  uniform vec2 uHover;
  uniform float uHoverAmt;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    float x = world.x;
    // arc: everything bends down-and-back away from centre
    world.y -= uBend * x * x * 0.045;
    world.z -= uBend * x * x * 0.11;
    // velocity: gentle wave across the surface
    world.z += sin(uv.x * 3.14159) * uVel * 0.9;
    world.y += sin(uv.x * 6.28318 + uTime * 2.0) * uVel * 0.08;
    // hover bulge
    float d = distance(uv, uHover);
    world.z += exp(-d * d * 18.0) * 0.28 * uHoverAmt;
    vShade = clamp(1.0 - abs(x) * 0.06, 0.0, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uImageRes;
  uniform vec2 uPlaneRes;
  uniform float uActive;
  uniform float uVel;
  uniform float uLoaded;
  uniform float uRadius;
  uniform vec3 uBg;
  uniform vec3 uTint;
  uniform vec2 uHover;
  uniform float uHoverAmt;
  uniform float uTime;
  varying vec2 vUv;
  varying float vShade;

  vec2 coverUv(vec2 uv, vec2 plane, vec2 image) {
    float rp = plane.x / plane.y;
    float ri = image.x / image.y;
    vec2 scale = rp < ri ? vec2(rp / ri, 1.0) : vec2(1.0, ri / rp);
    return (uv - 0.5) * scale + 0.5;
  }
  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  void main() {
    vec2 uv = coverUv(vUv, uPlaneRes, uImageRes);
    // subtle zoom-out as the screen becomes active
    uv = (uv - 0.5) * (1.0 - 0.06 * uActive) + 0.5;
    // ripple under the cursor
    float d = distance(vUv, uHover);
    uv += normalize(vUv - uHover + 0.0001) * sin(d * 40.0 - uTime * 6.0) * 0.004 * exp(-d * 6.0) * uHoverAmt;

    float shift = uVel * 0.012;
    vec3 col;
    col.r = texture2D(uTex, uv + vec2(shift, 0.0)).r;
    col.g = texture2D(uTex, uv).g;
    col.b = texture2D(uTex, uv - vec2(shift, 0.0)).b;

    // inactive screens: duotone toward the theme background
    float g = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 duo = mix(uBg * 0.55, mix(uBg, uTint, 0.35), g);
    col = mix(duo, col, 0.25 + 0.75 * uActive);

    // loading shimmer before the texture arrives
    vec3 shimmer = mix(uBg * 0.92, uBg, 0.5 + 0.5 * sin(vUv.x * 6.0 - uTime * 3.0));
    col = mix(shimmer, col, uLoaded);

    // rounded corners (in plane space)
    vec2 p = (vUv - 0.5) * uPlaneRes;
    float r = roundedBox(p, uPlaneRes * 0.5, uRadius);
    float alpha = 1.0 - smoothstep(-0.01, 0.0, r);
    col *= mix(0.85, 1.0, vShade);
    gl_FragColor = vec4(col, alpha);
  }
`;

const lerp = (a, b, t) => a + (b - a) * t;

export default class WorksScene {
  constructor(canvas, items, { onActive, onHover, mobile = false } = {}) {
    this.canvas = canvas;
    this.items = items;
    this.onActive = onActive;
    this.onHover = onHover;
    this.mobile = mobile;
    this.progress = 0; // 0..N-1 target
    this.current = 0; // smoothed
    this.vel = 0;
    this.time = 0;
    this.activeIndex = -1;
    this.hovered = -1;
    this.pointer = new Vector2(-10, -10);
    this.running = false;

    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75));
    this.renderer.setClearColor(0x000000, 0);
    this.scene = new Scene();
    this.camera = new PerspectiveCamera(32, 1, 0.1, 100);
    this.camera.position.set(0, 0, 14);
    this.raycaster = new Raycaster();

    this.bg = new Color('#f3eee8');
    this.geometry = new PlaneGeometry(1, 1, 48, 24);
    this.loader = new TextureLoader();
    this.meshes = items.map((item, i) => this.createMesh(item, i));
    this.createDust();
    this.resize();

    this.loop = this.loop.bind(this);
  }

  createMesh(item, i) {
    const material = new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      blending: NormalBlending,
      uniforms: {
        uTex: { value: null },
        uImageRes: { value: new Vector2(16, 10) },
        uPlaneRes: { value: new Vector2(1, 1) },
        uActive: { value: 0 },
        uVel: { value: 0 },
        uBend: { value: 1 },
        uTime: { value: 0 },
        uLoaded: { value: 0 },
        uRadius: { value: 0.12 },
        uBg: { value: this.bg },
        uTint: { value: new Color(item.tint || '#17508f') },
        uHover: { value: new Vector2(0.5, 0.5) },
        uHoverAmt: { value: 0 }
      }
    });
    const mesh = new Mesh(this.geometry, material);
    mesh.userData.index = i;
    this.scene.add(mesh);
    const src = this.mobile ? item.imageSm || item.image : item.image;
    this.loader.load(src, tex => {
      tex.colorSpace = SRGBColorSpace;
      tex.minFilter = LinearFilter;
      tex.generateMipmaps = false;
      material.uniforms.uTex.value = tex;
      material.uniforms.uImageRes.value.set(tex.image.width, tex.image.height);
      material.userData.loadedAt = this.time;
    });
    return mesh;
  }

  createDust() {
    const count = this.mobile ? 160 : 360;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = -Math.random() * 14 - 1;
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
    this.dustMat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { uColor: { value: new Color('#0c2647') }, uTime: { value: 0 }, uShift: { value: 0 }, uOpacity: { value: 0.5 } },
      vertexShader: /* glsl */ `
        uniform float uTime; uniform float uShift;
        void main(){
          vec3 p = position;
          p.x = mod(p.x - uShift * 1.6 + 20.0, 40.0) - 20.0;
          p.y += sin(uTime * 0.4 + position.x) * 0.15;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (2.2 / -mv.z) * 9.0;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform float uOpacity;
        void main(){
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * uOpacity);
        }`
    });
    this.dust = new Points(geo, this.dustMat);
    this.scene.add(this.dust);
  }

  setTheme({ bg, dust, dark }) {
    this.bg.set(bg);
    this.dustMat.uniforms.uColor.value.set(dust);
    this.dustMat.uniforms.uOpacity.value = dark ? 0.55 : 0.35;
    this.dustMat.blending = dark ? AdditiveBlending : NormalBlending;
    this.dustMat.needsUpdate = true;
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const visH = 2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z;
    const visW = visH * this.camera.aspect;
    const portrait = w / h < 0.9;
    const planeW = portrait ? visW * 0.8 : Math.min(visW * 0.46, visH * 0.5 * 1.6);
    const planeH = planeW / 1.6;
    this.planeW = planeW;
    this.planeH = planeH;
    this.gap = planeW * (portrait ? 0.14 : 0.2);
    this.yOffset = portrait ? visH * 0.08 : visH * 0.035;
    this.meshes.forEach(m => {
      m.scale.set(planeW, planeH, 1);
      m.material.uniforms.uPlaneRes.value.set(planeW, planeH);
      m.material.uniforms.uRadius.value = Math.min(planeW, planeH) * 0.045;
      m.material.uniforms.uBend.value = portrait ? 0.6 : 1;
    });
  }

  setProgress(p) {
    this.progress = Math.max(0, Math.min(this.items.length - 1, p));
  }

  setPointer(x, y) {
    // normalised device coords
    this.pointer.set(x, y);
    this.pointerInside = true;
  }

  clearPointer() {
    this.pointer.set(-10, -10);
    this.pointerInside = false;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  loop(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.time += dt;

    const prev = this.current;
    this.current = lerp(this.current, this.progress, 1 - Math.pow(0.0015, dt));
    const v = (this.current - prev) / Math.max(dt, 0.001);
    this.vel = lerp(this.vel, Math.max(-2.2, Math.min(2.2, v * 0.35)), 0.12);

    const step = this.planeW + this.gap;

    // hover via raycast
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.meshes, false);
    const hit = hits[0];
    const hoverIdx = hit ? hit.object.userData.index : -1;
    if (hoverIdx !== this.hovered) {
      this.hovered = hoverIdx;
      this.onHover?.(hoverIdx);
    }

    let nearest = 0;
    let nearestD = Infinity;
    this.meshes.forEach((m, i) => {
      const offset = i - this.current;
      m.position.x = offset * step;
      m.position.y = this.yOffset;
      m.position.z = 0;
      m.rotation.y = -offset * 0.08;
      const active = Math.max(0, 1 - Math.abs(offset));
      const u = m.material.uniforms;
      u.uActive.value = lerp(u.uActive.value, active, 0.15);
      u.uVel.value = this.vel;
      u.uTime.value = this.time;
      const loadedTarget = u.uTex.value ? 1 : 0;
      u.uLoaded.value = lerp(u.uLoaded.value, loadedTarget, 0.06);
      const s = 0.84 + 0.16 * active;
      m.scale.set(this.planeW * s, this.planeH * s, 1);
      const hovering = hit && hit.object === m;
      if (hovering) u.uHover.value.lerp(hit.uv, 0.25);
      u.uHoverAmt.value = lerp(u.uHoverAmt.value, hovering ? 1 : 0, 0.08);
      if (Math.abs(offset) < nearestD) {
        nearestD = Math.abs(offset);
        nearest = i;
      }
    });

    if (nearest !== this.activeIndex) {
      this.activeIndex = nearest;
      this.onActive?.(nearest);
    }

    this.dustMat.uniforms.uTime.value = this.time;
    this.dustMat.uniforms.uShift.value = this.current;
    const px = this.pointerInside ? this.pointer.x : 0;
    const py = this.pointerInside ? this.pointer.y : 0;
    this.camera.position.x = lerp(this.camera.position.x, px * 0.35, 0.05);
    this.camera.position.y = lerp(this.camera.position.y, py * 0.2, 0.05);
    this.camera.lookAt(0, this.yOffset * 0.6, 0);

    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.loop);
  }

  dispose() {
    this.stop();
    this.meshes.forEach(m => {
      m.material.uniforms.uTex.value?.dispose();
      m.material.dispose();
    });
    this.geometry.dispose();
    this.dust.geometry.dispose();
    this.dustMat.dispose();
    this.renderer.dispose();
  }
}
