---
slug: shellkit
lang: es
order: 10.5
title: Pantallas de datos completas desde una sola entrada de registro
project: shellkit
headline: "Un toolkit que sirve pantallas de datos completas —grid, filtros, orden y paginación en el servidor, formulario de alta y edición generado, paneles de fila— para cualquier modelo del esquema, con una sola entrada en un registro. Sobre cualquier base de datos, con Prisma o Drizzle."
domain: "Proyecto propio · Librería / developer tooling"
cardLine: "Pantallas de datos declarativas · Prisma · Drizzle"
role: "Autor único · diseño de la API y la librería"
period: "Diciembre 2026 – presente"
featured: false
links:
  - label: Licencia MIT
    href: https://opensource.org/license/mit
summary:
  - k: El problema
    v: "Cada pantalla de datos (grid, filtros, formulario) se reescribe por modelo: mucho código repetido y frágil."
  - k: La idea
    v: "Declaras qué se puede servir; el toolkit da la pantalla entera. Sin resolver, hook, página ni formulario por modelo."
  - k: Qué soporta
    v: "SQLite, Postgres y MySQL, con Prisma 7 o Drizzle; filtrado, orden y paginación en el servidor."
media:
  image: /img/casos/shellkit/code.webp
  alt: "La API de shellkit: una entrada defineShell que declara el modelo y los campos permitidos, y genera la pantalla entera"
points:
  - "**Una entrada por pantalla:** declaras el modelo y los campos permitidos; obtienes grid, filtros, orden, paginación y formulario de alta/edición generados."
  - "**Agnóstico de base de datos y ORM:** la misma API sobre SQLite, Postgres o MySQL, con Prisma 7 o Drizzle."
  - "**Configuración en cascada:** los administradores ajustan columnas y vistas desde la propia pantalla, sin tocar código."
stack:
  - TypeScript
  - Prisma 7
  - Drizzle
  - SQLite · Postgres · MySQL
tags:
  - librería
  - tooling
  - datos
---

shellkit nace de una molestia repetida: en casi toda aplicación, cada pantalla de datos —una tabla con filtros, un tablero, un formulario de edición— se vuelve a escribir modelo por modelo, con el mismo código una y otra vez. shellkit lo convierte en una declaración.

## La idea

Un *shell* es una pantalla genérica (un grid, un tablero, cualquier vista que registres) que sirve cualquier modelo del esquema. Declaras **qué** se puede servir —el modelo, los campos permitidos, las columnas por defecto— y el toolkit entrega la pantalla completa: grid con filtrado, orden y paginación en el servidor, formulario de alta y edición generado, paneles de fila y una cascada de configuración que los administradores editan desde la propia pantalla. No hay resolver, hook, página ni formulario que escribir por modelo.

## Sobre qué corre

La misma API funciona sobre SQLite, Postgres y MySQL, con Prisma 7 o Drizzle como ORM. Es una librería MIT pensada para que una aplicación nueva tenga sus pantallas de administración sin construirlas a mano.
