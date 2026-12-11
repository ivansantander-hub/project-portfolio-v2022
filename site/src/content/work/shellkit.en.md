---
slug: shellkit
lang: en
order: 10.5
title: Complete data screens from one registry entry
project: shellkit
headline: "A toolkit that serves complete data screens —grid, server-side filtering, sorting and paging, a generated create/edit form, row panels— for any model of your schema, from a single registry entry. Over any database, with Prisma or Drizzle."
domain: "Own project · Library / developer tooling"
cardLine: "Declarative data screens · Prisma · Drizzle"
role: "Sole author · API and library design"
period: "December 2026 – present"
featured: false
links:
  - label: MIT license
    href: https://opensource.org/license/mit
summary:
  - k: The problem
    v: "Every data screen (grid, filters, form) is rewritten per model: a lot of repeated, fragile code."
  - k: The idea
    v: "You declare what may be served; the toolkit gives the whole screen. No resolver, hook, page or form per model."
  - k: What it supports
    v: "SQLite, Postgres and MySQL, with Prisma 7 or Drizzle; server-side filtering, sorting and paging."
media:
  image: /img/casos/shellkit/code.webp
  alt: "The shellkit API: one defineShell entry declaring the model and allowed fields, generating the whole screen"
points:
  - "**One entry per screen:** declare the model and allowed fields; get a grid, filters, sorting, paging and a generated create/edit form."
  - "**Database- and ORM-agnostic:** the same API over SQLite, Postgres or MySQL, with Prisma 7 or Drizzle."
  - "**Configuration cascade:** admins adjust columns and views from the screen itself, without touching code."
stack:
  - TypeScript
  - Prisma 7
  - Drizzle
  - SQLite · Postgres · MySQL
tags:
  - library
  - tooling
  - data
---

shellkit comes from a repeated annoyance: in almost every application, each data screen —a table with filters, a board, an edit form— gets rewritten model by model, the same code over and over. shellkit turns it into a declaration.

## The idea

A *shell* is a generic screen (a grid, a board, any view you register) that serves any model of your schema. You declare **what** may be served —the model, the allowed fields, the default columns— and the toolkit delivers the whole screen: a grid with server-side filtering, sorting and paging, a generated create/edit form, row panels and a configuration cascade that admins edit from the screen itself. There is no resolver, hook, page or form to write per model.

## What it runs on

The same API works over SQLite, Postgres and MySQL, with Prisma 7 or Drizzle as the ORM. It's an MIT library made so a new application can have its admin screens without building them by hand.
