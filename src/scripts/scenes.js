import { WebGLRenderer, Scene, OrthographicCamera, PerspectiveCamera, PlaneGeometry, ShaderMaterial, Mesh, TextureLoader, Vector2, Vector3, NoColorSpace, LinearFilter, CatmullRomCurve3, TubeGeometry, MeshStandardMaterial, HemisphereLight, DirectionalLight, SphereGeometry, Shape, ExtrudeGeometry, Group, Color, MathUtils } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { market } from '../data/site.js'; import { measures } from './dashboard.js';

export const start = (el) => ({ hero, path, bars })[el.dataset.scene](el);

// Shared set-up: sizes with its box, draws only while on screen, cleans up if the graphics context is lost.
function stage(el, frame, resize, alpha = true) {
  const r = new WebGLRenderer({ antialias: true, alpha, powerPreference: 'low-power' }); r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); el.append(r.domElement); r.domElement.setAttribute('aria-hidden', 'true');
  let on = false, id = 0, t0 = performance.now(), last = t0;
  const loop = (t) => { id = on ? requestAnimationFrame(loop) : 0; const dt = Math.min(0.05, (t - last) / 1000); last = t; frame(r, (t - t0) / 1000, dt); };
  const go = (v) => { on = v && !document.hidden; if (on && !id) { last = performance.now(); id = requestAnimationFrame(loop); } }; let seen = false;
  const size = () => { const { clientWidth: w, clientHeight: h } = r.domElement.parentElement; const ch = r.domElement.clientHeight && el.dataset.scene === 'hero' ? r.domElement.clientHeight : h; if (w && ch) { r.setSize(w, ch, false); resize(w, ch); frame(r, (performance.now() - t0) / 1000, 0.016); } };
  new ResizeObserver(size).observe(el); size();
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(seen); }).observe(el); document.addEventListener('visibilitychange', () => go(seen));
  r.domElement.addEventListener('webglcontextlost', () => { on = false; el.classList.remove('live'); r.domElement.remove(); });
  return r;
}

// Hero: the photograph becomes a soft surface that ripples under the pointer, with Celesta's waves passing through it.
function hero(el) {
  const img = el.querySelector('img'), [px, py] = el.dataset.pos.split(' ').map((s) => parseFloat(s) / 100), box = el.closest('[data-hero]');
  new TextureLoader().load(img.currentSrc || img.src, (tex) => {
    tex.colorSpace = NoColorSpace; tex.minFilter = tex.magFilter = LinearFilter; tex.generateMipmaps = false;
    const u = { map: { value: tex }, res: { value: new Vector2(1, 1) }, img: { value: new Vector2(tex.image.width, tex.image.height) }, pos: { value: new Vector2(px, 1 - py) }, m: { value: new Vector2(0.7, 0.6) }, f: { value: 0 }, t: { value: 0 }, s: { value: 0 } };
    const scene = new Scene(), cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1), aim = new Vector2(0.7, 0.6); let force = 0;
    scene.add(new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: u, depthTest: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `
      varying vec2 v; uniform sampler2D map; uniform vec2 res,img,pos,m; uniform float t,f,s;
      float wave(vec2 p,float y,float a,float k,float sp){ return p.y-(y+a*sin(p.x*k+t*sp)+a*.45*sin(p.x*k*1.9-t*sp*.7)); }
      void main(){
        float ra=res.x/res.y, ia=img.x/img.y; vec2 sc=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.); sc*=.94;
        vec2 p=vec2(v.x*ra,v.y), q=vec2(m.x*ra,m.y); float d=distance(p,q); vec2 dir=normalize(p-q+1e-4);
        float rip=sin(d*26.-t*5.)*exp(-d*4.5)*f; vec2 w=v; w+=dir*rip*.02; w+=vec2(sin(v.y*5.+t*.45),cos(v.x*4.+t*.38))*.0035;
        float w1=wave(p,.2+s*.25,.07,2.3,.32), w2=wave(p,.09+s*.18,.06,3.1,-.42);
        float a1=1.-smoothstep(-.002,.002,w1), a2=1.-smoothstep(-.002,.002,w2); w+=vec2(.012,.02)*(a1+a2*.6);
        vec3 c=texture2D(map,(w-pos)*sc+pos).rgb; float fade=smoothstep(.25,1.,v.x);
        c=mix(c,vec3(.60,.235,.53),a1*.34*fade); c=mix(c,vec3(.80,.463,.741),a2*.26*fade); c+=vec3(.8,.46,.74)*(smoothstep(.006,.0,abs(w1))*.35*fade+max(rip,0.)*.12);
        gl_FragColor=vec4(c,1.);
      }` })));
    const r = stage(el, (r, t, dt) => { u.t.value = t; u.m.value.lerp(aim, 1 - Math.exp(-dt * 5)); force *= Math.exp(-dt * 1.6); u.f.value += (force - u.f.value) * (1 - Math.exp(-dt * 6)); u.s.value = MathUtils.clamp(scrollY / 900, 0, 1); r.render(scene, cam); }, (w, h) => u.res.value.set(w, h), false);
    r.domElement.style.objectFit = 'fill'; requestAnimationFrame(() => r.domElement.classList.add('on'));
    box.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const b = r.domElement.getBoundingClientRect(); aim.set((e.clientX - b.left) / b.width, 1 - (e.clientY - b.top) / b.height); force = Math.min(1, force + 0.12); });
  });
}
const lights = (s) => { s.add(new HemisphereLight(0xffffff, 0xcc9fd6, 2.6)); const d = new DirectionalLight(0xffffff, 2.4); d.position.set(3, 6, 6); s.add(d); };
const mat = (c, o = {}) => new MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0.05, ...o });

// How it works: Celesta's arrow travels a path through four stops.
function path(el) {
  const sec = el.closest('[data-path]'), scene = new Scene(), cam = new PerspectiveCamera(32, 1, 0.1, 60), world = new Group(); scene.add(world); lights(scene);
  const wide = el.clientWidth > 700 ? 1 : 0.52, stops = [-6.2, -2.07, 2.07, 6.2].map((x) => x * wide).map((x, i) => new Vector3(x, [-0.95, -0.15, -0.35, 0.95][i], [0, -0.7, 0.5, 0][i]));
  const mid = (i, y, z) => stops[i].clone().lerp(stops[i + 1], 0.5).add(new Vector3(0, y, z)); const curve = new CatmullRomCurve3([stops[0], mid(0, 0.75, 0.6), stops[1], mid(1, -0.6, 0.2), stops[2], mid(2, 0.6, -0.8), stops[3]], false, 'centripetal');
  const at = [0, 2 / 6, 4 / 6, 1], N = 220; curve.arcLengthDivisions = 400;
  // Convert each stop from curve time to distance, so the arrow reaches it exactly when its card lights up
  const L = curve.getLengths(400), dist = at.map((t) => L[Math.round(t * 400)] / L[400]);
  world.add(new Mesh(new TubeGeometry(curve, N, 0.055, 10), mat(0xd9c6ee))); const done = new Mesh(new TubeGeometry(curve, N, 0.09, 12), mat(0x993c87)); world.add(done); const per = done.geometry.index.count / N;
  const balls = stops.map((p) => { const b = new Mesh(new SphereGeometry(0.27, 40, 28), mat(0xe3d6f5)); b.position.copy(p); world.add(b); return b; });
  const sh = new Shape(); sh.moveTo(0.62, 0); sh.lineTo(-0.42, 0.42); sh.lineTo(-0.16, 0); sh.lineTo(-0.42, -0.42); sh.closePath(); const arrow = new Mesh(new ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4 }), mat(0x531f55, { roughness: 0.25 })); arrow.geometry.center(); const holder = new Group(); holder.add(arrow); world.add(holder);
  let p = 0; const lit = new Color(0xcc76bd), dim = new Color(0xe3d6f5), pos = new Vector3(), tan = new Vector3();
  stage(el, (r, t, dt) => {
    p += ((+sec.dataset.p || 0) - p) * (1 - Math.exp(-dt * 7)); const k = Math.min(2, Math.floor(p * 3)), d = MathUtils.lerp(dist[k], dist[k + 1], p * 3 - k);
    curve.getPointAt(d, pos); curve.getTangentAt(Math.min(0.995, Math.max(0.005, d)), tan); holder.position.copy(pos); holder.position.y += 0.62 + Math.sin(t * 1.8) * 0.05; holder.rotation.z = Math.atan2(tan.y, tan.x) * 0.8; arrow.rotation.x = -0.45 + Math.sin(t * 0.9) * 0.22;
    done.geometry.setDrawRange(0, Math.floor(d * N) * per);
    balls.forEach((b, i) => { const on = p >= i / 3 - 0.02 && p > 0.005; b.material.color.lerp(on ? lit : dim, 1 - Math.exp(-dt * 8)); b.scale.setScalar(MathUtils.damp(b.scale.x, on ? 1.25 : 1, 8, dt)); });
    world.rotation.y = MathUtils.lerp(0.16, -0.16, p); r.render(scene, cam);
  }, (w, h) => { cam.aspect = w / h; cam.position.set(0, 0.7, Math.max(wide === 1 ? 9.5 : 7.5, (6.2 * wide + 1.05) / (Math.tan(MathUtils.degToRad(16)) * cam.aspect))); cam.lookAt(0, 0.15, 0); cam.updateProjectionMatrix(); });
}

// Dashboard: the same bars in 3D. Drag to turn them; the labels stay readable.
function bars(el) {
  const dash = el.closest('[data-dash]'), scene = new Scene(), cam = new PerspectiveCamera(30, 1, 0.1, 60), world = new Group(); scene.add(world); lights(scene);
  let key = dash.querySelector('[aria-pressed=true]').dataset.m; const cols = [0xcbb4e8, 0x993c87, 0xcc76bd], X = [-2.3, 0, 2.3], H = 3.2;
  const floor = new Mesh(new RoundedBoxGeometry(7.4, 0.12, 2.6, 4, 0.06), mat(0xf2eaff)); floor.position.y = -0.06; world.add(floor);
  const items = market.rows.map((row, i) => { const m = new Mesh(new RoundedBoxGeometry(1.4, 1, 1.4, 5, 0.09), mat(cols[i])); m.position.x = X[i]; world.add(m); const tag = document.createElement('div'); tag.className = 'tag3'; tag.append(document.createTextNode(''), document.createElement('span')); tag.lastChild.textContent = row.label; el.append(tag); return { m, tag, row, h: 0.02 }; });
  const label = () => items.forEach((o) => (o.tag.firstChild.data = measures[key].f(o.row[key]))); label(); dash.addEventListener('measure', (e) => { key = e.detail; label(); });
  let ry = -0.28, goal = -0.28, drag = null, W = 1, HH = 1; const v = new Vector3();
  el.addEventListener('pointerdown', (e) => { drag = [e.clientX, goal]; el.setPointerCapture(e.pointerId); }); el.addEventListener('pointermove', (e) => { if (drag) goal = MathUtils.clamp(drag[1] + (e.clientX - drag[0]) * 0.006, -0.95, 0.95); }); ['pointerup', 'pointercancel'].forEach((n) => el.addEventListener(n, () => (drag = null)));
  stage(el, (r, t, dt) => {
    const max = Math.max(...market.rows.map((x) => x[key])); ry = MathUtils.damp(ry, goal, 6, dt); world.rotation.y = ry; world.updateMatrixWorld();
    items.forEach((o) => { o.h = MathUtils.damp(o.h, Math.max(0.08, (o.row[key] / max) * H), 4, dt); o.m.scale.y = o.h; o.m.position.y = o.h / 2; });
    r.render(scene, cam); items.forEach((o) => { v.set(o.m.position.x, o.h, 0).applyMatrix4(world.matrixWorld).project(cam); o.tag.style.transform = `translate(${((v.x + 1) / 2) * W}px,${((1 - v.y) / 2) * HH - 24}px) translate(-50%,-100%)`; });
  }, (w, h) => { W = w; HH = h; cam.aspect = w / h; cam.position.set(0, 4.1, Math.max(9.1, 4.5 / (Math.tan(MathUtils.degToRad(15)) * cam.aspect))); cam.lookAt(0, 1.75, 0); cam.updateProjectionMatrix(); });
  el.classList.add('live');
}
