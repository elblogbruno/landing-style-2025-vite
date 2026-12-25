# Bruno Moya - Selected Projects

## JobAgent - Autonomous AI Job Search & Application System

An autonomous, agentic job-search platform for role discovery, semantic matching, job analysis, CV tailoring and controlled browser-assisted applications.

- **Problem:** Job discovery and application management combine semantic judgment with workflows that must remain accurate, traceable and under candidate control.
- **Architecture:** FastAPI and Celery services coordinate PostgreSQL-backed workflows with a React/TypeScript interface and Docker deployment. The application lifecycle is represented as an explicit state machine with observability and audit trails.
- **AI / agentic:** LLMs analyze role fit, tailor CV content and support agent workflows through an OpenAI, Anthropic and Gemini abstraction. Reactive Resume is integrated through REST and MCP.
- **Deterministic:** Playwright automation, approval gates, the Candidate Answer Vault, application state transitions and anti-hallucination safeguards keep actions repeatable and reviewable.
- **Role:** Creator and engineer
- **Outcome:** I use JobAgent to manage my own job search.
- **Stack:** Python, FastAPI, Celery, PostgreSQL, React, TypeScript, Docker, Playwright, MCP, OpenAI, Anthropic, Gemini
- **Case study:** https://brunomoya.com/#projects
- **Repository:** https://github.com/elblogbruno/JobAgent

## TalentGapAnalyzer - AI Workforce Intelligence

AI-powered workforce intelligence and talent gap analysis platform built as a team project at UAB The Hack 2025.

- **Problem:** Organizations need a defensible way to understand skill gaps, role compatibility and workforce development opportunities.
- **Architecture:** A Python/FastAPI analysis backend uses Pandas and Scikit-learn, with a React interface, provider fallback, caching and cost/token tracking.
- **AI / agentic:** OpenAI, Anthropic and Gemini generate career recommendations, development plans, organizational insights and explainable narratives.
- **Deterministic:** Structured compatibility analysis, caching, cost tracking, bias checks, guardrails and audit data constrain and explain generated output.
- **Role:** Team project contributor
- **Outcome:** Winner - UAB The Hack 2025
- **Stack:** Python, FastAPI, Pandas, Scikit-learn, React, OpenAI, Anthropic, Gemini
- **Case study:** https://brunomoya.com/#projects
- **Repository:** https://github.com/OriolRoura/TalentGapAnalyzer-UABTheHack

## How I am building Glassear Studio

My work as the founder and engineer of Glassear: the user describes an XR app, and an official coding agent (Claude Code or OpenAI Codex) builds it, tests it and fixes it.

- **Problem:** Creating interactive XR applications normally requires specialized tooling and manual coordination between authoring systems and runtime state.
- **Architecture:** A TypeScript monorepo: React IDE with Monaco, Fastify API on PostgreSQL with WebSocket streaming, a WebXR simulator on three.js/IWSDK and a bridge that drives Unity through structured scene patches. A provider adapter layer over official SDKs, ACP and CLIs runs the agents in a Docker sandbox with an egress proxy and ephemeral MCP tokens, or locally through Glassear Agent (Rust, Tauri 2).
- **AI / agentic:** Since 2026 the provider's coding agent owns planning and the tool loop, replacing the earlier in-house AI Planner and Intent Graph. Agents use 100+ MCP tools, including simulated clicks, gaze, grabs and frame capture, to check their own work in a private XR preview. A remote MCP server with OAuth opens the tools to ChatGPT, Claude and other clients.
- **Deterministic:** Studio owns sessions, authentication, isolation, observability (Langfuse over OpenTelemetry) and validation of builds, layouts and the GLX scene contract. 200+ test files enforce cross-layer contracts.
- **Role:** Founder, architect and hands-on engineer
- **Outcome:** A fully agentic platform where official coding agents build, test and fix interactive XR apps across a web IDE, a WebXR simulator and the Unity runtime.
- **Stack:** TypeScript, React, Fastify, PostgreSQL, Unity, three.js, WebXR, Rust, Tauri, Docker, MCP, Claude Code, OpenAI Codex, Langfuse
- **Case study:** https://glassear.com/studio/

## GeoCut (formerly MapAnim)

A browser-based editor for animated travel maps, with an editable itinerary, camera controls, a timeline, map styles and MP4 export.

- **Problem:** Turning a travel itinerary into a map animation requires coordinating route geometry, camera movement, timing and video rendering.
- **Architecture:** React and TypeScript power the editor, MapLibre GL renders the map, and Zustand manages project state. A shared scene engine evaluates the route and camera at a given time. Playwright captures frames in Chromium and FFmpeg encodes the video.
- **AI / agentic:** The route animation and video export pipeline does not depend on generative AI.
- **Deterministic:** The editor preview and frame-by-frame export share getSceneAtTime(project, time), so both use the same route and camera calculations.
- **Role:** Product development and software engineering.
- **Outcome:** An interactive route-animation editor combining itinerary editing, camera controls, map styling and a frame-by-frame export pipeline.
- **Stack:** React, TypeScript, MapLibre GL, Zustand, Turf.js, Playwright, FFmpeg
- **Case study:** https://geocut.app/
- **Repository:** https://github.com/elblogbruno/GeoCut

## CompareAmazon — Smart Amazon Comparison Extension & Web Platform

A browser extension and web platform that turns open Amazon tabs into an interactive comparison table with coupon net-price calculation, EU price checks, full photo/video reviews, weighted scoring, AI prompt export and shareable voting links.

- **Problem:** Comparing several Amazon products normally requires jumping across many tabs, manually checking coupons, EU prices and critical reviews, and cannot easily be shared with family.
- **Architecture:** Vanilla JavaScript Manifest V3 extension (popup, content script tray, background service worker, DOM/HTML fallback scraper) paired with a PHP 8.2 / MariaDB backend at compareamazon.es with user accounts, public explore gallery and collaborative voting.
- **AI / agentic:** Structured Markdown prompt export tailored for ChatGPT, Claude, Gemini and Perplexity, packaging specs, coupons, personal notes and critical buyer reviews.
- **Deterministic:** DOM and HTML fallback scraping across 16 Amazon locales, coupon math, spec normalization, numeric highlighting, red-flag heuristics and weighted scoring.
- **Role:** Creator and full-stack engineer
- **Outcome:** Live Chrome/Edge Manifest V3 extension and PHP/MariaDB sharing platform at compareamazon.es.
- **Stack:** JavaScript, Chrome Extensions (MV3), PHP, MariaDB, HTML/CSS
- **Case study:** https://www.compareamazon.es/
- **Repository:** https://github.com/elblogbruno/CompareAmazon

## InstaRemote — Android & Wear OS BLE GPS Remote for Insta360

An independent open-source Android and Wear OS application that controls the Insta360 X3 over Bluetooth LE with Wake-on-BLE (ORBIT beacon), real-time GNSS telemetry streaming and GPX/CSV export, synchronized external mic audio recording (.m4a), and three connection topologies (phone direct, watch direct, companion).

- **Problem:** Controlling an Insta360 X3 mounted on a helmet, handlebar or carbon pole normally requires proprietary GPS remotes or pulling out the phone, without synced external microphone audio or independent Wear OS control.
- **Architecture:** Multi-module Kotlin/Android project separating pure-JVM protocol/domain layers (core-protocol, core-domain) from BLE transports (Direct BLE BE80, GPS Remote CE80, WakeAdvertiser), GNSS foreground streaming (core-location), Room/DataStore persistence with GPX/CSV export (core-storage), Wear OS sync (core-sync), and Android/Wear OS Compose UIs, paired with an interactive 3D product tour web app.
- **AI / agentic:** N/A — deterministic hardware protocol and embedded telemetry application.
- **Deterministic:** Direct BLE (BE80) and GPS Remote (CE80) protocol state machine with real camera state confirmation, ORBIT Wake-on-BLE advertising, screen-off GNSS foreground streaming, lockstep AAC 48 kHz audio recording, and JVM unit test suite.
- **Role:** Creator and systems engineer
- **Outcome:** Open-source Android & Wear OS 3+ app with verified Wake-on-BLE, live GNSS telemetry, synced external mic recording, and interactive 3D landing page at instaremote.app.
- **Stack:** Kotlin, Android, Wear OS, Jetpack Compose, Bluetooth LE, Room, Three.js
- **Case study:** https://instaremote.app/
- **Repository:** https://github.com/elblogbruno/insta360-remote
