---
slug: whatsapp-mcp
lang: en
order: 4.65
title: WhatsApp inside Claude Code, with voice, video and scheduled messages
project: whatsapp-mcp
headline: "A local MCP server that links WhatsApp as one more device and gives Claude Code 29 tools: read and search chats, hear and transcribe voice notes on the Mac, see videos as frames, record and send your own voice, reply, react, schedule messages and get notified when the people who matter write."
domain: "Own project · Tooling for Claude Code"
cardLine: "WhatsApp in Claude Code · MCP · Node · whisper.cpp"
role: "Sole author · engineering, tool design"
period: "December 2026 – present"
featured: false
summary:
  - k: The problem
    v: "A voice note and a video from my mom that I could neither hear nor see from the computer: WhatsApp Web keeps them nowhere another tool can read."
  - k: The answer
    v: "A server on the Mac, linked as a WhatsApp device, that stores what arrives, downloads the files and hands them to Claude Code over MCP."
  - k: What it does
    v: "Reads, searches, transcribes and plays audio, describes videos, records and sends voice notes, replies, reacts, edits, schedules and notifies through macOS."
metrics:
  - value: "29"
    label: "MCP tools, from reading a chat to scheduling a voice note"
  - value: "≈ 5 s"
    label: "to download and transcribe a voice note, locally and for free"
  - value: "683"
    label: "names from the phone's address book synced, without touching the Mac's contacts"
media:
  image: /img/casos/whatsapp-mcp/home.webp
  alt: "Claude Code with the WhatsApp server: the unread chats and a voice note playing with its waveform and transcript (sample data)"
points:
  - "**One connection for everything:** a launchd service keeps the WhatsApp link and a SQLite store; every Claude Code session connects over HTTP on localhost with a token, so none of them fights over the session."
  - "**Voice that never leaves the Mac:** voice notes are transcribed with whisper.cpp on the machine, play on the speakers without opening any app and are drawn in the chat as a waveform; your own voice is recorded from the microphone and sent as a real voice note."
  - "**Nothing goes out by mistake:** Claude Code asks before every send, an ambiguous name is refused with the candidates and a full phone number is never mistaken for a group that contains it."
gallery:
  - src: /img/casos/whatsapp-mcp/voz.webp
    alt: "Recording a voice note from the Mac's microphone, reviewing it with its waveform and transcript, and sending it (sample data)"
    caption: Your voice · record, review and send as a voice note
  - src: /img/casos/whatsapp-mcp/video.webp
    alt: "A received video seen as three frames plus the transcript of its sound (sample data)"
    caption: Videos · frames and sound without opening the file
  - src: /img/casos/whatsapp-mcp/programados.webp
    alt: "A macOS notification with a voice note already transcribed, and scheduled messages with text and a PDF (sample data)"
    caption: Alerts and scheduling · texts, files and voice notes
moreLabel: "See the detail: from a lost voice note to 29 tools"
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

It started with two messages from my mom: a voice note and a video. I asked Claude Code what the note said and it couldn't tell me, because the server I had only kept the text of each message; an audio was left as the mark «[voice note]» and nothing else. Fixing that turned WhatsApp into a complete tool inside Claude Code.

## A linked device, not an API

WhatsApp's official API is for business numbers: it cannot read or write as your personal number. The server uses Baileys, a WhatsApp Web client, and links by scanning a QR like any other device. It runs as a launchd service holding one connection and a SQLite store of chats, contacts and messages; Claude Code reaches it over MCP on HTTP at `127.0.0.1`, with a token, from any session and any profile.

## Recovering what already arrived

Downloading a file needs the keys of the original message, and the first messages had been stored as text only. The way out was asking the phone for the messages before a given one: they come back whole, keys included, and if WhatsApp's copy had expired the phone uploads it again. That brought the voice note back, transcribed in about five seconds with whisper.cpp, on the Mac and for free.

## Hearing, seeing and speaking from the chat

A terminal cannot embed a player, so the chat is the player: the note plays on the speakers with `afplay`, with no window, and the chat shows its waveform drawn with block characters and its transcript. Videos are «seen» as frames spread over the clip plus the transcript of their sound. The other way round, the Mac's microphone records in Opus —the format of WhatsApp's own voice notes—, it is reviewed with its waveform and text, and sent as a real voice note.

## The everyday things

Replying with a quote, reacting, editing and deleting for everyone; sending photos, videos and documents; mentioning in groups; seeing what is unread; scheduling texts, files or voice notes, and getting a macOS notification when someone in particular writes, with their voice note already transcribed. Names come from the phone's address book, which WhatsApp syncs, not from the name each person gave their profile.
