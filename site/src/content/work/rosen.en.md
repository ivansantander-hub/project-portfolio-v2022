---
slug: rosen
lang: en
order: 4.4
title: AI that runs entirely in your browser, with no server
project: rosen
headline: "A family of AI apps that run 100% on your device with WebGPU: transcribe, search by meaning, summarize or chat without any data leaving the tab. No server, no account, no cloud in between."
domain: "Personal project · In-browser AI (WebGPU)"
cardLine: "On-device AI · private and offline, in the browser"
role: "Sole author · brand, apps and site"
period: "December 2026 – present"
featured: false
links:
  - label: Open rosen
    href: https://rosenblatt.pages.dev
  - label: Sibling project · Modo 7
    href: https://modo-7.pages.dev
summary:
  - k: The question
    v: "What if AI ran entirely on your machine, sending nothing to the cloud? For focused tasks, that's already possible today."
  - k: The rule
    v: "Everything on-device via WebGPU; no server, no account, data never leaves the tab, with a WASM fallback. Each app picks a case where a small model already shines."
  - k: Where it goes
    v: "An umbrella brand of single-purpose apps: Voz (Whisper), Buscar (embeddings), Notas (summarization) and Charla (Llama 3.2 1B)."
metrics:
  - value: "4"
    label: "single-purpose apps"
  - value: "0 KB"
    label: "data that leaves your device"
  - value: "WebGPU"
    label: "100% local inference"
media:
  image: /img/casos/rosen/home.webp
  alt: "rosen cover: 'AI that runs entirely in your browser', in a monospaced HUD style with the 1958 perceptron and the app index"
points:
  - "**The model lives on your device:** inference runs with WebGPU (Transformers.js / WebLLM). Nothing is uploaded; it works offline once the model is cached."
  - "**Single-purpose apps, small models:** transcription with Whisper, semantic search with embeddings, summarization with distilbart, and chat with Llama 3.2 1B."
  - "**With a story of its own:** named after Frank Rosenblatt and the perceptron (1958), the first neural network — the same arc of computing leaving the remote and becoming yours."
stack:
  - Transformers.js
  - WebLLM
  - WebGPU · ONNX
  - Whisper · embeddings
  - Vanilla · no build
  - Cloudflare Pages
tags:
  - ai
  - webgpu
  - on-device
  - privacy
---

rosen is a family of AI tools that run entirely in the browser: the model is downloaded once, cached, and runs on your device with WebGPU. There is no server, no account, and no data ever leaves the tab. The principle is simple — private by construction, offline once loaded — and the product trick is to pick cases where a small model (tens to a few hundred MB) already does the job.

## The principle: on-device

Inference happens on the client with WebGPU, using Transformers.js for speech, vision and embeddings, and WebLLM for chat. When WebGPU is unavailable, it falls back to WASM. The site shows the download on first use, then starts fast afterwards — even with the network off.

## The apps

Each app does exactly one thing: **Voz** transcribes audio with Whisper; **Buscar** finds your notes by meaning with embeddings; **Notas** summarizes a long text with distilbart; and **Charla** is an assistant with Llama 3.2 1B and memory kept only in the tab. They share one technical-instrument identity: light background, monospaced type, a discreet HUD, and the 1958 perceptron as a seal.

## The name

After Frank Rosenblatt, who built the perceptron in 1958 — the first neural network, a machine that learned on its own. It is the root of all this and, fittingly, the same story the project tells: computing leaving remote machines to become yours, now inside a single tab.
