---
slug: pentimento
lang: es
order: 11.5
title: Una herramienta para leer señales en los datos abiertos de contratación
project: Pentimento
headline: "Una plataforma que consulta los datos abiertos del SECOP y mide las señales de riesgo de un contratista frente a su línea base, con un método explícito y sus límites por escrito. El dato y su fuente oficial siempre quedan a la vista."
domain: "Proyecto propio · Datos abiertos y verificación"
cardLine: "Señales de riesgo sobre datos abiertos del SECOP"
role: "Autor único · herramienta, datos y método"
period: "Diciembre 2026 – presente"
featured: false
links:
  - label: Ver el sitio
    href: https://pentimento.pages.dev
summary:
  - k: La idea
    v: "Leer la contratación pública como capas: lo que se tapó y vuelve a asomar. El nombre viene de la pintura."
  - k: La herramienta
    v: "Consulta un contratista por NIT en los datos abiertos del SECOP y compara sus señales con una línea base."
  - k: El método
    v: "Cada afirmación lleva su evidencia y su fuente oficial; los límites de lo que se puede concluir quedan por escrito."
metrics:
  - value: "SECOP"
    label: "datos abiertos como fuente"
  - value: "por NIT"
    label: "consulta de un contratista"
  - value: "método"
    label: "con límites explícitos"
media:
  image: /img/casos/pentimento/home.webp
  alt: "Portada de Pentimento: la metáfora de las capas de pintura, «nada de lo que pintas encima se pierde»"
points:
  - "**Señales, no veredictos automáticos:** la herramienta mide indicadores de riesgo de un contratista frente a su línea base; la lectura la hace una persona."
  - "**Evidencia con fuente:** cada dato se guarda con su captura y su enlace al origen oficial, para que cualquiera lo verifique."
  - "**Método con límites por escrito:** una sección explica cómo se investiga y qué fronteras no se cruzan."
stack:
  - TypeScript
  - Astro
  - Datos abiertos (SECOP)
  - Playwright
tags:
  - datos
  - verificación
  - astro
---

Pentimento toma su nombre de la pintura: un *pentimento* es el rastro de lo que el artista tapó y que, con el tiempo, vuelve a asomar. El proyecto aplica esa idea a los datos abiertos de contratación pública: una herramienta para leer, capa por capa, lo que los números dejan ver.

## La herramienta

Dada la identificación de un contratista (su NIT), la herramienta consulta los datos abiertos del SECOP y mide un conjunto de señales de riesgo frente a una línea base. El resultado no es una acusación: son indicadores que una persona interpreta. Cada dato se guarda con una captura y su enlace a la fuente oficial, de modo que todo sea rastreable y verificable.

## El método y sus límites

Una parte central del proyecto es el método: cómo se investiga, qué cuenta como comprobado, qué es apenas un indicio y qué se descarta, y —sobre todo— qué fronteras no se cruzan. Es un ejercicio técnico de datos abiertos y verificación, pensado con cuidado por lo delicado del tema; por eso los límites están escritos antes que los hallazgos.

*(En este portafolio describo la herramienta, los datos y el método. Los expedientes concretos viven en el proyecto, no aquí.)*
