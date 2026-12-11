---
slug: modo-7
lang: es
order: 4.5
title: Emuladores y juegos en el navegador, de C a WebAssembly
project: Modo 7
headline: "Una ruta de lo básico a lo complejo: de un «hola» en WebAssembly a correr juegos enteros en una pestaña. Cada pieza es código en C que se compila con un comando y se juega ahí mismo. Doce piezas jugables, de Pixel Pong a DOOM y Quake."
domain: "Proyecto propio · Emulación y WebAssembly"
cardLine: "Emuladores en el navegador · C a WebAssembly"
role: "Autor único · piezas, ports, emuladores y sitio"
period: "Diciembre 2026 – presente"
featured: false
links:
  - label: Jugar las piezas
    href: https://modo-7.pages.dev
  - label: Proyecto hermano · Super 8
    href: https://super-8.pages.dev
summary:
  - k: La pregunta
    v: "¿Cómo corren de verdad los juegos? Entenderlo construyendo, de un hola en WebAssembly a un emulador completo."
  - k: La regla
    v: "El código es la fuente de verdad; el .wasm es el artefacto. Solo contenido propio o libre: nunca ROMs ni datos de juegos comerciales."
  - k: Dónde va
    v: "Doce piezas jugables en tres fases: fundamentos, emulación (CHIP-8, RetroArch, PS2, un PC entero) y ports reales de DOOM y Quake."
metrics:
  - value: "12"
    label: "piezas jugables en el sitio"
  - value: "C → WASM"
    label: "todo compilado a WebAssembly"
  - value: "DOOM · Quake"
    label: "motores reales portados"
media:
  image: /img/casos/modo-7/home.webp
  alt: "Portada de Modo 7: «Juegos en el navegador, pieza por pieza», con el stack CLANG · EMSCRIPTEN · SDL2 · WebAudio · WebGL2"
points:
  - "**De un hola en WASM a un emulador completo:** una técnica nueva en cada pieza, siempre jugable en la página."
  - "**Emulación de verdad:** un intérprete CHIP-8 escrito en C, núcleos de libretro, PlayStation 2 con Play! compilado por mí, y un PC entero con v86."
  - "**Ports de motores reales:** DOOM (doomgeneric) y Quake con hilos (SharedArrayBuffer), ambos comparados cuadro a cuadro contra el build nativo."
gallery:
  - src: /img/casos/modo-7/consola.webp
    alt: "Modo consola de Modo 7: cartuchos de Hola WASM, Pixel Pong, Esquiva, CHIP-8 y RetroArch con sus pantallas corriendo"
    caption: Modo consola · los cartuchos
moreLabel: "Ver el detalle: las tres fases, pieza por pieza"
stack:
  - C
  - WebAssembly
  - Emscripten · clang
  - SDL2
  - WebGL2 · Web Audio
  - Cloudflare Workers
tags:
  - wasm
  - emulación
  - juegos
---

Modo 7 es una ruta de aprendizaje al revés: en lugar de usar un motor hecho, cada pieza es código en C que se compila a WebAssembly con un comando y se juega en el sitio. El repositorio guarda el código; el `.wasm` es el artefacto, que se regenera. Solo contenido propio o libre: nunca ROMs, ISOs ni datos de juegos comerciales. El sitio tiene dos modos: **página**, con la ficha de cada pieza, y **consola**, donde las piezas son cartuchos que se eligen con flechas, control o toque.

## Fase 1 · Fundamentos

Los primeros escalones enseñan cómo funciona WebAssembly por dentro: un «hola» que va de C a `.wasm` con clang solo y con Emscripten, un Pixel Pong con el framebuffer en la memoria lineal y bucle a 60 Hz, y un port real con SDL2 — el mismo C corre en el Mac y en la web, con guardado en IndexedDB.

## Fase 2 · Emulación

Aquí empieza lo interesante: un **intérprete de CHIP-8** completo en C (buscar, decodificar y ejecutar, con depurador en vivo); **RetroArch en una página** con núcleos de libretro servidos desde el sitio y fijados por checksum; consolas 3D manejadas sin su interfaz; y una **PlayStation 2** con Play! compilado por mí desde su código (JIT de MIPS a WebAssembly, disco leído por sectores, tarjetas de memoria en IndexedDB). La fase cierra emulando un **PC entero** con v86 (x86 a WebAssembly) con FreeDOS y Linux.

## Fase 3 · Ports de motores reales

Portar motores de verdad a WebAssembly: **DOOM** desde el código de Chocolate Doom, con una capa de plataforma propia (reloj virtual, teclas, paleta de 8 bits, sonido DMX con Web Audio) y una prueba que compara el build nativo con el wasm cuadro por cuadro; y **Quake con hilos** reales en el navegador (SharedArrayBuffer, un pthread que saca los datos del instalador original, sonido por AudioWorklet, WebGL2 y las cabeceras COOP/COEP en todo el sitio). Hay además un DOOM en línea con multijugador en lockstep sobre un relé propio en Cloudflare Workers.

## Lo aprendido por el camino

Que entender cómo corre un juego se logra construyéndolo, no leyéndolo: cada emulador obliga a mirar la máquina real debajo. Que la disciplina de «solo contenido propio o libre» no es un límite sino parte del diseño — cada pieza trae sus propios juegos CC0 o GPL. Y que un artefacto reproducible (el código manda, el `.wasm` se regenera) hace que todo el sitio se pueda reconstruir con un comando.
