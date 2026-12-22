---
slug: padlab
lang: es
order: 4.6
title: Un laboratorio para el control de juego, del diagnóstico a manejar la Mac
project: PadLab
headline: "Una app nativa para Mac, en Rust, que mide lo que un probador web no puede —valores crudos de los sticks, drift, resolución y la tasa real de entrada— y que convierte el control en el mando de la Mac: teclas y mouse para Claude Code y Orca, un selector para cambiar, abrir y cerrar apps, y la voz de Claude con un botón."
domain: "Proyecto propio · App nativa para macOS · código abierto"
cardLine: "Diagnóstico de gamepads · Rust · egui · modo mando"
role: "Autor único · ingeniería, diseño de la app y del ícono"
period: "Diciembre 2026 – presente"
featured: false
summary:
  - k: El problema
    v: "Un control clon de Xbox 360 aparecía conectado en la Mac pero no mandaba nada. Ningún probador decía por qué."
  - k: La respuesta
    v: "Un comando USB de 20 bytes lo despierta. Alrededor nació un laboratorio para medir el control de verdad y usarlo como teclado."
  - k: Qué mide
    v: "Botones, borde de cada stick en 72 sectores, forma de salida, drift, resolución, recorrido de gatillos y Hz reales frente a los declarados por USB."
metrics:
  - value: "250 Hz"
    label: "tasa que declara el control por USB, leída con libusb"
  - value: "8 bits"
    label: "resolución medida de los sticks del clon (256 pasos)"
  - value: "2"
    label: "idiomas de la interfaz, español e inglés, con pruebas que los mantienen al día"
media:
  image: /img/casos/padlab/home.webp
  alt: "PadLab en vivo: un control dibujado en vector con los botones probados en verde, la prueba de 17 botones, los gatillos y el flujo de eventos"
points:
  - "**Despertar un clon mudo:** el driver de Apple reconoce el control pero nunca le manda el comando de inicio que Linux sí envía; PadLab lo manda al conectarlo, con un servicio de inicio de sesión."
  - "**Precisión desde datos crudos:** sin zona muerta ni filtro de temblor, para que el drift no se esconda; el borde se mide en 72 sectores y una salida cuadrada se informa como forma, no como falla."
  - "**Modo mando:** los botones se vuelven teclas para Claude Code (Enter, Esc, voz, modos), el stick mueve el mouse, LT abre una segunda capa y el control vibra para confirmar."
  - "**Selector con LB:** cambia entre apps, ventanas, pestañas del navegador y terminales de Orca; abre apps cerradas saltando por letra y cierra lo que sobra con doble X."
  - "**Claude te avisa:** el control vibra cuando Claude Code termina o te necesita, y el selector marca la terminal exacta que te espera."
gallery:
  - src: /img/casos/padlab/precision.webp
    alt: "Pestaña Precisión: borde alcanzado por cada stick, drift, zona muerta sugerida, resolución y tasa de entrada"
    caption: Precisión · borde, drift, resolución y Hz
  - src: /img/casos/padlab/diagnostico.webp
    alt: "Diagnóstico guiado: el botón que falta brilla sobre el control, con los pasos a la izquierda"
    caption: Diagnóstico guiado · paso a paso, con informe exportable
  - src: /img/casos/padlab/mando.webp
    alt: "Pestaña Mando: perfil Claude Code + Orca con el mapa de botones en dos capas"
    caption: Modo mando · el control como teclado y mouse
  - src: /img/casos/padlab/switcher.webp
    alt: "Selector de PadLab: la cuadrícula de letras para saltar a una app que no está abierta"
    caption: Selector · abrir cualquier app saltando por letra
links:
  - label: "Código en GitHub"
    href: https://github.com/ivansantander-hub/padlab
moreLabel: "Ver el detalle: del control mudo al modo mando"
stack:
  - Rust
  - egui · eframe
  - gilrs
  - libusb · IOKit
  - Core Haptics · enigo
tags:
  - rust
  - hardware
  - herramienta
---

PadLab empezó con un control barato que no funcionaba. La Mac lo reconocía como un control de Xbox 360 —le daba energía y le cargaba el driver—, pero al presionar los botones no llegaba nada, ni siquiera en la señal USB cruda. La respuesta estaba en el driver de Linux: algunos clones esperan un comando USB de 20 bytes antes de empezar a reportar. El driver de Apple no lo envía; PadLab sí, cada vez que lo conectas.

## Medir con datos reales

Los probadores web leen el control a través del navegador, con zona muerta y filtros ya aplicados, y no pueden saber cada cuánto llegan los reportes. PadLab lee los valores crudos: el drift en reposo no se esconde, la resolución sale del paso más pequeño que da el stick y la tasa de entrada se compara con la que el control declara por USB. El borde de cada stick se mide en 72 sectores; una salida cuadrada —normal en muchos clones— se informa como forma, no como defecto, y solo se marca una falla si hay un ángulo donde el stick no llega al tope.

## Diagnóstico guiado

Un recorrido de seis pasos —botones, gatillos, sticks, reposo, vibración y resultado— con el siguiente botón brillando sobre el control dibujado, un puntaje de salud que solo cuenta lo ya medido y un informe en Markdown que se exporta con una tecla.

## El control como teclado

El modo mando corre en su propio hilo, así que funciona con otra app al frente. El perfil para Claude Code y Orca manda Enter, Esc, las flechas, Shift+Tab y la voz de Claude: con Y simula mantener Espacio con la repetición de tecla, que es como Claude detecta que lo estás presionando, y el control vibra una vez al empezar y dos al parar. Una firma con requisito fijo hace que el permiso de Accesibilidad de macOS sobreviva a cada reinstalación.

## Cambiar de app sin soltar el control

Manteniendo LB aparece un selector con las apps abiertas ordenadas por uso (la anterior queda seleccionada, como ⌘Tab), y dentro de cada una sus ventanas, las pestañas del navegador o las terminales de Orca. Debajo están las apps que no están abiertas: primero las que usas y luego todas de la A a la Z, con una cuadrícula de letras para saltar. Doble X cierra una app, una ventana o una pestaña, y el modo salto (R3) mueve el cursor de un botón al siguiente con la cruceta.

## Cuánto usas cada cosa

La pestaña Uso mide, solo con conteos y segundos, cuánto del día pasa por el teclado, el trackpad, el mouse, el control y la voz, cuántas veces cambias la mano entre teclado y puntero, y cuánto tiempo ahorra el control según el modelo Keystroke-Level. La interfaz está en español e inglés y el código es abierto.
