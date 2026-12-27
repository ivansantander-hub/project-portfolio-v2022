/** Pinta la escena con una técnica y pasa de una a otra con una mancha que crece desde el personaje. */
import * as T from '../../vendor/three/three.module.min.js';
import { COMMON, MAIN, ESTILOS } from './estilos.js';

const CERCA = 0.5, LEJOS = 1200;
export class Dibujo {
  constructor(lienzo, tactil) {
    this.persp = new T.PerspectiveCamera(42, 1, CERCA, LEJOS); this.orto = new T.OrthographicCamera(-1, 1, 1, -1, CERCA, LEJOS); this.cam = this.persp;
    this.r = new T.WebGLRenderer({ canvas: lienzo, powerPreference: 'high-performance' }); this.r.shadowMap.enabled = true; this.r.shadowMap.type = T.PCFShadowMap; this.r.shadowMap.autoUpdate = false;
    this.normales = new T.MeshNormalMaterial({ side: T.DoubleSide });
    const o = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter }, z = new T.DepthTexture(4, 4, T.UnsignedIntType); z.minFilter = z.magFilter = T.NearestFilter;
    this.color = new T.WebGLRenderTarget(4, 4, { ...o, depthTexture: z }); this.dir = new T.WebGLRenderTarget(4, 4, o); this.antes = new T.WebGLRenderTarget(4, 4, { minFilter: T.LinearFilter, magFilter: T.LinearFilter });
    const c = document.createElement('canvas'); c.width = c.height = 512; this.mapa = c.getContext('2d'); this.mapaT = new T.CanvasTexture(c); this.mapaT.flipY = false; this.ANCHO = 260;  this.manchas = [];
    this.u = {
      tColor: { value: this.color.texture }, tDepth: { value: z }, tNormal: { value: this.dir.texture }, tPaint: { value: this.mapaT }, res: { value: new T.Vector2() }, inverseViewProjection: { value: new T.Matrix4() }, view: { value: new T.Matrix4() }, eye: { value: new T.Vector3() },
      skyTop: { value: new T.Color(0.93, 0.9, 0.83) }, skyLow: { value: new T.Color(0.98, 0.95, 0.88) }, cloud: { value: new T.Color(0.97, 0.94, 0.87) }, time: { value: 0 }, all: { value: 0 }, skyPaint: { value: 0 }, wide: { value: this.ANCHO }, reveal: { value: 1 }, near: { value: CERCA }, far: { value: LEJOS }, haze: { value: 190 }, seed: { value: 0 }, centro: { value: 52 },
    };
    const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}'; this.m = {};
    for (const k in ESTILOS) this.m[k] = new T.ShaderMaterial({ uniforms: this.u, depthTest: false, vertexShader: VS, fragmentShader: COMMON + 'uniform float centro;' + ESTILOS[k] + MAIN.replace('o.wp.xz / wide + .5', '(o.wp.xz - vec2(centro, 0.)) / wide + .5') });
    this.hoja = new T.Scene(); this.q = new T.Mesh(new T.PlaneGeometry(2, 2), this.m.lapiz); this.q.frustumCulled = false; this.hoja.add(this.q); this.fija = new T.Camera();
    this.w = { a: { value: this.antes.texture }, r: { value: 9 }, c: { value: new T.Vector2(0.5, 0.5) }, asp: { value: 1 } };
    this.velo = new T.Scene(); const v = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: this.w, transparent: true, depthTest: false, vertexShader: VS, fragmentShader: 'varying vec2 vUv;uniform sampler2D a;uniform float r,asp;uniform vec2 c;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 d=(vUv-c)*vec2(asp,1.);float k=length(d)+(n(vUv*vec2(asp,1.)*9.)-.5)*.16+(n(vUv*60.)-.5)*.03;if(k<r)discard;gl_FragColor=vec4(texture2D(a,vUv).rgb*(1.-.6*smoothstep(.03,0.,k-r)),1.);}' })); v.frustumCulled = false; this.velo.add(v);
    this.escala = Math.min(devicePixelRatio || 1, tactil ? 1.25 : 1.5); this.n = this.s = 0; this.sombras = true; addEventListener('resize', () => this.mide()); this.mide();
  }
  mide() { const w = innerWidth, h = innerHeight; this.r.setPixelRatio(this.escala); this.r.setSize(w, h, false); const W = Math.max(1, w * this.escala | 0), H = Math.max(1, h * this.escala | 0); for (const t of [this.color, this.dir, this.antes]) t.setSize(W, H); this.u.res.value.set(W, H); this.w.asp.value = this.asp = W / H; }
  /** Guarda lo que se ve para que la técnica nueva lo vaya cubriendo desde `punto` (en 0..1). */
  mancha(x, y) { this.pinta(this.ultima, this.antes); this.w.c.value.set(x, y); this.w.r.value = 0; }
  /** Compila todas las técnicas de una vez, para que el primer cambio no dé un tirón. */
  prepara() { for (const k in this.m) { this.q.material = this.m[k]; this.r.compile(this.hoja, this.fija); this.r.setRenderTarget(this.antes); this.r.render(this.hoja, this.fija); } this.r.setRenderTarget(this.dir); this.r.render(this.velo, this.fija); this.r.setRenderTarget(null); }
  set estilo(k) { this.q.material = this.m[k]; }
  /** Un cuarto nuevo empieza sin color, con el mapa centrado en él. */
  empieza(centro) { this.u.centro.value = centro; this.manchas = []; this.mapa.fillStyle = '#000'; this.mapa.fillRect(0, 0, 512, 512); this.mapaT.needsUpdate = true; this.sombras = true; }
  colorea(x, z, radio) { this.manchas.push({ x, z, r: radio * 0.1, f: radio }); }
  pinta(escena, destino = null) {
    this.ultima = escena; const { r, cam, u } = this; cam.updateMatrixWorld(); u.inverseViewProjection.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); u.view.value.copy(cam.matrixWorldInverse); u.eye.value.copy(cam.position);
    r.setRenderTarget(this.color); r.render(escena, cam); escena.overrideMaterial = this.normales; r.setRenderTarget(this.dir); r.render(escena, cam); escena.overrideMaterial = null; r.setRenderTarget(destino); r.render(this.hoja, this.fija);
    if (!destino && this.w.r.value < 2.6) { r.autoClear = false; r.render(this.velo, this.fija); r.autoClear = true; }
  }
  avanza(dt, t) {
    this.u.time.value = t; if (this.w.r.value < 2.6) this.w.r.value += dt * (1.1 + this.w.r.value * 5.5); if (this.sombras) { this.r.shadowMap.needsUpdate = true; this.sombras = false; }
    if (this.manchas.length) { const g = this.mapa, k = 512 / this.ANCHO; this.manchas = this.manchas.filter(m => { m.r += (m.f - m.r) * Math.min(1, dt * 1.7); const x = (m.x - this.u.centro.value + this.ANCHO / 2) * k, y = (m.z + this.ANCHO / 2) * k, q = g.createRadialGradient(x, y, 0, x, y, m.r * k); q.addColorStop(0, 'rgba(255,255,255,.35)'); q.addColorStop(0.7, 'rgba(255,255,255,.3)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 512, 512); return m.r < m.f * 0.97; }); this.mapaT.needsUpdate = true; }
    if (dt < 0.2) { this.n++; this.s += dt; if (this.s > 2) { if (this.n / this.s < 44 && this.escala > 0.7) { this.escala = Math.max(0.7, this.escala * 0.8); this.mide(); } this.n = this.s = 0; } }
  }
}
