/** Todo el sonido, sintetizado: balineras contra el asfalto, viento, efectos y una cumbia de sintetizador. */
export function crearSonido() {
  let ac, sal, mus, rod, vie, der, ruido, sig = 0, paso = 0, reloj = 0, mudo = localStorage.getItem('rodillos-mudo') === '1', brio = 0;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  function arranca() {
    if (ac) { ac.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); sal = ac.createGain(); sal.gain.value = mudo ? 0 : 0.8;
    const c = ac.createDynamicsCompressor(); sal.connect(c); c.connect(ac.destination); mus = ac.createGain(); mus.gain.value = 0.42; mus.connect(sal);
    ruido = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const lazo = (tipo, f, q) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruido; s.loop = true; b.type = tipo; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b); b.connect(g); g.connect(sal); s.start(); return { b, g }; };
    rod = lazo('bandpass', 240, 1.6); vie = lazo('highpass', 1800, 0.4); der = lazo('bandpass', 2300, 7);
    sig = ac.currentTime + 0.1; reloj = setInterval(musica, 40);
  }
  const nota = (f, t, d, v, tipo = 'square', dest = mus, a = f) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (a !== f) o.frequency.exponentialRampToValueAtTime(a, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g); g.connect(dest); o.start(t); o.stop(t + d + 0.02); };
  const golpe = (t, d, v, tipo, f, dest = mus) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruido; b.type = tipo; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d); s.connect(b); b.connect(g); g.connect(dest); s.start(t, Math.random()); s.stop(t + d + 0.02); };
  /* Cumbia en la menor: bajo en tónica y quinta, guacharaca, llamador a contratiempo y una melodía de acordeón. */
  const ACOR = [[45, [57, 60, 64]], [45, [57, 60, 64]], [50, [57, 62, 65]], [52, [56, 59, 64]], [45, [57, 60, 64]], [41, [57, 60, 65]], [43, [55, 59, 62]], [52, [56, 59, 64]]];
  const MEL = [76, 0, 74, 72, 0, 71, 72, 0, 69, 0, 0, 72, 71, 0, 69, 0, 74, 0, 72, 71, 0, 69, 71, 0, 68, 0, 0, 71, 72, 0, 71, 0, 76, 76, 0, 77, 76, 0, 74, 0, 72, 0, 74, 0, 77, 0, 76, 0, 74, 0, 72, 0, 71, 0, 74, 0, 71, 68, 0, 71, 76, 0, 0, 0];
  function musica() {
    if (!ac || ac.state !== 'running') return; if (sig < ac.currentTime - 0.5) sig = ac.currentTime + 0.05;
    while (sig < ac.currentTime + 0.14) {
      const t = sig, k = paso % 16, comp = (paso >> 4) % 8, [b, a] = ACOR[comp];
      if (k % 4 === 0) golpe(t, 0.07, 0.13, 'highpass', 6500); else if (k % 4 > 1) golpe(t, 0.035, 0.09, 'highpass', 8200);
      if (k === 0 || k === 6 || k === 8 || k === 14) nota(hz(b - 12 + (k === 6 || k === 14 ? 7 : 0)), t, 0.3, 0.42, 'triangle');
      if (k % 8 === 4) { nota(210, t, 0.13, 0.3, 'sine', mus, 120); golpe(t, 0.05, 0.08, 'bandpass', 900); }
      if (brio > 0.2 && k % 8 === 0) nota(120, t, 0.2, 0.55, 'sine', mus, 45);
      if (k % 4 === 2) a.forEach(n => nota(hz(n), t, 0.1, 0.055, 'square'));
      const m = MEL[(paso >> 1) % 64]; if (paso % 2 === 0 && m && (brio > 0.05) && (paso >> 7) % 4 !== 3) { nota(hz(m), t, 0.2, 0.07, 'sawtooth'); nota(hz(m) * 1.006, t, 0.2, 0.05, 'square'); }
      if (brio > 0.75 && k % 2) golpe(t, 0.03, 0.05, 'bandpass', 3000);
      paso++; sig += 60 / (98 + brio * 12) / 4;
    }
  }
  const ya = () => ac && ac.currentTime, F = {
    ficha() { const t = ya(); [76, 81, 85, 88].forEach((n, i) => nota(hz(n), t + i * 0.06, 0.28, 0.2, 'triangle', sal)); },
    tinto() { const t = ya(); nota(880, t, 0.1, 0.12, 'triangle', sal, 1320); },
    nivel(n) { nota(500 + n * 220, ya(), 0.09, 0.12, 'square', sal); },
    turbo(n = 1) { const t = ya(); golpe(t, 0.6, 0.3, 'bandpass', 700 + n * 300, sal); nota(160, t, 0.5, 0.2, 'sawtooth', sal, 620); },
    choque() { const t = ya(); golpe(t, 0.35, 0.8, 'lowpass', 700, sal); nota(130, t, 0.3, 0.5, 'square', sal, 40); },
    cae() { golpe(ya(), 0.16, 0.45, 'lowpass', 420, sal); },
    salto() { nota(300, ya(), 0.25, 0.14, 'triangle', sal, 760); },
    pelo() { nota(1400, ya(), 0.08, 0.1, 'sine', sal, 2100); },
    truco() { const t = ya(); [72, 79, 84].forEach((n, i) => nota(hz(n), t + i * 0.05, 0.16, 0.14, 'square', sal)); },
    cuenta(n) { nota(n ? 440 : 880, ya(), n ? 0.16 : 0.5, 0.25, 'square', sal); },
    gallina() { const t = ya(); [0, 0.08, 0.15].forEach(d => nota(900, t + d, 0.06, 0.1, 'sawtooth', sal, 600)); },
    meta() { const t = ya(); [69, 73, 76, 81, 76, 81, 85].forEach((n, i) => nota(hz(n), t + i * 0.11, 0.35, 0.22, 'square', sal)); },
    pita() { const t = ya(); nota(350, t, 0.28, 0.12, 'square', sal); nota(440, t, 0.28, 0.1, 'square', sal); },
  };
  return {
    arranca, toca: (n, a) => { if (ac && ac.state === 'running') F[n](a); },
    rueda(v, c, vivo) { if (!ac) return; const t = ac.currentTime, p = (o, x) => o.setTargetAtTime(x, t, 0.06); brio = vivo ? Math.min(1, v / 34) : 0; p(rod.g.gain, vivo && !c.aire ? 0.05 + v * 0.0075 : 0); p(rod.b.frequency, 150 + v * 15); p(vie.g.gain, vivo ? v * v * 0.00006 : 0); p(der.g.gain, vivo && (c.derrape || c.roce) && !c.aire ? 0.16 : 0); p(der.b.frequency, 1900 + v * 22); },
    pausa(x) { if (ac) x ? ac.suspend() : ac.resume(); },
    mudo(x) { if (x != null) { mudo = x; localStorage.setItem('rodillos-mudo', x ? '1' : '0'); if (sal) sal.gain.value = x ? 0 : 0.8; } return mudo; },
  };
}
