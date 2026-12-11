---
slug: link-bio
lang: en
order: 6.5
title: The link in bio, with a search and audience questions
project: Link-bio
headline: "The link in Instagram's bio: my three video projects, a typo-tolerant search over the sources of every video, questions the audience proposes and votes on, and a private form for brands. In production on Cloudflare."
domain: "Own project · Web product"
cardLine: "Link-in-bio with search and votes · Cloudflare"
role: "Sole author · design, API and deployment"
period: "November 2026 – present"
featured: false
links:
  - label: See the site
    href: https://link-bio-3nn.pages.dev
summary:
  - k: The problem
    v: "A «link in bio» that wasn't just buttons: let the audience search a video's sources and leave questions."
  - k: The decision
    v: "Static Astro + Cloudflare Pages Functions with D1; an /admin that is the owner's inbox."
  - k: Where it ended
    v: "In production: hero, the three projects and three sheets — source search, questions with votes and the brand form."
metrics:
  - value: "3"
    label: "video projects linked"
  - value: "D1 · Functions"
    label: "serverless API on Cloudflare"
  - value: "live"
    label: "in production"
media:
  image: /img/casos/link-bio/home.webp
  alt: "Iván Santander's link-bio cover: avatar and entries to Tony Mercury (Instagram) and Kalvin (YouTube)"
points:
  - "**More than buttons:** a typo-tolerant search over the sources of every published video."
  - "**The audience takes part:** questions visitors propose and vote on, and a private form for brands."
  - "**Serverless end to end:** static Astro served by Cloudflare Pages, API on Pages Functions with a D1 database, and an `/admin` as the owner's inbox."
stack:
  - Astro
  - Cloudflare Pages
  - Pages Functions
  - D1
  - TypeScript
tags:
  - product
  - cloudflare
  - serverless
---

Link-bio is the Instagram bio link turned into a small product. It gathers the three video projects (Tony Mercury, Kalvin and Kinema Studio) and adds three things a normal link tree doesn't have: a search over each video's sources, a space for questions with votes, and a private channel for brands.

## What it does

**Source search.** Every published video has its sources indexed; the search is typo-tolerant, so it finds the fact even when it's misspelled. **Questions with votes.** Visitors propose questions and vote on others', steering the next piece of content. **Brand form.** A private contact channel for collaborations, kept apart from the rest.

## How it's built

The site is static with Astro and served by Cloudflare Pages. The live part —search, votes and form— runs on Pages Functions with a D1 database, with no server of my own. The `/admin` panel is the owner's inbox: questions and brand messages land there. The whole project follows strict dependency rules (pnpm, pinned versions, nothing published less than two weeks ago).
