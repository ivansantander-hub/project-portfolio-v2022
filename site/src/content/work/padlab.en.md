---
slug: padlab
lang: en
order: 4.6
title: A lab for the game controller, from diagnostics to driving the Mac
project: PadLab
headline: "A native Mac app in Rust that measures what a web tester cannot —raw stick values, drift, resolution and the real input rate— and turns the controller into a remote for the Mac: keys and mouse for Claude Code and Orca, a switcher to change, open and close apps, and Claude's voice on one button."
domain: "Own project · Native macOS app · open source"
cardLine: "Gamepad diagnostics · Rust · egui · pad mode"
role: "Sole author · engineering, app and icon design"
period: "December 2026 – present"
featured: false
summary:
  - k: The problem
    v: "An Xbox 360 clone showed up as connected on the Mac but sent nothing. No tester said why."
  - k: The answer
    v: "A 20-byte USB request wakes it up. Around it grew a lab to measure the controller for real and use it as a keyboard."
  - k: What it measures
    v: "Buttons, each stick's rim over 72 sectors, output shape, drift, resolution, trigger travel and real Hz against the rate declared over USB."
metrics:
  - value: "250 Hz"
    label: "rate the pad declares over USB, read with libusb"
  - value: "8 bits"
    label: "measured resolution of the clone's sticks (256 steps)"
  - value: "2"
    label: "interface languages, Spanish and English, kept in sync by tests"
media:
  image: /img/casos/padlab/home.webp
  alt: "PadLab live view: a vector controller with tested buttons in green, the 17-button checklist, the triggers and the event stream"
points:
  - "**Waking a silent clone:** Apple's driver recognises the pad but never sends the init request Linux does; PadLab sends it on every plug-in, through a login service."
  - "**Precision from raw data:** no deadzone and no jitter filter, so drift cannot hide; the rim is measured over 72 sectors and a square output is reported as a shape, not a failure."
  - "**Pad mode:** buttons become keys for Claude Code (Enter, Esc, voice, modes), the stick moves the mouse, LT opens a second layer and the pad rumbles to confirm."
  - "**LB switcher:** switch between apps, windows, browser tabs and Orca terminals; open closed apps by jumping to a letter and close what you don't need with a double X."
  - "**Claude lets you know:** the pad rumbles when Claude Code finishes or needs you, and the switcher marks the exact terminal waiting for you."
gallery:
  - src: /img/casos/padlab/precision.webp
    alt: "Precision tab: the rim reached by each stick, drift, suggested deadzone, resolution and input rate"
    caption: Precision · rim, drift, resolution and Hz
  - src: /img/casos/padlab/diagnostico.webp
    alt: "Guided diagnostic: the missing button glows on the controller, with the steps on the left"
    caption: Guided diagnostic · step by step, with an exportable report
  - src: /img/casos/padlab/mando.webp
    alt: "Pad mode tab: the Claude Code + Orca profile with its two-layer button map"
    caption: Pad mode · the controller as keyboard and mouse
  - src: /img/casos/padlab/switcher.webp
    alt: "PadLab switcher: the letter grid to jump to an app that is not open"
    caption: Switcher · open any app by jumping to a letter
links:
  - label: "Code on GitHub"
    href: https://github.com/ivansantander-hub/padlab
moreLabel: "See the detail: from a silent pad to pad mode"
stack:
  - Rust
  - egui · eframe
  - gilrs
  - libusb · IOKit
  - Core Haptics · enigo
tags:
  - rust
  - hardware
  - tool
---

PadLab started with a cheap controller that did not work. The Mac recognised it as an Xbox 360 pad —powered it and loaded the driver— but pressing buttons produced nothing, not even in the raw USB signal. The answer was in the Linux driver: some clones wait for a 20-byte USB request before they start reporting. Apple's driver never sends it; PadLab does, every time you plug the pad in.

## Measuring with real data

Web testers read the pad through the browser, with deadzones and filters already applied, and cannot know how often reports arrive. PadLab reads raw values: resting drift cannot hide, resolution comes from the smallest step the stick produces, and the input rate is compared with the one the pad declares over USB. Each stick's rim is measured over 72 sectors; a square output —normal in many clones— is reported as a shape, not a defect, and a failure is flagged only where the stick does not reach the edge.

## Guided diagnostic

A six-step walkthrough —buttons, triggers, sticks, rest, rumble and result— with the next button glowing on the drawn controller, a health score that only counts what has been measured, and a Markdown report exported with one key.

## The controller as a keyboard

Pad mode runs on its own thread, so it works with another app in front. The Claude Code and Orca profile sends Enter, Esc, arrows, Shift+Tab and Claude's voice input: Y simulates holding Space with key repeat, which is how Claude detects a held key, and the pad rumbles once to start and twice to stop. A signature with a fixed requirement lets the macOS Accessibility grant survive every reinstall.

## Switching apps without letting go of the pad

Holding LB brings up a switcher with the open apps ranked by use (the previous one selected, like ⌘Tab), and inside each its windows, browser tabs or Orca terminals. Below come the apps that are not open: the ones you use first, then all of them A to Z, with a letter grid to jump. A double X closes an app, a window or a tab, and jump mode (R3) hops the cursor from one button to the next with the d-pad.

## How much you use each thing

The Usage tab measures, with counts and seconds only, how much of the day goes through the keyboard, trackpad, mouse, pad and voice, how often your hand moves between keyboard and pointer, and how much time the pad saves according to the Keystroke-Level Model. The interface is in Spanish and English and the code is open source.
