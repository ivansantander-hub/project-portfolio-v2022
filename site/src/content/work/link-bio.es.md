---
slug: link-bio
lang: es
order: 6.5
title: El link de la bio, con buscador y preguntas de la audiencia
project: Link-bio
headline: "El enlace de la bio de Instagram: mis tres proyectos de video, un buscador tolerante a erratas sobre las fuentes de cada video, preguntas que el público propone y vota, y un formulario privado para marcas. En producción sobre Cloudflare."
domain: "Proyecto propio · Producto web"
cardLine: "Link-in-bio con buscador y votos · Cloudflare"
role: "Autor único · diseño, API y despliegue"
period: "Noviembre 2026 – presente"
featured: false
links:
  - label: Ver el sitio
    href: https://link-bio-3nn.pages.dev
summary:
  - k: El problema
    v: "Un «link in bio» que no fuera solo botones: que la audiencia pudiera buscar las fuentes de un video y dejar preguntas."
  - k: La decisión
    v: "Astro estático + Cloudflare Pages Functions con D1; un /admin que es la bandeja del dueño."
  - k: En qué terminó
    v: "En producción: hero, los tres proyectos y tres hojas — buscador de fuentes, preguntas con votos y formulario de marcas."
metrics:
  - value: "3"
    label: "proyectos de video enlazados"
  - value: "D1 · Functions"
    label: "API serverless en Cloudflare"
  - value: "live"
    label: "en producción"
media:
  image: /img/casos/link-bio/home.webp
  alt: "Portada del link-bio de Iván Santander: avatar y accesos a Tony Mercury (Instagram) y Kalvin (YouTube)"
points:
  - "**Más que botones:** buscador tolerante a erratas sobre las fuentes de cada video publicado."
  - "**La audiencia participa:** preguntas que los visitantes proponen y votan, y un formulario privado para marcas."
  - "**Serverless de punta a punta:** Astro estático servido por Cloudflare Pages, API en Pages Functions con base de datos D1, y un `/admin` como bandeja del dueño."
stack:
  - Astro
  - Cloudflare Pages
  - Pages Functions
  - D1
  - TypeScript
tags:
  - producto
  - cloudflare
  - serverless
---

Link-bio es el enlace de la bio de Instagram, pero convertido en un pequeño producto. Reúne los tres proyectos de video (Tony Mercury, Kalvin y Kinema Studio) y añade tres cosas que un árbol de enlaces normal no tiene: un buscador sobre las fuentes de cada video, un espacio de preguntas con votos y un canal privado para marcas.

## Qué hace

**Buscador de fuentes.** Cada video publicado tiene sus fuentes indexadas; el buscador es tolerante a erratas, así que encuentra el dato aunque se escriba mal. **Preguntas con votos.** Los visitantes proponen preguntas y votan las de otros, para orientar el siguiente contenido. **Formulario de marcas.** Un canal privado de contacto para colaboraciones, separado del resto.

## Cómo está hecho

El sitio es estático con Astro y lo sirve Cloudflare Pages. La parte viva —búsqueda, votos y formulario— corre en Pages Functions con una base de datos D1, sin servidor propio. El panel `/admin` es la bandeja del dueño: ahí llegan las preguntas y los mensajes de marcas. Todo el proyecto sigue reglas estrictas de dependencias (pnpm, versiones fijadas, nada publicado hace menos de dos semanas).
