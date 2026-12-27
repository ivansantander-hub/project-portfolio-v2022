// @ts-check
/** Fondos de escritorio dibujados en SVG, compartidos por los renderizadores de SO. */

export const BLISS = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2d6bbf"/>
      <stop offset="0.35" stop-color="#4a8ed6"/>
      <stop offset="0.68" stop-color="#8ec3e9"/>
      <stop offset="0.86" stop-color="#cfe7f5"/>
      <stop offset="1" stop-color="#eaf4fb"/>
    </linearGradient>
    <linearGradient id="hill" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0" stop-color="#a6d45a"/>
      <stop offset="0.28" stop-color="#7cb63f"/>
      <stop offset="0.62" stop-color="#4f8f25"/>
      <stop offset="1" stop-color="#2f6012"/>
    </linearGradient>
    <linearGradient id="crest" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7ef9c" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#d7ef9c" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fffdf2" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#fffdf2" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="11"/>
    </filter>
    <filter id="softer" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="20"/>
    </filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#sky)"/>
  <ellipse cx="560" cy="300" rx="520" ry="320" fill="url(#sun)"/>
  <!-- nubes: cúmulos difusos, bajos y horizontales -->
  <g fill="#ffffff" filter="url(#softer)" opacity="0.5">
    <ellipse cx="300" cy="250" rx="230" ry="46"/>
    <ellipse cx="1180" cy="190" rx="300" ry="52"/>
    <ellipse cx="820" cy="430" rx="260" ry="40"/>
  </g>
  <g fill="#ffffff" filter="url(#soft)">
    <g opacity="0.9"><ellipse cx="250" cy="235" rx="120" ry="40"/><ellipse cx="340" cy="220" rx="95" ry="52"/><ellipse cx="420" cy="245" rx="110" ry="36"/><ellipse cx="180" cy="250" rx="80" ry="30"/></g>
    <g opacity="0.82"><ellipse cx="1120" cy="175" rx="150" ry="44"/><ellipse cx="1240" cy="160" rx="110" ry="56"/><ellipse cx="1340" cy="185" rx="120" ry="38"/></g>
    <g opacity="0.7"><ellipse cx="760" cy="420" rx="120" ry="30"/><ellipse cx="860" cy="408" rx="95" ry="40"/><ellipse cx="940" cy="425" rx="90" ry="26"/></g>
    <g opacity="0.6"><ellipse cx="1430" cy="340" rx="120" ry="30"/><ellipse cx="1520" cy="330" rx="90" ry="38"/></g>
  </g>
  <!-- colina Bliss: cumbre amplia al centro-izquierda, bajando a la derecha -->
  <path d="M0,742 C 230,678 430,560 720,560 C 1010,560 1240,672 1600,712 L1600,1000 L0,1000 Z" fill="url(#hill)"/>
  <path d="M0,742 C 230,678 430,560 720,560 C 1010,560 1240,672 1600,712 L1600,740 C 1240,702 1010,592 720,592 C 430,592 230,708 0,772 Z" fill="url(#crest)"/>
</svg>
</div>`;

export const WIN7 = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="w7sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#071a33"/><stop offset="0.5" stop-color="#0a4a86"/><stop offset="1" stop-color="#0a2f5c"/>
    </linearGradient>
    <radialGradient id="w7glow" cx="0.5" cy="0.92" r="0.75">
      <stop offset="0" stop-color="#2aa6ff" stop-opacity="0.9"/><stop offset="0.5" stop-color="#1573cc" stop-opacity="0.35"/><stop offset="1" stop-color="#1573cc" stop-opacity="0"/>
    </radialGradient>
    <filter id="w7soft"><feGaussianBlur stdDeviation="24"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#w7sky)"/>
  <ellipse cx="800" cy="980" rx="900" ry="360" fill="url(#w7glow)"/>
  <g fill="none" stroke="#7fd0ff" stroke-opacity="0.5" filter="url(#w7soft)">
    <path d="M-50,760 C 420,560 980,900 1680,620" stroke-width="40"/>
    <path d="M-50,840 C 500,700 1050,980 1680,740" stroke-width="26" stroke-opacity="0.35"/>
  </g>
  <g fill="#bfe6ff" opacity="0.8">
    <circle cx="300" cy="300" r="2"/><circle cx="520" cy="200" r="1.6"/><circle cx="1180" cy="260" r="2"/><circle cx="1360" cy="180" r="1.5"/><circle cx="900" cy="150" r="1.6"/>
  </g>
</svg>
</div>`;

export const VISTA = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#01040a"/><stop offset="0.55" stop-color="#042033"/><stop offset="1" stop-color="#021018"/>
    </linearGradient>
    <linearGradient id="vaur" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#1fd6c0" stop-opacity="0"/><stop offset="0.5" stop-color="#2fe0b0" stop-opacity="0.8"/><stop offset="1" stop-color="#2aa6ff" stop-opacity="0"/>
    </linearGradient>
    <filter id="vsoft"><feGaussianBlur stdDeviation="34"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#vsky)"/>
  <g filter="url(#vsoft)">
    <path d="M-80,560 C 360,380 820,700 1680,420" fill="none" stroke="url(#vaur)" stroke-width="70"/>
    <path d="M-80,660 C 420,520 920,820 1680,560" fill="none" stroke="url(#vaur)" stroke-width="44" stroke-opacity="0.7"/>
    <path d="M-80,470 C 300,360 760,560 1680,330" fill="none" stroke="#7fe8ff" stroke-opacity="0.25" stroke-width="30"/>
  </g>
  <g fill="#bfe6ff" opacity="0.7">
    <circle cx="260" cy="230" r="1.7"/><circle cx="520" cy="170" r="1.4"/><circle cx="1180" cy="210" r="1.7"/><circle cx="1380" cy="150" r="1.3"/><circle cx="880" cy="120" r="1.5"/>
  </g>
</svg>
</div>`;

export const WIN10 = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="w10sky" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#062d4e"/><stop offset="0.5" stop-color="#0a4e86"/><stop offset="1" stop-color="#021a33"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#w10sky)"/>
  <g fill="none" stroke="#2aa0e6" stroke-opacity="0.22" stroke-width="2">
    <path d="M-50,420 L 500,250 L 1050,470 L 1680,270"/>
    <path d="M-50,560 L 480,420 L 1120,640 L 1680,430"/>
    <path d="M-50,700 L 520,560 L 1080,790 L 1680,590"/>
  </g>
  <g fill="#0f6fb8" opacity="0.5">
    <polygon points="500,250 1050,470 480,420"/>
    <polygon points="1050,470 1680,270 1120,640"/>
    <polygon points="480,420 1120,640 520,560"/>
  </g>
  <g fill="#0a4e86" opacity="0.45">
    <polygon points="1050,470 1120,640 480,420"/>
    <polygon points="520,560 1080,790 480,420"/>
  </g>
</svg>
</div>`;

export const WIN11 = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="w11bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1a4a8f"/><stop offset="0.5" stop-color="#1f5fb0"/><stop offset="1" stop-color="#0e3a76"/>
    </linearGradient>
    <radialGradient id="w11glow" cx="0.5" cy="0.5" r="0.6">
      <stop offset="0" stop-color="#6fb8ff" stop-opacity="0.9"/><stop offset="0.5" stop-color="#2f7fd8" stop-opacity="0.4"/><stop offset="1" stop-color="#2f7fd8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="w11petal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#9fd4ff" stop-opacity="0.95"/><stop offset="1" stop-color="#2d74cc" stop-opacity="0.65"/>
    </linearGradient>
    <filter id="w11soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#w11bg)"/>
  <ellipse cx="800" cy="500" rx="760" ry="620" fill="url(#w11glow)"/>
  <g transform="translate(800,500)" filter="url(#w11soft)">
    <g fill="url(#w11petal)">
      <g><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
      <g transform="rotate(72)"><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
      <g transform="rotate(144)"><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
      <g transform="rotate(216)"><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
      <g transform="rotate(288)"><path d="M0,-30 C120,-150 260,-120 300,-10 C230,-40 110,-30 0,-30 Z"/></g>
    </g>
    <circle cx="0" cy="0" r="70" fill="#cfe8ff" opacity="0.85"/>
  </g>
</svg>
</div>`;

export const GNOME = `<div class="wall" aria-hidden="true">
<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gnsky" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="#241a46"/><stop offset="0.5" stop-color="#3a4a8a"/><stop offset="1" stop-color="#2a6a8f"/>
    </linearGradient>
    <radialGradient id="gnglow" cx="0.3" cy="0.25" r="0.9">
      <stop offset="0" stop-color="#8ab4ff" stop-opacity="0.55"/><stop offset="1" stop-color="#8ab4ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#gnsky)"/>
  <rect width="1600" height="1000" fill="url(#gnglow)"/>
  <g fill="none" stroke="#bcd0ff" stroke-opacity="0.18">
    <path d="M-50,720 C 420,560 980,860 1680,600" stroke-width="2"/>
    <path d="M-50,800 C 500,680 1050,940 1680,700" stroke-width="1.5"/>
  </g>
</svg>
</div>`;
