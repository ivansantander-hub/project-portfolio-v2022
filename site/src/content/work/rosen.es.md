---
slug: rosen
lang: es
order: 4.4
title: IA que corre entera en tu navegador, sin servidor
project: rosen
headline: "Una familia de apps de IA que se ejecutan 100% en tu dispositivo con WebGPU: transcribir, buscar por significado, resumir o chatear sin que los datos salgan de la pestaña. Sin servidor, sin cuenta, sin nube en medio."
domain: "Proyecto propio · IA en el navegador (WebGPU)"
cardLine: "IA on-device · privada y offline, en el navegador"
role: "Autor único · marca, apps y sitio"
period: "Diciembre 2026 – presente"
featured: false
links:
  - label: Abrir rosen
    href: https://rosenblatt.pages.dev
  - label: Proyecto hermano · Modo 7
    href: https://modo-7.pages.dev
summary:
  - k: La pregunta
    v: "¿Y si la IA corriera entera en tu máquina, sin enviar nada a la nube? Hoy ya se puede para tareas acotadas."
  - k: La regla
    v: "Todo on-device vía WebGPU; sin servidor ni cuenta, los datos nunca salen de la pestaña, con fallback a WASM. Cada app elige un caso donde un modelo pequeño ya brilla."
  - k: Dónde va
    v: "Una marca-paraguas con apps de una sola función: Voz (Whisper), Buscar (embeddings), Notas (resumen) y Charla (Llama 3.2 1B)."
metrics:
  - value: "4"
    label: "apps de una función"
  - value: "0 KB"
    label: "datos que salen de tu equipo"
  - value: "WebGPU"
    label: "inferencia 100% local"
media:
  image: /img/casos/rosen/home.webp
  alt: "Portada de rosen: «AI that runs entirely in your browser», en estilo HUD monoespaciado con el perceptrón de 1958 y el índice de apps"
points:
  - "**El modelo vive en tu dispositivo:** la inferencia ocurre con WebGPU (Transformers.js / WebLLM). Nada se sube; funciona offline una vez cacheado el modelo."
  - "**Apps de una función, modelo pequeño:** transcripción con Whisper, búsqueda semántica con embeddings, resumen con distilbart y chat con Llama 3.2 1B."
  - "**Con fondo propio:** nombrada por Frank Rosenblatt y el perceptrón (1958), la primera red neuronal — la misma historia del cómputo que deja lo remoto y se vuelve tuyo."
stack:
  - Transformers.js
  - WebLLM
  - WebGPU · ONNX
  - Whisper · embeddings
  - Vanilla · sin build
  - Cloudflare Pages
tags:
  - ia
  - webgpu
  - on-device
  - privacidad
---

rosen es una familia de herramientas de IA que se ejecutan por completo en el navegador: el modelo se descarga una vez, se cachea y corre en tu dispositivo con WebGPU. No hay servidor, no hay cuenta y los datos nunca salen de la pestaña. El principio es simple — privado por construcción, offline una vez cargado — y el truco de producto es elegir casos donde un modelo pequeño (de decenas a unos cientos de MB) ya rinde.

## El principio: on-device

La inferencia ocurre en el cliente con WebGPU, usando Transformers.js para voz, visión y embeddings, y WebLLM para chat. Cuando no hay WebGPU, se cae a WASM. El sitio avisa de la descarga la primera vez y después arranca rápido, incluso con la red apagada.

## Las apps

Cada app hace una sola cosa: **Voz** transcribe un audio con Whisper; **Buscar** encuentra tus notas por significado con embeddings; **Notas** resume un texto largo con distilbart; y **Charla** es un asistente con Llama 3.2 1B y memoria solo en la pestaña. Todas comparten una identidad de instrumento técnico: fondo claro, tipografía monoespaciada, un HUD discreto y el perceptrón de 1958 como sello.

## El nombre

Por Frank Rosenblatt, que construyó el perceptrón en 1958 — la primera red neuronal, una máquina que aprendía sola. Es la raíz de todo esto y, de paso, la misma historia que cuenta el proyecto: el cómputo que deja las máquinas remotas y se vuelve tuyo, ahora dentro de una pestaña.
