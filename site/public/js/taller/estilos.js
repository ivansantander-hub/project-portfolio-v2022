/**
 * Las técnicas de dibujo. Vienen de sketch-arcade (mismo autor): el mundo se pinta dos veces
 * sin mostrarlo, color con profundidad y dirección de cada superficie, y de ahí sale el dibujo.
 * `pixel` es de aquí.
 */
export const COMMON = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor, tDepth, tNormal, tPaint;
uniform vec2 res;
uniform mat4 inverseViewProjection, view;
uniform vec3 eye, skyTop, skyLow, cloud;
uniform float time, all, skyPaint, wide, reveal, near, far, haze, seed;

struct Px {
  vec2 q;       // place on the paper, in dots of a 900 dots high sheet
  vec3 wp;      // place in the world
  vec3 dir;     // direction of the view
  vec3 n;       // which way the surface looks
  vec3 col;     // colour of the lit scene
  vec2 p;       // place on the surface, to lay strokes along it
  float light;  // 0 dark, 1 bright
  float dist;
  float fade;   // 1 near, 0 far away
  float m;      // how much of the colour has been won back, 0 to 1
  float clouds;
  bool sky, loud; // loud: always in colour (players, prizes)
};

float px;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + 17.7)); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 7.) * .3 + noise(p * 4.3 + 3.) * .15; }
float luma(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
vec3 seen(vec2 u) { return pow(max(texture2D(tColor, u).rgb, 0.), vec3(1. / 2.2)); }
float depthAt(vec2 u) { float z = texture2D(tDepth, u).r * 2. - 1.; return 2. * near * far / (far + near - z * (far - near)); }

/** Outlines: where depth, direction or tone change. w is the thickness in dots. */
float edge(vec2 u, float w, float tone) {
  vec2 a = vec2(w * px, 0) / res, b = vec2(0, w * px) / res;
  float d = depthAt(u);
  float dd = abs(depthAt(u + a) + depthAt(u - a) - 2. * d) + abs(depthAt(u + b) + depthAt(u - b) - 2. * d);
  float nn = length(texture2D(tNormal, u + a).rgb - texture2D(tNormal, u - a).rgb)
           + length(texture2D(tNormal, u + b).rgb - texture2D(tNormal, u - b).rgb);
  float cc = abs(luma(seen(u + a)) - luma(seen(u - a))) + abs(luma(seen(u + b)) - luma(seen(u - b)));
  return max(max(smoothstep(.02, .07, dd / d), smoothstep(.25, .7, nn)), smoothstep(.12, .45, cc) * tone * exp(-d / 170.));
}
/** The hand is never quite still: an offset that changes a few times per second. */
vec2 wobble(float size) {
  float beat = floor(time * 5.);
  vec2 q = vUv * res / px;
  return (vec2(noise(q * .022 + beat * 9.1), noise(q * .022 + 40. + beat * 5.7)) - .5) * size * px / res;
}
float rows(vec2 p, float f) { return 1. - smoothstep(.16, .42, abs(fract((p.x + p.y) * f + noise(p * f * .35) * .7) - .5) * 2.); }
/** Parallel strokes that lie on the surface and keep their spacing on the paper at any distance. */
float strokes(vec2 p, float dist, float slant, float gap) {
  float o = log2(res.y / px / (gap * 1.2 * max(dist, .5))), f = exp2(floor(o));
  vec2 q = vec2(p.x * slant, p.y);
  return mix(rows(q, f), rows(q, f * 2.), smoothstep(.55, 1., fract(o)));
}
vec3 hue(float h) { return clamp(abs(fract(h + vec3(0., 2. / 3., 1. / 3.)) * 6. - 3.) - 1., 0., 1.); }
/** The same hue, as clean and bright as a stick of colour. */
vec3 pure(vec3 c) { float hi = max(max(c.r, c.g), c.b), lo = min(min(c.r, c.g), c.b); return hi - lo < .06 ? vec3(1) : (c - lo * .8) / (hi - lo * .8); }
/** The painted sky in a direction. */
vec3 skyAt(vec3 dir) {
  vec2 s = dir.xz * 2.6 / (max(dir.y, -.35) + .6);
  return mix(mix(skyLow, skyTop, smoothstep(-.02, .42, dir.y)), cloud, smoothstep(.5, .68, fbm(s + time * .01)));
}
vec3 dirAt(vec2 u) { vec4 w = inverseViewProjection * vec4(u * 2. - 1., 1., 1.); return normalize(w.xyz / w.w - eye); }
/** Colour of the scene or the sky anywhere on the paper, for styles made of pieces that take one colour each. */
vec3 world(vec2 u) {
  u = clamp(u, vec2(.001), vec2(.999));
  if (texture2D(tDepth, u).r > .99999) return skyAt(dirAt(u));
  vec4 c = texture2D(tColor, u);
  vec3 r = pow(max(c.rgb, 0.), vec3(1. / 2.2));
  return c.a < .75 ? r : mix(r, mix(skyLow, skyTop, .45), (1. - exp(-depthAt(u) / haze)) * .75);
}
/** Gray until the colour of the place has been won back. */
vec3 won(vec3 c, float m) { return mix(vec3(luma(c)) * .8 + .14, c, m); }
vec3 vivid(vec3 c, float k) { return clamp(mix(vec3(luma(c)), c, k), 0., 1.); }
/** Darkness that an object throws on what lies behind it, as if it were a piece of paper. */
float lifted(vec2 u, vec2 shift) { float d = depthAt(u); return smoothstep(.02, .06, (d - depthAt(u + shift * px / res)) / d); }
`;

export const MAIN = /* glsl */ `
void main() {
  px = res.y / 900.;
  Px o;
  vec4 c = texture2D(tColor, vUv);
  float z = texture2D(tDepth, vUv).r;
  vec4 wp = inverseViewProjection * vec4(vUv * 2. - 1., z * 2. - 1., 1.);
  o.wp = wp.xyz / wp.w;
  o.q = vUv * res / px;
  o.dir = normalize(o.wp - eye);
  o.dist = length(o.wp - eye);
  o.sky = z > .99999;
  o.loud = !o.sky && c.a < .75;
  o.n = transpose(mat3(view)) * (texture2D(tNormal, vUv).rgb * 2. - 1.);
  vec3 a = abs(o.n);
  o.p = a.y > .6 ? o.wp.xz : a.x > a.z ? o.wp.zy : o.wp.xy;
  o.col = pow(max(c.rgb, 0.), vec3(1. / 2.2));
  o.clouds = 0.;
  o.fade = o.sky ? 1. : exp(-o.dist / (haze * .8));
  if (o.sky) {
    vec2 s = o.dir.xz * 2.6 / (max(o.dir.y, -.35) + .6);
    o.clouds = smoothstep(.5, .68, fbm(s + time * .01));
    o.m = max(all, smoothstep(0., .12, skyPaint * 1.35 - fbm(s * .8 + 9.)));
    o.col = mix(mix(skyLow, skyTop, smoothstep(-.02, .42, o.dir.y)), cloud, o.clouds);
  } else {
    float k = texture2D(tPaint, o.wp.xz / wide + .5).r;
    o.m = max(all, smoothstep(.36, .44, k + (fbm(o.wp.xz * .13 + o.wp.y * .05) - .5) * .42) * step(.004, k));
    if (!o.loud) o.col = mix(o.col, mix(skyLow, skyTop, .45), (1. - exp(-o.dist / haze)) * .75);
  }
  if (o.loud || reveal < .5) o.m = 1.;
  o.light = luma(o.col);
  gl_FragColor = vec4(draw(o), 1.);
}
`;

export const ESTILOS = {
  lapiz: `
vec3 draw(Px o) {
  vec2 wob = wobble(3.4);
  float grain = noise(o.q * .9) * .6 + noise(o.q * 2.3) * .4, fibre = fbm(o.q * vec2(.012, .05));
  vec3 paper = vec3(.957, .937, .886) - .05 * (grain - .5) - .045 * (fibre - .5);
  float e = max(edge(vUv + wob, 1.1, .75), .6 * edge(vUv - wob * 1.5 + 1.3 * px / res, .8, .75));
  float mark = e * (.62 + .5 * grain) * mix(.35, 1., o.fade);
  if (o.sky) {
    mark = max(mark * .8, rows(o.q * vec2(.7, 1.), .1) * smoothstep(.12, 0., abs(o.clouds - .4)) * .32);
  } else {
    float a = strokes(o.p, o.dist, 1., 9.) * smoothstep(.72, .5, o.light)
            + strokes(o.p * vec2(1., 1.13), o.dist, -1., 9.) * smoothstep(.5, .3, o.light)
            + strokes(o.p.yx * vec2(.4, 1.), o.dist, 1., 9.) * smoothstep(.32, .15, o.light);
    mark = max(mark, min(a, 1.) * (.3 + .42 * grain) * mix(.3, 1., o.fade) + smoothstep(.75, .2, o.light) * .13 * o.fade);
  }
  vec3 drawn = mix(paper, vec3(.17, .17, .2), clamp(mark, 0., .92));
  vec3 wash = mix(o.col * (1.06 - .16 * fbm(o.q * .02)), vec3(1), .05) * (paper / .93);
  wash = mix(wash, vec3(.13, .12, .18), e * .72 * mix(.4, 1., o.fade));
  vec2 g = vUv - .5;
  return mix(drawn, wash, o.m) * (1. - .28 * dot(g, g));
}`,
  plano: `
float rule(vec2 q, float gap, float w) { vec2 d = abs(fract(q / gap + .5) - .5) * gap; return 1. - smoothstep(w * .5, w, min(d.x, d.y)); }
vec3 draw(Px o) {
  float fibre = fbm(o.q * vec2(.01, .03));
  vec3 paper = vec3(.058, .2, .445) + .05 * (fibre - .5) - .012 * noise(o.q * 1.4);
  paper += vec3(.05, .09, .13) * (rule(o.q, 30., 1.1) * .5 + rule(o.q, 150., 1.6) * .8);
  float e = edge(vUv + wobble(.9), .85, .8);
  // strokes of the ruler run a little past the corners
  float past = max(edge(vUv + vec2(9., 0.) * px / res, .6, 0.), edge(vUv - vec2(0., 9.) * px / res, .6, 0.));
  float line = max(e * .95, past * .16) * mix(.35, 1., o.fade);
  vec3 white = vec3(.93, .97, 1.);
  vec3 r = paper;
  if (!o.sky) {
    float hatch = strokes(o.p, o.dist, 1., 7.) * smoothstep(.55, .2, o.light) * .3;
    vec3 tint = mix(vec3(.25, .55, .85), pure(o.col), .35);
    r = mix(r, tint, (.1 + .2 * o.light) * o.m * o.fade);
    line = max(line, hatch * mix(.3, 1., o.fade));
  } else line = max(line, smoothstep(.08, 0., abs(o.clouds - .5)) * .22 * step(.5, fract((o.q.x + o.q.y) * .05)));
  if (o.loud) r = mix(paper, o.col, .8);
  r = mix(r, white, line);
  vec2 g = vUv - .5;
  return r * (1. - .3 * dot(g, g));
}`,
  /* Celdas grandes, pocos tonos por color y un contorno oscuro, como en una consola de 8 bits. */
  pixel: `
vec3 draw(Px o) {
  float c = 5.; vec2 k = floor(o.q / c), u = (k + .5) * c * px / res, d = vec2(c * px, 0.) / res, e = d.yx * vec2(1., res.x / res.y);
  bool cielo = texture2D(tDepth, u).r > .99999;
  vec3 r = world(u); float dith = (mod(k.x + k.y, 2.) - .5) * .09;
  if (cielo) { float y = floor(u.y * 9. + dith * 6.) / 9.; r = mix(vec3(.36, .3, .62), vec3(.98, .62, .55), 1. - y); return r; }
  r = floor(clamp(vivid(r, 1.45) + dith, 0., 1.) * 5. + .5) / 5.;
  float b = step(.99999, texture2D(tDepth, u + d).r) + step(.99999, texture2D(tDepth, u - d).r) + step(.99999, texture2D(tDepth, u + e).r) + step(.99999, texture2D(tDepth, u - e).r);
  float n = length(texture2D(tNormal, u + e).rgb - texture2D(tNormal, u).rgb);
  if (b > .5) return vec3(.13, .09, .2);
  return n > .5 ? r * .62 : r;
}`,
  /* Película vieja: tembleque, grano, rayones, parpadeo y las perforaciones corriendo a los lados. */
  cine: `
vec3 draw(Px o) {
  float b = floor(time * 14.), ancho = res.x / px, tira = min(40., ancho * .06);
  vec2 t = (vec2(hash(vec2(b, 1.)), hash(vec2(b, 2.))) - .5) * vec2(1.6, 2.4) * px / res;
  vec3 c = world(vUv + t); float l = smoothstep(.02, .95, luma(c));
  l *= 1. - .62 * edge(vUv + t, 1., .6) * o.fade;
  l = l * (.95 + .07 * hash(vec2(b, 9.))) + (noise(o.q * 1.5 + b * 17.) - .5) * .15 + (noise(o.q * .5 + b * 5.) - .5) * .05;
  for (int i = 0; i < 3; i++) { float k = float(i), v = floor(time * (.7 + k * .5)), x = hash(vec2(v, k + 3.)) * ancho; if (hash(vec2(v, k + 8.)) > .45) l += .22 * smoothstep(1.3, .2, abs(o.q.x - x - noise(vec2(o.q.y * .01, v)) * 5.)); }
  l -= smoothstep(.985, 1., noise(o.q * .035 + b * 3.7)) * .5;
  vec3 r = mix(vec3(.075, .05, .035), vec3(.98, .9, .74), clamp(l, 0., 1.));
  if (o.loud) r = mix(r, o.col, .5);
  vec2 g = vUv - .5; r *= 1. - 1.05 * dot(g, g);
  float d = min(o.q.x, ancho - o.q.x);
  if (d < tira) { vec2 h = vec2(d - tira * .5, mod(o.q.y + b * 7., tira * 1.5) - tira * .75); r = vec3(.05, .04, .035); if (max(abs(h.x) - tira * .2, abs(h.y) - tira * .3) < 0.) r = vec3(.93, .86, .7); }
  return r;
}`,
};
