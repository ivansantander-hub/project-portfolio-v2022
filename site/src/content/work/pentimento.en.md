---
slug: pentimento
lang: en
order: 11.5
title: A tool to read signals in open public-procurement data
project: Pentimento
headline: "A platform that queries Colombia's open procurement data (SECOP) and measures a contractor's risk signals against its baseline, with an explicit method and its limits written down. The datum and its official source always stay in view."
domain: "Own project · Open data and verification"
cardLine: "Risk signals over open SECOP procurement data"
role: "Sole author · tool, data and method"
period: "December 2026 – present"
featured: false
links:
  - label: See the site
    href: https://pentimento.pages.dev
summary:
  - k: The idea
    v: "Read public procurement as layers: what was painted over and resurfaces. The name comes from painting."
  - k: The tool
    v: "Looks up a contractor by tax ID in the open SECOP data and compares its signals against a baseline."
  - k: The method
    v: "Every claim carries its evidence and official source; the limits of what can be concluded are written down."
metrics:
  - value: "SECOP"
    label: "open data as the source"
  - value: "by tax ID"
    label: "a contractor lookup"
  - value: "method"
    label: "with explicit limits"
media:
  image: /img/casos/pentimento/home.webp
  alt: "Pentimento cover: the painting-layers metaphor, «nothing you paint over is lost»"
points:
  - "**Signals, not automatic verdicts:** the tool measures a contractor's risk indicators against its baseline; a person does the reading."
  - "**Evidence with a source:** every datum is stored with its capture and a link to the official origin, so anyone can verify it."
  - "**A method with written limits:** a section explains how the research is done and which lines are not crossed."
stack:
  - TypeScript
  - Astro
  - Open data (SECOP)
  - Playwright
tags:
  - data
  - verification
  - astro
---

Pentimento takes its name from painting: a *pentimento* is the trace of what the artist painted over and that, in time, resurfaces. The project applies that idea to open public-procurement data: a tool to read, layer by layer, what the numbers let you see.

## The tool

Given a contractor's identifier (its tax ID), the tool queries the open SECOP data and measures a set of risk signals against a baseline. The result is not an accusation: they are indicators a person interprets. Every datum is stored with a capture and a link to the official source, so everything is traceable and verifiable.

## The method and its limits

A central part of the project is the method: how the research is done, what counts as proven, what is merely a hint and what is ruled out, and —above all— which lines are not crossed. It is a technical exercise in open data and verification, designed carefully given how delicate the subject is; that's why the limits are written before the findings.

*(In this portfolio I describe the tool, the data and the method. The specific files live in the project, not here.)*
