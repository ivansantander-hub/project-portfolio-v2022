/** Una sola canción con tres instrumentos: cada técnica la toca a su manera. */
export function crearSonido() {
  let ac, sal, ru, sig = 0, n = 0, modo = 'lapiz', mudo = localStorage.getItem('taller-mudo') === '1';
  const hz = m => 440 * 2 ** ((m - 69) / 12), ya = () => ac.currentTime;
  const nota = (m, t, d, v, tipo, f1) => { const o = ac.createOscillator(), g = ac.createGain(), f = hz(m); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f1) o.frequency.exponentialRampToValueAtTime(hz(f1), t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0006, t + d); o.connect(g); g.connect(sal); o.start(t); o.stop(t + d + 0.03); };
  const soplo = (t, d, v, tipo, f, q = 1, f1) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ru; b.type = tipo; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f1) b.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0006, t + d); s.connect(b); b.connect(g); g.connect(sal); s.start(t, Math.random()); s.stop(t + d + 0.03); };
  const MEL = [67, 0, 71, 74, 0, 71, 72, 0, 69, 0, 72, 76, 0, 74, 71, 0, 64, 0, 67, 71, 0, 72, 71, 0, 69, 0, 66, 69, 0, 74, 0, 0], BAJ = [43, 48, 40, 50];
  function musica() {
    if (!ac || ac.state !== 'running') return; if (sig < ya() - 0.4) sig = ya() + 0.05;
    while (sig < ya() + 0.15) {
      const t = sig, k = n % 32, m = MEL[k], b = BAJ[k >> 3], calla = (n >> 5) % 4 === 3;
      if (modo === 'lapiz') { if (m && !calla) { nota(m, t, 0.5, 0.05, 'triangle'); nota(m + 12, t, 0.16, 0.014, 'sine'); } if (k % 8 === 0) nota(b, t, 0.9, 0.09, 'triangle'); if (k % 4 === 2) soplo(t, 0.05, 0.018, 'bandpass', 3600, 2); }
      else if (modo === 'pixel') { if (m) nota(m, t, 0.11, 0.035, 'square'); if (k % 2 === 0) nota(b + (k % 4 ? 12 : 0), t, 0.09, 0.05, 'square'); if (k % 4 === 2) soplo(t, 0.04, 0.05, 'highpass', 6000); }
      else if (modo === 'cine') { /* pianola de cine mudo y el traqueteo del proyector */ if (m) { nota(m + 12, t, 0.16, 0.045, 'triangle'); nota(m + 12.08, t, 0.13, 0.02, 'square'); } if (k % 4 === 0) nota(b, t, 0.16, 0.09, 'triangle'); if (k % 4 === 2) [12, 16, 19].forEach(i => nota(b + i, t, 0.1, 0.03, 'triangle')); [0, 0.07, 0.14, 0.2].forEach(d => soplo(t + d, 0.02, 0.022, 'bandpass', 2600, 3)); }
      else { if (m && k % 2 === 0) nota(m + 12, t, 1.3, 0.03, 'sine'); if (k % 8 === 0) [0, 7, 16].forEach(i => nota(b + 12 + i, t, 1.8, 0.026, 'sine')); }
      n++; sig += 60 / 112 / 2;
    }
  }
  const F = {
    salta: () => nota(60, ya(), 0.14, 0.07, 'triangle', 72), cae: v => soplo(ya(), 0.09, Math.min(0.28, v * 0.014), 'lowpass', 420), paso: () => soplo(ya(), 0.03, 0.03, 'bandpass', 900, 2), techo: () => soplo(ya(), 0.05, 0.12, 'lowpass', 900),
    lapiz: () => { const t = ya(); [0, 0.07, 0.14, 0.2].forEach((d, i) => soplo(t + d, 0.07, 0.16, 'bandpass', 2400 + i * 500, 1.5)); }, pixel: () => { const t = ya(); [60, 67, 72, 79, 84].forEach((m, i) => nota(m, t + i * 0.035, 0.07, 0.06, 'square')); }, plano: () => { const t = ya(); soplo(t, 0.4, 0.12, 'bandpass', 500, 5, 5200); nota(76, t + 0.05, 0.6, 0.05, 'sine'); },
    cine: () => { const t = ya(); for (let i = 0; i < 9; i++) soplo(t + i * 0.05 - i * i * 0.0018, 0.03, 0.2, 'bandpass', 1800 + i * 90, 3); nota(48, t, 0.4, 0.06, 'triangle', 60); },
    empuja: () => { soplo(ya(), 0.12, 0.3, 'lowpass', 500); nota(50, ya(), 0.12, 0.1, 'triangle'); }, golpe: () => { const t = ya(); soplo(t, 0.3, 0.7, 'lowpass', 300); nota(36, t, 0.3, 0.25, 'triangle', 28); }, ficha: i => { soplo(ya(), 0.08, 0.35, 'bandpass', 900 + i * 60, 2); nota(55 + i * 2, ya(), 0.2, 0.09, 'triangle'); },
    abre: () => { const t = ya(); soplo(t, 0.5, 0.18, 'lowpass', 700); [60, 64, 67, 72].forEach((m, i) => nota(m, t + i * 0.07, 0.4, 0.08, 'triangle')); }, hunde: () => { nota(52, ya(), 0.1, 0.12, 'square', 57); }, suelta: () => nota(50, ya(), 0.1, 0.07, 'square', 45), bulto: () => soplo(ya(), 0.15, 0.3, 'lowpass', 300), prende: () => { const t = ya(); soplo(t, 0.8, 0.2, 'bandpass', 300, 4, 4200); nota(48, t, 1, 0.1, 'sine', 72); },
    guarda: () => { const t = ya(); nota(72, t, 0.08, 0.08, 'square'); nota(79, t + 0.08, 0.16, 0.08, 'square'); }, carga: () => { const t = ya(); [84, 79, 76, 72, 67].forEach((m, i) => nota(m, t + i * 0.045, 0.08, 0.07, 'square')); }, corta: () => { const t = ya(); soplo(t, 0.07, 0.3, 'highpass', 3500); soplo(t + 0.12, 0.07, 0.35, 'highpass', 4200); }, pega: () => { soplo(ya(), 0.12, 0.4, 'lowpass', 900); nota(67, ya(), 0.2, 0.1, 'triangle', 72); },
    no: () => { const t = ya(); nota(44, t, 0.09, 0.12, 'square'); nota(43, t + 0.1, 0.12, 0.12, 'square'); }, pieza: () => { const t = ya(); [67, 71, 74, 79, 83].forEach((m, i) => nota(m, t + i * 0.08, 0.5, 0.09, 'triangle')); }, tecnica: () => { const t = ya(); [55, 62, 67, 71, 74, 79].forEach((m, i) => nota(m, t + i * 0.09, 0.7, 0.09, 'triangle')); },
    vuelve: () => { const t = ya(); [2000, 2600, 1800, 3000].forEach((f, i) => soplo(t + i * 0.08, 0.08, 0.15, 'bandpass', f, 1.5)); }, doblez: i => { soplo(ya(), 0.14, 0.4, 'bandpass', 700 + i * 180, 1.2); nota(67 + [0, 4, 7, 12, 16][i], ya(), 0.5, 0.09, 'triangle'); }, fin: () => { const t = ya(); [67, 71, 74, 79, 78, 79, 83].forEach((m, i) => nota(m, t + i * 0.13, 0.8, 0.1, 'triangle')); },
  };
  return {
    arranca() { if (ac) { ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); sal = ac.createGain(); sal.gain.value = mudo ? 0 : 1; const c = ac.createDynamicsCompressor(); sal.connect(c); c.connect(ac.destination); ru = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = ru.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; setInterval(musica, 45); },
    toca(q, a) { if (ac && ac.state === 'running') F[q](a); }, tecnica(m) { modo = m; }, pausa(x) { if (ac) x ? ac.suspend() : ac.resume(); },
    mudo(x) { if (x != null) { mudo = x; localStorage.setItem('taller-mudo', x ? '1' : '0'); if (sal) sal.gain.value = x ? 0 : 1; } return mudo; },
  };
}
