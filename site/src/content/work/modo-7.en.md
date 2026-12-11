---
slug: modo-7
lang: en
order: 4.5
title: Emulators and games in the browser, from C to WebAssembly
project: Modo 7
headline: "A path from the basics to the complex: from a WebAssembly «hello» to running whole games in a tab. Each piece is C code that compiles with one command and plays right there. Twelve playable pieces, from Pixel Pong to DOOM and Quake."
domain: "Own project · Emulation and WebAssembly"
cardLine: "Browser emulators · C to WebAssembly"
role: "Sole author · pieces, ports, emulators and site"
period: "December 2026 – present"
featured: false
links:
  - label: Play the pieces
    href: https://modo-7.pages.dev
  - label: Sibling project · Super 8
    href: https://super-8.pages.dev
summary:
  - k: The question
    v: "How do games actually run? Understand it by building, from a WebAssembly hello to a full emulator."
  - k: The rule
    v: "The code is the source of truth; the .wasm is the artifact. Only original or free content: never ROMs or commercial game data."
  - k: Where it goes
    v: "Twelve playable pieces in three phases: fundamentals, emulation (CHIP-8, RetroArch, PS2, a whole PC) and real ports of DOOM and Quake."
metrics:
  - value: "12"
    label: "playable pieces on the site"
  - value: "C → WASM"
    label: "all compiled to WebAssembly"
  - value: "DOOM · Quake"
    label: "real engines ported"
media:
  image: /img/casos/modo-7/home.webp
  alt: "Modo 7 cover: «Games in the browser, piece by piece», with the CLANG · EMSCRIPTEN · SDL2 · WebAudio · WebGL2 stack"
points:
  - "**From a WASM hello to a full emulator:** a new technique in every piece, always playable on the page."
  - "**Real emulation:** a CHIP-8 interpreter written in C, libretro cores, PlayStation 2 with Play! compiled by me, and a whole PC with v86."
  - "**Ports of real engines:** DOOM (doomgeneric) and threaded Quake (SharedArrayBuffer), both compared frame by frame against the native build."
gallery:
  - src: /img/casos/modo-7/consola.webp
    alt: "Modo 7 console mode: Hola WASM, Pixel Pong, Esquiva, CHIP-8 and RetroArch cartridges with their screens running"
    caption: Console mode · the cartridges
moreLabel: "See the detail: the three phases, piece by piece"
stack:
  - C
  - WebAssembly
  - Emscripten · clang
  - SDL2
  - WebGL2 · Web Audio
  - Cloudflare Workers
tags:
  - wasm
  - emulation
  - games
---

Modo 7 is a learning path done backwards: instead of using a ready-made engine, each piece is C code that compiles to WebAssembly with one command and plays on the site. The repository keeps the code; the `.wasm` is the artifact, regenerated on build. Only original or free content: never ROMs, ISOs or commercial game data. The site has two modes: **page**, with each piece's card, and **console**, where the pieces are cartridges picked with arrows, a gamepad or touch.

## Phase 1 · Fundamentals

The first steps teach how WebAssembly works underneath: a «hello» going from C to `.wasm` with clang alone and with Emscripten, a Pixel Pong with the framebuffer in linear memory and a 60 Hz loop, and a real SDL2 port — the same C runs on the Mac and on the web, with IndexedDB saves.

## Phase 2 · Emulation

This is where it gets interesting: a full **CHIP-8 interpreter** in C (fetch, decode and execute, with a live debugger); **RetroArch in one page** with libretro cores served from the site and pinned by checksum; 3D consoles driven without their own UI; and a **PlayStation 2** with Play! compiled by me from its source (MIPS-to-WebAssembly JIT, disc read by sectors, memory cards in IndexedDB). The phase closes by emulating a **whole PC** with v86 (x86 to WebAssembly) running FreeDOS and Linux.

## Phase 3 · Ports of real engines

Porting real engines to WebAssembly: **DOOM** from the Chocolate Doom code, with my own platform layer (virtual clock, keys, 8-bit palette, DMX sound via Web Audio) and a test comparing the native build against the wasm frame by frame; and **threaded Quake** with real threads in the browser (SharedArrayBuffer, a pthread pulling data out of the original installer, sound through an AudioWorklet, WebGL2 and COOP/COEP headers across the site). There is also an online DOOM with lockstep multiplayer over my own Cloudflare Workers relay.

## What I learned along the way

That understanding how a game runs comes from building it, not reading about it: each emulator forces you to look at the real machine underneath. That the «only original or free content» discipline is not a limit but part of the design — each piece ships its own CC0 or GPL games. And that a reproducible artifact (the code rules, the `.wasm` regenerates) lets the whole site be rebuilt with one command.
