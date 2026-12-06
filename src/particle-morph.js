// Particle morph: one cloud of points that flows between shapes. morph.set(2.4) blends shape 2 into shape 3.
import * as THREE from 'three';
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
export const shapes = {
  sphere: (n) => Array.from({ length: n }, () => { const u = rnd() * 2 - 1, a = rnd() * 6.2832, r = Math.sqrt(1 - u * u); return [r * Math.cos(a) * 2, u * 2, r * Math.sin(a) * 2]; }),
  torus: (n) => Array.from({ length: n }, () => { const a = rnd() * 6.2832, b = rnd() * 6.2832; return [(2 + 0.6 * Math.cos(b)) * Math.cos(a), 0.6 * Math.sin(b) * 1.4, (2 + 0.6 * Math.cos(b)) * Math.sin(a)]; }),
  // three nested Art Deco arches, like the Prateek hero
  arches: (n) => Array.from({ length: n }, () => { const k = Math.floor(rnd() * 3), w = 1.7 - k * 0.5, h = 3.2 - k * 0.6, t = rnd();
    let x, y; if (t < 0.7) { const a = Math.PI * rnd(); x = Math.cos(a) * w; y = h - w + Math.sin(a) * w; } else { x = (rnd() < 0.5 ? -w : w); y = (h - w) * rnd(); }
    return [x * 1.1, y - 1.6, (rnd() - 0.5) * 0.4]; }),
  plane: (n) => Array.from({ length: n }, () => [(rnd() - 0.5) * 6, (rnd() - 0.5) * 3.6, (rnd() - 0.5) * 0.2]),
};
export function particleMorph(host, { list = ['sphere', 'torus', 'arches'], count = 9000, color = '#e8cd9b', size = 3.2 } = {}) {
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); host.appendChild(r.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 50); cam.position.set(0, 0.3, 8);
  const sets = list.map((n) => shapes[n](count)), geo = new THREE.BufferGeometry();
  const a = new Float32Array(count * 3), b = new Float32Array(count * 3), seed = new Float32Array(count);
  for (let i = 0; i < count; i++) seed[i] = rnd();
  geo.setAttribute('position', new THREE.BufferAttribute(a, 3)); geo.setAttribute('aTo', new THREE.BufferAttribute(b, 3)); geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uMix: { value: 0 }, uTime: { value: 0 }, uSize: { value: size * Math.min(devicePixelRatio, 2) }, uColor: { value: new THREE.Color(color) } },
    vertexShader: `attribute vec3 aTo; attribute float aSeed; uniform float uMix,uTime,uSize; void main(){ float m=smoothstep(aSeed*.45,.55+aSeed*.45,uMix); vec3 p=mix(position,aTo,m); float arc=sin(m*3.14159)*1.4; p+=vec3(sin(aSeed*40.+uTime),cos(aSeed*30.+uTime*.8),sin(aSeed*20.))*arc*.25; p.y+=sin(uTime*.6+aSeed*6.)*.04; vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=uSize*(6./-mv.z); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uColor; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(uColor,smoothstep(.5,.0,d)*.9); }` });
  const pts = new THREE.Points(geo, mat); scene.add(pts);
  let cur = -1;
  function load(i) { const A = sets[i % sets.length], B = sets[(i + 1) % sets.length]; for (let k = 0; k < count; k++) { a.set(A[k], k * 3); b.set(B[k], k * 3); } geo.attributes.position.needsUpdate = geo.attributes.aTo.needsUpdate = true; cur = i; }
  function size_() { const w = host.clientWidth, h = host.clientHeight; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  size_(); addEventListener('resize', size_);
  let t = 0, mix = 0;
  function set(v) { mix = v; }
  function frame(now = performance.now() / 1000) { t = now; const i = Math.floor(mix), f = mix - i; if (i !== cur) load(i); mat.uniforms.uMix.value = f; mat.uniforms.uTime.value = t; pts.rotation.y = t * 0.25; r.render(scene, cam); }
  return { set, frame, el: r.domElement };
}
