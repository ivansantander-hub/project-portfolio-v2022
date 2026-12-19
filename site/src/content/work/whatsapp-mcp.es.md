---
slug: whatsapp-mcp
lang: es
order: 4.65
title: WhatsApp dentro de Claude Code, con voz, video y mensajes programados
project: whatsapp-mcp
headline: "Un servidor MCP local que vincula WhatsApp como un dispositivo más y le da a Claude Code 29 herramientas: leer y buscar chats, escuchar y transcribir notas de voz en la Mac, ver videos como fotogramas, grabar y enviar tu voz, responder, reaccionar, programar mensajes y avisar cuando escribe quien importa."
domain: "Proyecto propio · Herramienta para Claude Code"
cardLine: "WhatsApp en Claude Code · MCP · Node · whisper.cpp"
role: "Autor único · ingeniería, diseño de las herramientas"
period: "Diciembre 2026 – presente"
featured: false
summary:
  - k: El problema
    v: "Una nota de voz y un video de mi mamá que no podía escuchar ni ver desde el computador: WhatsApp Web no los deja en ningún sitio que otra herramienta pueda leer."
  - k: La respuesta
    v: "Un servidor en la Mac, vinculado como dispositivo de WhatsApp, que guarda lo que llega, descarga los archivos y los entrega a Claude Code por MCP."
  - k: Qué hace
    v: "Lee, busca, transcribe y reproduce audios, describe videos, graba y envía notas de voz, responde, reacciona, edita, programa envíos y avisa con notificaciones de macOS."
metrics:
  - value: "29"
    label: "herramientas MCP, de leer un chat a programar una nota de voz"
  - value: "≈ 5 s"
    label: "para descargar y transcribir una nota de voz, en local y gratis"
  - value: "683"
    label: "nombres de la agenda del teléfono sincronizados, sin tocar los contactos de la Mac"
media:
  image: /img/casos/whatsapp-mcp/home.webp
  alt: "Claude Code con el servidor de WhatsApp: la lista de chats sin leer y una nota de voz sonando con su forma de onda y su transcripción (datos de ejemplo)"
points:
  - "**Una sola conexión para todo:** un servicio de launchd mantiene el vínculo con WhatsApp y una base SQLite; cada sesión de Claude Code se conecta por HTTP en localhost con un token, así que ninguna se pisa la sesión."
  - "**Voz sin salir de la Mac:** las notas de voz se transcriben con whisper.cpp en el equipo, suenan por los altavoces sin abrir ninguna app y se dibujan en el chat como una forma de onda; tu voz se graba con el micrófono y se envía como nota de voz real."
  - "**Nada sale por error:** Claude Code pide permiso antes de cada envío, un nombre ambiguo se rechaza mostrando los candidatos y un número completo nunca se confunde con un grupo que lo contiene."
gallery:
  - src: /img/casos/whatsapp-mcp/voz.webp
    alt: "Grabar una nota de voz desde el micrófono de la Mac, revisarla con su forma de onda y transcripción, y enviarla (datos de ejemplo)"
    caption: Tu voz · grabar, revisar y enviar como nota de voz
  - src: /img/casos/whatsapp-mcp/video.webp
    alt: "Un video recibido visto como tres fotogramas y la transcripción de su sonido (datos de ejemplo)"
    caption: Videos · fotogramas y sonido sin abrir el archivo
  - src: /img/casos/whatsapp-mcp/programados.webp
    alt: "Aviso de macOS con una nota de voz ya transcrita y mensajes programados con texto y un PDF (datos de ejemplo)"
    caption: Avisos y programados · texto, archivos y notas de voz
moreLabel: "Ver el detalle: de una nota de voz perdida a 29 herramientas"
stack:
  - Node.js
  - Model Context Protocol
  - Baileys
  - SQLite (node:sqlite)
  - whisper.cpp · ffmpeg
  - launchd
tags:
  - ia
  - herramienta
  - tooling
---

Todo empezó con dos mensajes de mi mamá: una nota de voz y un video. Le pedí a Claude Code que me dijera qué decía la nota y no pudo, porque el servidor que tenía solo guardaba el texto de cada mensaje; de un audio quedaba la marca «[nota de voz]» y nada más. Arreglar eso llevó a convertir WhatsApp en una herramienta completa dentro de Claude Code.

## Un dispositivo vinculado, no una API

La API oficial de WhatsApp es para números de empresa: no lee ni escribe como tu número personal. El servidor usa Baileys, un cliente de WhatsApp Web, y se vincula escaneando un QR como cualquier otro dispositivo. Corre como un servicio de launchd que mantiene una sola conexión y una base SQLite con chats, contactos y mensajes; Claude Code llega a él por MCP sobre HTTP en `127.0.0.1`, con un token, desde cualquier sesión y cualquier perfil.

## Recuperar lo que ya llegó

Para descargar un archivo hacen falta las llaves del mensaje original, y los primeros mensajes solo se habían guardado como texto. La salida fue pedirle al teléfono los mensajes anteriores a uno concreto: vuelven completos, con sus llaves, y si la copia de WhatsApp ya caducó el teléfono la sube otra vez. Así volvió la nota de voz, y se transcribió en unos cinco segundos con whisper.cpp, en la Mac y sin pagar nada.

## Escuchar, ver y hablar desde el chat

Una terminal no puede incrustar un reproductor, así que el chat es el reproductor: la nota suena por los altavoces con `afplay`, sin abrir ninguna ventana, y en el chat queda su forma de onda dibujada con caracteres de bloque y su transcripción. Los videos se «ven» como fotogramas repartidos a lo largo del clip más la transcripción de su sonido. Y en sentido contrario, el micrófono de la Mac graba en Opus —el formato de las notas de WhatsApp—, se revisa con su forma de onda y su texto, y se envía como nota de voz de verdad.

## Lo de todos los días

Responder citando, reaccionar, editar y borrar para todos; enviar fotos, videos y documentos; mencionar en grupos; ver los no leídos; programar textos, archivos o notas de voz, y recibir una notificación de macOS cuando escribe alguien en particular, con la nota de voz ya transcrita. Los nombres salen de la agenda del teléfono, que WhatsApp sincroniza, y no del nombre que cada persona se puso en su perfil.
