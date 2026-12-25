# Bruno Moya

## Technical founder · AR hardware and agentic AI · Founder at Glassear · CTO at TopBrokers

**I turn emerging technology into real products.**

Bruno Moya is a technical founder and software engineer based in Barcelona. Founder and CEO of Glassear and CTO at TopBrokers. His work spans AR hardware, XR software, AI agents and production infrastructure. This personal portfolio documents his contribution, engineering decisions and journey as a founder.

I started programming at 13. In 2015, still a teenager, I started building Glassear because I wanted AR glasses I couldn't buy. Glassear needed hardware, so I learned hardware; it needed computer vision, so I learned computer vision. Later came backend, infrastructure and AI. The technologies changed; the habit didn't: pick a hard problem, build it, break it, understand why, and build it again until it works outside a demo.

## What I'm building

- **Glassear** (Founder & CEO, since 2015): Optical see-through AR hardware that uses the user's smartphone as display and compute (Glassear One, patent pending), Glassear Studio (an AI-native platform for creating spatial apps) and GlassMusic, its first real use case. Focus: Glassear One — AR hardware; Glassear Studio — spatial creation with AI; GlassMusic — first vertical product.
- **TopBrokers** (CTO, since 2025): AI, automation, backend systems and production infrastructure for a real estate technology platform.
- **Experiments** (Side projects & hackathons): Side projects and hackathons such as GeoCut (formerly MapAnim), a browser-based editor for animated travel maps at geocut.app, and TalentGapAnalyzer, winner of UAB The Hack 2025, plus XR, computer vision and hardware work. Focus: GeoCut (formerly MapAnim) — animated-map editor at geocut.app; TalentGapAnalyzer — UAB The Hack 2025 winner; + XR, computer vision and hardware.

## Milestones

- 2015: Started building Glassear.
- 2018: Glassear received the 2nd Professional Prize at Maker Faire Galicia.
- 2023: Graduated in Computer Science from Universitat Autònoma de Barcelona, after a term at ÉTS Montréal.
- 2025-03: GlassMusic, the first Glassear use case, shown at 4YFN / Mobile World Congress 2025 with UAB.
- 2025-04: TalentGapAnalyzer won UAB The Hack 2025.
- 2025: Glassear selected for the ACCIÓ Catalan Pitch Competition 2025 catalogue of 50 Catalan startups with the most potential (Deep Tech).
- 2025-11: Became CTO at TopBrokers.io.
- 2026-03-04: Pitched GlassMusic by Glassear at 4YFN / MWC 2026 on the Catalan Arts stand; visitors tried Glassear One.

## How I think

- **AI should do things, not just talk about them.** It gets interesting when a model can use real tools, change a real scene or call a real API, with deterministic checks around it deciding what actually happens.
- **The prototype is where the real work starts.** Making something work once is a demo. Making it work on an ordinary Tuesday, for someone else, with bad Wi-Fi, is a product.
- **I like owning the whole problem.** Frontend, backend, hardware, AI or infrastructure are implementation choices. If it's part of the product, it's part of the problem.
- **Emerging tech gets interesting when it stops feeling emerging.** AR and AI don't matter because they're new. They matter the day a musician reads a score hands-free, or a team stops doing something by hand.

## Experience

### CTO - TopBrokers.io

2025-07 - Present - Mataró, Spain · Remote

CTO of a production AI automation platform for real estate (joined Jul 2025, CTO since Nov 2025). Leads a team of three engineers, reports to the CEO and works directly with customers such as Comprarcasa, Housfy and AIC.

- Built from scratch a remote device farm: a distributed system that controls 140+ Android phones for native WhatsApp operations, monitoring and messaging automation at scale.
- Develop Python/FastAPI services on PostgreSQL with event-driven RabbitMQ/Celery workflows, and whatsapp-srv, the TypeScript/Node.js messaging service; LLM and WhatsApp workflows peak above 1,000 conversations a day.
- Develop the internal CRM in Flutter; built a visual journey editor (React Flow) with a chat sandbox for WhatsApp AI flows, and a journey viewer to monitor and retry live runs.
- Connected Codex to Sentry over MCP so an agent traces production errors to the code and proposes fixes; built an MCP server for the in-house task platform (FastMCP, 20 tools) and a Codex plugin skill for a recurring multi-repo change.
- Reduced cloud infrastructure costs from ~€2,500/month to ~€600/month through architecture redesign and migration.

**Technologies:** Python, FastAPI, TypeScript, Node.js, PostgreSQL, RabbitMQ, Celery, Flutter, Docker, MCP, Sentry, AI agents

### Founder & CEO - Glassear

2015-05 - Present - Barcelona, Spain

Founded Glassear in 2015 and kept iterating the device for a decade across optics, mechanics, electronics and software. Glassear now builds an AR / spatial computing ecosystem: Glassear One hardware, the Glassear Studio platform and GlassMusic.

- Glassear One: optical see-through AR headset that uses the user's smartphone as display and compute, avoiding video passthrough and reducing cost, weight and proprietary electronics. Patent pending.
- Build Glassear Studio, a fully agentic platform for XR apps: official coding agents (Claude Code and OpenAI Codex in production; Copilot, Cursor, OpenCode, Kimi, Mistral Vibe and Kiro behind feature flags) build, test and fix apps with 100+ MCP tools and check their work in a private XR preview. Remote MCP server with OAuth; agent runs traced with Langfuse over OpenTelemetry.
- Built Glassear Agent, the local agent, in Rust: a glassear-agentd service in workspace crates, shipped in a Tauri 2 desktop app.
- GlassMusic: first vertical use case, hands-free AR for music learning and performance; shown at 4YFN/MWC 2025 and pitched at 4YFN/MWC 2026 from the Catalan Arts stand.
- Selected for the ACCIÓ Catalan Pitch Competition 2025 catalogue of 50 Catalan startups with the most potential.
- Own product direction, architecture and implementation across hardware, Unity, TypeScript, React, Node.js, Python and PostgreSQL.

**Technologies:** TypeScript, React, Node.js, Unity, Python, PostgreSQL, MCP, LLM APIs, XR, Computer Vision, Hardware, Optics, Rust, Tauri, Fastify, Claude Code, OpenAI Codex, Langfuse

### Full-Stack Product Engineer (Freelance) - Evalua-lo.com

2024-09 - 2025-02 - Remote

Built Hess Test end to end for Ciane Consulting: a psychological assessment SaaS for HR teams, with React on the frontend and PHP/WordPress on the backend on an MVC architecture.

- Implemented Stripe as the payment layer, connecting checkout and paid access to the assessment.
- Integrated the OpenAI API to turn each completed questionnaire into a plain-language summary of the answers.
- Designed database, user flows, automated emails, scoring logic and processing queues within shared-hosting constraints.

**Technologies:** React, PHP, WordPress, MVC, Stripe, OpenAI API, Processing queues

### Technical Lead - Patient73 / FECAMM

2022-07 - 2025-01 - Barcelona, Spain

Managed the technical direction and accessibility requirements of Patient73, FECAMM's therapeutic games platform for patients with rare diseases (coordination, not hands-on implementation).

- Set the requirements for integration protocols and accessibility adapters for assistive peripherals.
- Organized two game jams: the first remotely from Montreal (10+ games, €3,500+ in prizes, ceremony at UPC); the second month-long with universities, RCD Espanyol and hospitals (100+ games, €11,000 in prizes, ceremony at Barcelona City Hall).

**Technologies:** Technical leadership, Game development, Accessibility

### Hand Tracking AR/VR Intern - ManoMotion

2018-12 - 2019-06 - Stockholm, Sweden

Built and optimized AR applications and interfaces using ManoMotion hand tracking, Unity and computer-vision techniques.



**Technologies:** Unity, AR, Hand Tracking, OpenCV, Neural Networks

### Computer Vision Intern - Computer Vision Center

2018-05 - 2018-07 - Barcelona, Spain

Developed an Android application in Java for pose, face and object tracking during an internship at the Computer Vision Center.



**Technologies:** Java, Android, Computer Vision, OpenCV

## Selected projects

### [JobAgent - Autonomous AI Job Search & Application System](https://brunomoya.com/#projects)

An autonomous, agentic job-search platform for role discovery, semantic matching, job analysis, CV tailoring and controlled browser-assisted applications.

**Outcome:** I use JobAgent to manage my own job search.

**Stack:** Python, FastAPI, Celery, PostgreSQL, React, TypeScript, Docker, Playwright, MCP, OpenAI, Anthropic, Gemini

[Repository](https://github.com/elblogbruno/JobAgent)

### [TalentGapAnalyzer - AI Workforce Intelligence](https://brunomoya.com/#projects)

AI-powered workforce intelligence and talent gap analysis platform built as a team project at UAB The Hack 2025.

**Outcome:** Winner - UAB The Hack 2025

**Stack:** Python, FastAPI, Pandas, Scikit-learn, React, OpenAI, Anthropic, Gemini

[Repository](https://github.com/OriolRoura/TalentGapAnalyzer-UABTheHack)

### [How I am building Glassear Studio](https://glassear.com/studio/)

My work as the founder and engineer of Glassear: the user describes an XR app, and an official coding agent (Claude Code or OpenAI Codex) builds it, tests it and fixes it.

**Outcome:** A fully agentic platform where official coding agents build, test and fix interactive XR apps across a web IDE, a WebXR simulator and the Unity runtime.

**Stack:** TypeScript, React, Fastify, PostgreSQL, Unity, three.js, WebXR, Rust, Tauri, Docker, MCP, Claude Code, OpenAI Codex, Langfuse

### [GeoCut (formerly MapAnim)](https://geocut.app/)

A browser-based editor for animated travel maps, with an editable itinerary, camera controls, a timeline, map styles and MP4 export.

**Outcome:** An interactive route-animation editor combining itinerary editing, camera controls, map styling and a frame-by-frame export pipeline.

**Stack:** React, TypeScript, MapLibre GL, Zustand, Turf.js, Playwright, FFmpeg

[Repository](https://github.com/elblogbruno/GeoCut)

### [CompareAmazon — Smart Amazon Comparison Extension & Web Platform](https://www.compareamazon.es/)

A browser extension and web platform that turns open Amazon tabs into an interactive comparison table with coupon net-price calculation, EU price checks, full photo/video reviews, weighted scoring, AI prompt export and shareable voting links.

**Outcome:** Live Chrome/Edge Manifest V3 extension and PHP/MariaDB sharing platform at compareamazon.es.

**Stack:** JavaScript, Chrome Extensions (MV3), PHP, MariaDB, HTML/CSS

[Repository](https://github.com/elblogbruno/CompareAmazon)

### [InstaRemote — Android & Wear OS BLE GPS Remote for Insta360](https://instaremote.app/)

An independent open-source Android and Wear OS application that controls the Insta360 X3 over Bluetooth LE with Wake-on-BLE (ORBIT beacon), real-time GNSS telemetry streaming and GPX/CSV export, synchronized external mic audio recording (.m4a), and three connection topologies (phone direct, watch direct, companion).

**Outcome:** Open-source Android & Wear OS 3+ app with verified Wake-on-BLE, live GNSS telemetry, synced external mic recording, and interactive 3D landing page at instaremote.app.

**Stack:** Kotlin, Android, Wear OS, Jetpack Compose, Bluetooth LE, Room, Three.js

[Repository](https://github.com/elblogbruno/insta360-remote)

## Education

- **Computer Science** - Universitat Autònoma de Barcelona (2019-2023), Barcelona, Spain
- **Computer Science exchange term** - École de technologie supérieure (ÉTS) (2023-2023), Montreal, Canada
- **Double French-Spanish Baccalaureate (Bachibac)** - Institut Gerbert d’Aurillac (2016-2019), Barcelona, Spain
- **ESO Certificate (High School) - Primary School** - Escola Llissach (2004-2016)

## Awards, recognition, certifications and publications

- GlassMusic at 4YFN · Mobile World Congress - 4YFN · MWC Barcelona (2026-03-04), Recognition, project: GlassMusic [Source](https://www.uab.cat/en/entrepreneurship/agenda/20250303/4yfn)
- Winner — UAB The Hack 2025 (TalentGapAnalyzer) - UAB The Hack / Universitat Autònoma de Barcelona (2025-04-13), Award, project: TalentGapAnalyzer [Source](https://github.com/OriolRoura/TalentGapAnalyzer-UABTheHack)
- Top 50 Catalan startups · ACCIÓ 2025 - ACCIÓ · Generalitat de Catalunya (2025), Recognition, project: Glassear [Source](https://www.accio.gencat.cat/ca/activitats/grans-actes/forum-inversio/)
- GlassFood - Final Degree Project with AR Poster Experience - UAB Barcelona (2023-06-30), Award, project: GlassFood [Source](https://github.com/elblogbruno/tfg-poster-ar-experience/tree/main)
- Speaker certificate · EURUS CONF 2022 - Universidad Tecnológica de Panamá (2022-11-12), Certification [Source](https://www.linkedin.com/posts/glassear-bruno_much%C3%ADsimas-gracias-por-el-diploma-sobre-activity-6998189063014866944-M3rj)
- 3rd Prize - AR Superheroes Gamejam - Manomotion (2021-07-05), Award, project: Doctor Strange AR Filter [Source](https://www.linkedin.com/posts/glassear-bruno_doctor-strange-ar-filter-activity-6803581386037985280-Ykzs)
- Create an Augmented Reality App in One Hour with Bruno Moya - Maker Faire Galicia (2021-04-01), Publication [Source](https://www.youtube.com/watch?v=ATbX1UutpJU)
- 3rd Prize - Manomojies Gamejam - Manomotion (2020-12-29), Award, project: ManoMojies [Source](https://www.facebook.com/share/v/1EiJsCVCkD/)
- Speaker at India's First Immersive Digital Technologies Summit - India Tech Summit (2020-09-23), Recognition [Source](https://www.linkedin.com/pulse/why-bruno-moya-19-year-old-tech-entrepreneur-more-digital-nimit-doshi/)
- Glassear, Mixed Reality for Everyone - 3D Printing Design (2020-09-01), Publication [Source](http://www.3dprintingdesign.es/revista/9/#page/12)
- Most Creative Project · Mamuthack 2020 - NTT DATA (Everis) (2020-03-01), Award, project: Whatshate [Source](https://www.linkedin.com/posts/glassear-bruno_mamut-activity-6652701039374008321-5aP-)
- Hand Tracking Certification - Manomotion (2019-12-01), Certification [Source](https://www.linkedin.com/feed/update/urn:li:activity:6559408874229760001/)
- Featured in Spain's Leading Economic Newspaper - El Economista (2019-06-24), Recognition [Source](https://www.eleconomista.es/aragon/noticias/9958125/06/19/Llega-Glassear-el-primer-dispositivo-de-realidad-mixta-de-bajo-coste-para-interactuar-por-voz-manos-o-vista.html)
- TDR Excellence Award - Ins Gerbert D'Aurillac (2019-06-01), Award, project: Glassear
- 2nd Professional Prize · Maker Faire Galicia 2018 - Maker Faire Galicia (2018-12-01), Award, project: Glassear [Source](https://www.youtube.com/watch?v=ygmnUNxPn1Q)
- Computer Vision Certification - Computer Vision Center (2018-07-01), Certification
- Maker of Merit - Maker Faire Barcelona (2018-06-16), Award, project: Glassear

## Talks and press

- 2026-11-12 - Algorithms & Arts: Unveiling Social Impact of AI with Bruno Moya (Algorithms & Arts Podcast · Càtedra UAB-Cruïlla) [Link](https://www.youtube.com/watch?v=1IUL85l2Khg)
- 2026-03-04 - GlassMusic by Glassear: optical AR for musicians (4YFN · Mobile World Congress 2026) [Link](https://lnkd.in/p/eMyYG9rD)
- 2025-11-14 - How technology is transforming music (Vibez Festival 2025) [Link](https://www.linkedin.com/feed/update/urn:li:activity:7399441660272844801/)
- 2025-06-12 - Presenting Glassear at Inetum (Inetum · Innovation and startups event) [Link](https://www.linkedin.com/feed/update/urn:li:activity:7339245901778944000/)
- 2025-04-10 - GlassMusic pitch at Pier01 (Tech Barcelona · YOUZ Talent) [Link](https://www.linkedin.com/posts/glassear-bruno_glassmusic-glassmusic-musictech-activity-7316184469344804864-AFur/)
- 2025-03-04 - GlassMusic at 4YFN 2025 (4YFN · Mobile World Congress 2025) [Link](https://www.uab.cat/en/entrepreneurship/agenda/20250303/4yfn)
- 2024-05-15 - Host of the awards ceremony · 2nd Patient73 Game Jam (Patient73 · FECAMM) [Link](https://www.linkedin.com/posts/glassear-bruno_ahir-vem-celebrar-lacte-de-entrega-de-premis-activity-7196966261459689472-01Ax/)
- 2023-12 - Presenting the 2nd Patient73 Game Jam at RCDE (Patient73 · RCD Espanyol de Barcelona) [Link](https://www.linkedin.com/posts/glassear-bruno_gamejam-patient73-games-activity-7143923891642564608-nZ8v)
- 2022-11 - VR/MR/AR, holograms and Glassear: from my bedroom to designing the future (EURUS CONF 2022 · Universidad Tecnológica de Panamá) [Link](https://www.linkedin.com/posts/glassear-bruno_much%C3%ADsimas-gracias-por-el-diploma-sobre-activity-6998189063014866944-M3rj)
- 2022-09 - Future is coming: emerging technologies (COECYS 2022 - University of San Carlos of Guatemala)
- 2021-10-01 - Mixed and Augmented Reality: From my room to designing the future (COECYS - University of San Carlos of Guatemala) [Link](https://www.youtube.com/watch?v=1aZOHzDZcYY)
- 2021-05-12 - Talk to students from Castellet secondary school! (Institut Castellet) [Link](https://www.linkedin.com/posts/glassear-bruno_camino-emprendimiento-path-activity-6798897168301203457-ngmy/)
- 2021-04-29 - Memenginy 2021 Round Table (Memenginy 2021) [Link](https://www.instagram.com/p/COQp85XhXq2/)
- 2020-12-09 - Lecture for students of the Master in BIM Methodology and Management at the UPM (UPM Master Lecture) [Link](https://www.linkedin.com/posts/glassear-bruno_master-en-metodolog%C3%ADa-y-gesti%C3%B3n-bim-etsam-activity-6755058725125419009-hxaY)
- 2020-11-19 - From Maker To Startup (Maker Faire Galicia 2020) [Link](https://makerfairegalicia.com/charlas/de-maker-a-startup)
- 2020-11-19 - Create an augmented reality app in an hour (Maker Faire Galicia 2020) [Link](https://makerfairegalicia.com/talleres/crea-una-app-de-realidad-aumentada-en-una-hora)
- 2020-11-19 - Bruno Moya: from maker at 16 to founder of a startup (El Correo Gallego) [Link](https://www.elcorreogallego.es/santiago/bruno-moya-de-maker-a-los-16-anos-a-fundador-de-una-startup-XX5365077)
- 2020-10-09 - Interview at NexConf (NexConf - UAB Virtual Technology Congress) [Link](https://www.linkedin.com/posts/glassear-bruno_nexconf-realidadmixta-glassear-activity-6722780739852632064-mn0H)
- 2020-09-23 - Why Bruno Moya, a 19-year-old Tech Entrepreneur is more digital than most CTO's, CMO's & CEO's (LinkedIn Article by Nimit Doshi) [Link](https://www.linkedin.com/pulse/why-bruno-moya-19-year-old-tech-entrepreneur-more-digital-nimit-doshi/)
- 2020-09-16 - Article written by me for the 3D Printing and Design magazine (3D Printing and Design) [Link](http://www.3dprintingdesign.es/revista/9/#page/13)
- 2020-03-19 - Democratizing the future of remote work with Glassear (GDG Spain Streaming) [Link](https://youtu.be/GqBkSHWfCRU)
- 2020-02-18 - UAB Technoday (UAB Entrepreneurs Club) [Link](https://twitter.com/EnginyeriaUAB/status/1229756771771781120/photo/1)
- 2019-11-23 - Democratizing the future with Glassear (Devfest ZGZ) [Link](http://gdgzaragoza.es/devfest-2019/)
- 2019-11-10 - Glassear at Google DevFest Lleida 2019 (Google DevFest Lleida) [Link](https://www.youtube.com/watch?v=t9s8PdMX9Pc&feature=emb_title)
- 2019-07-12 - APD Article (APD) [Link](https://www.apd.es/start-ups-aceleradoras-de-cabify-a-airbus/)
- 2019-07-08 - Glassear presentation at the Maker Faire Galicia 2019 professional day (Maker Faire Galicia 2019) [Link](https://www.youtube.com/watch?v=up7EpNcmWZk)
- 2019-07-07 - The technological future is today (ABC) [Link](https://www.abc.es/espana/galicia/abci-futuro-tecnologico-201907070121_noticia.html)
- 2019-07-01 - Regio7 2019 (Regio7) [Link](https://www.regio7.cat/economia/2019/07/02/santpedorenc-bruno-moya-comercialitzara-seves/554386.html)
- 2019-06-24 - Bruno and Glassear at El Economista (El Economista) [Link](https://www.eleconomista.es/aragon/noticias/9958125/06/19/Llega-Glassear-el-primer-dispositivo-de-realidad-mixta-de-bajo-coste-para-interactuar-por-voz-manos-o-vista.html)
- 2019-06-12 - From Garage to Market (Maker Faire Organization) [Link](https://galicia.makerfaire.com/2019/06/12/del-garaje-al-mercado/)
- 2019-03-04 - Glassear at the Mixed Reality event, where's the limit? (GDG Zaragoza) [Link](https://www.youtube.com/watch?v=G6gI9KhwhDI)
- 2019-02-20 - Debate on Artificial Intelligence at CVC (CVC AI Discussion) [Link](http://librarylivinglab.cvc.uab.cat/calendar/experimentai-the-impact-of-artificial-intelligence-in-society/)
- 2019-01-04 - Regio 7 2018 (Regio7) [Link](https://www.regio7.cat/economia/2019/01/05/santpedorenc-17-anys-idea-revolucionaries/519254.html)
- 2018-12-01 - Prize giving to me at Maker Faire Galicia (Maker Faire Galicia 2018) [Link](https://www.youtube.com/watch?v=ygmnUNxPn1Q&feature=emb_logo)
- 2018-11-27 - Robotics, Holograms and 3D Printers: The Best of Maker Faire Galicia (Bit2Geek) [Link](https://bit2geek.com/2018/11/27/robotica-hologramas-e-impressoras-3d-o-melhor-da-maker-faire-galicia/)
- Undated - My appearance on TV3 · Xplorers (TV3 · Xplorers) [Link](https://www.youtube.com/watch?v=XkISH_oiOC0)

## Skills

- **Backend & Distributed Systems:** Python, FastAPI, Node.js, TypeScript, REST APIs, PostgreSQL, Supabase, Celery, RabbitMQ, Fastify, Rust, Tauri, Stripe, PHP, WordPress
- **Frontend:** React, Next.js, Vite, Tailwind CSS, Astro, Flutter, React Three Fiber, Framer Motion, i18next
- **Infrastructure:** Linux, Docker, Proxmox, PostgreSQL operations, Networking, Reverse proxies, Cloud infrastructure, Backup systems, Hetzner, Cloudflare R2, MinIO, n8n (self-hosted), Sentry
- **XR & Spatial Computing:** Unity, AR Foundation, XR Interaction Toolkit, OpenXR, WebXR, Computer Vision, Custom XR hardware, Three.js, Hand tracking, MediaPipe
- **AI tools & integration:** AI agents, Planners, Claude Code, OpenAI Codex, GitHub Copilot, LLM APIs, Agentic Workflows, Tool Calling, MCP, Structured Outputs, Prompt and System Instruction Design, Multi-Agent Workflows, Langfuse, OpenTelemetry, FastMCP, Remote MCP servers (OAuth)
- **Hardware:** Optics, Mechanical prototyping, 3D printing, Electronics integration, Cameras & IMUs, Embedded Linux devices

## Contact

- [Email](mailto:bruno@glassear.com)
- [GitHub](https://github.com/elblogbruno)
- [LinkedIn](https://www.linkedin.com/in/glassear-bruno/)
