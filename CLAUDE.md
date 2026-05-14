# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a landing page project for **GSLOG — Freight Forwarder** (G & S Logistics S.A.C.), a Peruvian international cargo and freight forwarding company. The deliverable is a single `gslog-demo.html` file — a branded demo website for the client.

## Critical Rules (read FrontendCLAUDE.md)

Before writing any frontend code, invoke the `frontend-design` skill. All frontend development rules live in [FrontendCLAUDE.md](FrontendCLAUDE.md) — local server setup, screenshot workflow, Tailwind CDN usage, brand asset handling, and anti-generic design guardrails are all there.

## Project Context

- **Client:** GSLOG (gslog.pe) — existing site is WordPress/Divi
- **Output:** `gslog-demo.html` — single-file demo, all CSS/JS inline
- **Integration:** GoHighLevel (GHL) for chatbots and CRM; leave clearly marked `<!-- GHL CHATBOT EMBED -->` placeholders where GHL embed codes go
- **Languages:** Bilingual ES/EN with toggle; Spanish is default on load
- **Brand palette:** Primary `#5B2D8E`, Secondary `#7B3FBE`, Accent `#E91E8C`, Dark `#0F0F1A`
- **Logo:** Use `Brand Assets/gslog_logo_1-300x140.png` — do not substitute placeholders

## Dev Server

Serve from project root on `http://localhost:3000` using `node serve.mjs` before taking any screenshots.
