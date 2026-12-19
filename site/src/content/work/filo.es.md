---
slug: filo
lang: es
order: 10.6
title: Una navaja suiza en la barra de menú de la Mac
project: Filo
headline: "Interruptores de un clic en la barra de menú: mantener la Mac despierta, seguir encendida con la tapa cerrada, mantener la presencia en apps de chat y convertir cualquier comando de terminal en un interruptor propio."
domain: "Proyecto propio · App de barra de menú para macOS"
cardLine: "Utilidades de barra de menú · Tauri · Rust"
role: "Autor único · diseño e ingeniería"
period: "Diciembre 2026"
featured: false
links:
  - label: Descargar para Mac
    href: https://github.com/ivansantander-hub/filo/releases/latest
  - label: Código
    href: https://github.com/ivansantander-hub/filo
summary:
  - k: El problema
    v: "Las utilidades del día a día (no dormir, tapa cerrada, comandos sueltos) vivían repartidas en apps y terminales."
  - k: La idea
    v: "Un solo ícono en la barra de menú con un interruptor por utilidad, cada uno con su cronómetro."
  - k: Lo extensible
    v: "«Añadir» convierte cualquier comando de terminal en un interruptor más, sin código."
media:
  image: /img/casos/filo/panel.webp
  alt: "El panel de Filo bajo su ícono de navaja en la barra de menú: Despierta y Teams activo encendidos con su tiempo, Tapa cerrada y un comando propio apagados"
points:
  - "**Interruptores con cronómetro:** cada utilidad encendida muestra cuánto lleva; un clic la apaga."
  - "**Lo que hay por debajo, a la vista:** `caffeinate` para no dormir, `pmset` para la tapa cerrada (con la contraseña de administrador) y un evento de mouse mínimo para la presencia."
  - "**Comandos propios:** cualquier comando de terminal se vuelve un interruptor; clic derecho para quitarlo."
stack:
  - Tauri 2
  - Rust
  - JavaScript · CSS
  - macOS
tags:
  - macos
  - herramienta
  - tauri
---

Filo nace de tener abiertas varias utilidades pequeñas para lo mismo: una para que la Mac no se duerma, otra para que siga encendida con la tapa cerrada y un puñado de comandos en la terminal. Ahora viven en un solo ícono —una navaja— en la barra de menú, sin ícono en el Dock.

## Cómo funciona

Cada interruptor es una utilidad del sistema con la mínima capa encima: **Despierta** usa `caffeinate`, **Tapa cerrada** usa `pmset` y pide la contraseña de administrador, y **Teams activo** mueve el cursor un píxel tras dos minutos sin actividad y lo devuelve, para que el estado no pase a «Ausente». El panel muestra el tiempo que lleva encendido cada uno y avisa si otra app ya mantiene la Mac despierta.

## Hecho para crecer

El botón **Añadir** convierte cualquier comando de terminal en un interruptor propio, que se guarda junto a los demás. La app es Tauri con Rust por debajo y se instala desde un `.dmg`.
