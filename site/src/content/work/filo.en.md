---
slug: filo
lang: en
order: 10.6
title: A Swiss army knife in the Mac's menu bar
project: Filo
headline: "One-click toggles in the menu bar: keep the Mac awake, keep it running with the lid closed, keep your presence in chat apps, and turn any terminal command into a toggle of your own."
domain: "Own project · macOS menu bar app"
cardLine: "Menu bar utilities · Tauri · Rust"
role: "Sole author · design and engineering"
period: "December 2026"
featured: false
links:
  - label: Download for Mac
    href: https://github.com/ivansantander-hub/filo/releases/latest
  - label: Source
    href: https://github.com/ivansantander-hub/filo
summary:
  - k: The problem
    v: "Everyday utilities (stay awake, lid closed, one-off commands) were scattered across apps and terminals."
  - k: The idea
    v: "One icon in the menu bar with a toggle per utility, each with its own timer."
  - k: Extensible
    v: "«Añadir» (add) turns any terminal command into one more toggle, with no code."
media:
  image: /img/casos/filo/panel.webp
  alt: "Filo's panel under its knife icon in the menu bar: Despierta and Teams activo on with their timers, Tapa cerrada and a custom command off"
points:
  - "**Toggles with timers:** every utility that is on shows how long it has been running; one click turns it off."
  - "**What runs underneath, in plain sight:** `caffeinate` to stay awake, `pmset` for lid-closed mode (with the admin password) and a minimal mouse event for presence."
  - "**Custom commands:** any terminal command becomes a toggle; right-click to remove it."
stack:
  - Tauri 2
  - Rust
  - JavaScript · CSS
  - macOS
tags:
  - macos
  - tool
  - tauri
---

Filo comes from keeping several small utilities open for the same job: one so the Mac does not sleep, another so it keeps running with the lid closed, and a handful of commands in the terminal. Now they live in a single icon —a knife— in the menu bar, with no Dock icon.

## How it works

Each toggle is a system utility with the thinnest layer on top: **Despierta** (stay awake) uses `caffeinate`, **Tapa cerrada** (lid closed) uses `pmset` and asks for the admin password, and **Teams activo** moves the cursor one pixel after two idle minutes and back, so your status does not turn to «Away». The panel shows how long each one has been on and notes when another app is already keeping the Mac awake.

## Built to grow

The **Añadir** (add) button turns any terminal command into a toggle of your own, saved next to the rest. The app is Tauri with Rust underneath and installs from a `.dmg`.
