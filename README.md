<div align="center">

<img src="assets/JunAI_Logo.jpeg" alt="JunAI Logo" width="150" />

### **Your Meeting. Your AI Agent. Everywhere.**

_An intelligent meeting assistant that transforms conversations into actionable insights._

<br />

<!-- Product Capability Badges -->

![AI Powered](https://img.shields.io/badge/AI-Powered-blueviolet?style=for-the-badge)
![Multi Platform](https://img.shields.io/badge/Multi--Platform-Supported-blue?style=for-the-badge)
![AI Agent](https://img.shields.io/badge/Intelligent-AI%20Agent-purple?style=for-the-badge)
![Meeting Summary](https://img.shields.io/badge/Smart-Meeting%20Summary-success?style=for-the-badge)
![Automation](https://img.shields.io/badge/Meeting-Automation-orange?style=for-the-badge)

<!-- Platform & Project Badges -->

![Discord](https://img.shields.io/badge/Discord-Optimal-5865F2?style=for-the-badge&logo=discord&logoColor=white)
![Google Meet](https://img.shields.io/badge/Google%20Meet-Quite%20Optimal-00897B?style=for-the-badge&logo=googlemeet&logoColor=white)
![Zoom](https://img.shields.io/badge/Zoom-Quite%20Optimal-2D8CFF?style=for-the-badge&logo=zoom&logoColor=white)
![Version](https://img.shields.io/badge/Version-1.0.0-zinc?style=for-the-badge)
![License](https://img.shields.io/badge/License-ISC-lightgrey?style=for-the-badge)

</div>

---

**JunAI** is an AI-powered Meeting Assistant and Meeting AI Agent built to capture meeting discussions, transcribe audio, generate structured executive summaries, and organize follow-up tasks and smart reminders in one unified workspace. Going beyond ordinary chat interfaces, JunAI connects directly with meeting platforms, processes multi-speaker audio pipelines, persists structured meeting documents, and dispatches real-time notifications across web and Discord channels.

---

## Why Use JunAI?

Managing meeting recordings, writing manual notes, and tracking follow-up action items across teams is slow and error-prone. JunAI streamlines the entire meeting lifecycle:

| Benefit                       | How JunAI Helps                                                                                                                                 |
| :---------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Smart Meeting Summaries**   | Automatically converts lengthy meeting recordings and transcripts into structured executive summaries, key discussion points, and action items. |
| **Save Time**                 | Eliminates manual note-taking and hours spent re-listening to meeting audio by generating ready-to-share PDF and TXT reports.                   |
| **AI-Powered Productivity**   | Extracts actionable tasks, assignees, deadlines, and priorities directly from meeting discussions into a structured follow-up tracker.          |
| **Multi-Platform Experience** | Supports Discord, Google Meet, and Zoom workflows from a single unified web workspace.                                                          |
| **Task Management**           | Organizes post-meeting to-do items and follow-ups with status tracking, priority badges, and assignee visibility.                               |
| **Smart Reminders**           | Schedules meeting reminders and deadlines with automated background cron checks and real-time notifications.                                    |
| **Easy to Use**               | Clean dark-mode React dashboard with guided step-by-step recording, document browsing, and calendar scheduling.                                 |

---

## Supported Meeting Platforms

JunAI is designed as a multi-platform meeting assistant with varying levels of integration depth depending on each platform's current implementation:

| Platform        | Integration Status | Description                                                                                                                                                                                                   |
| :-------------- | :----------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Discord**     |    **Optimal**     | Full end-to-end bot integration: voice channel discovery, live multi-speaker Opus/PCM recording, FFmpeg WAV merging, local Whisper transcription, Gemini AI summarization, and Discord channel notifications. |
| **Google Meet** | **Quite Optimal**  | OAuth 2.0 authentication with AES-256-GCM encrypted token storage, Meet space creation, session listing, and session transcript summarization via Google Meet APIs.                                           |
| **Zoom**        | **Quite Optimal**  | Supported across the frontend workspace for platform selection, meeting scheduling, history tracking, and UI workflow categorization (backend Zoom SDK/webhook capture is planned).                           |

### Discord — Optimal Integration

Discord is currently JunAI's most optimized and established meeting integration. Through `discord.js` and `@discordjs/voice`, the JunAI bot joins target guild voice channels, tracks active speakers in real time, captures per-user Opus audio streams into PCM segments (`prism-media`), merges and converts them into stereo WAV via `ffmpeg-static`, transcribes speech locally with `audio2textjs`, and generates structured summaries and PDF reports using Google Gemini.

### Google Meet — Quite Optimal Integration

Google Meet extends JunAI's multi-platform capabilities through official Google OAuth 2.0 and `@google-apps/meet` integration. Authenticated users can connect their Google account, create Google Meet spaces directly from JunAI, list recorded Google Meet sessions, and trigger AI summarization on session transcripts. Token credentials are encrypted at rest using AES-256-GCM. _(Note: Real-time headless voice-bot capture is exclusive to Discord and is not implemented for Google Meet.)_

### Zoom — Quite Optimal Integration

Zoom is integrated into JunAI's multi-platform frontend experience, allowing teams to categorize, schedule, and track Zoom meetings alongside Discord and Google Meet sessions in the Dashboard, Recorder setup, Schedule calendar, and History views. _(Note: Automated Zoom cloud webhook and Zoom Meeting SDK audio capture are not yet implemented on the backend.)_

### Platform Images

|                           Discord (Optimal)                            |                          Google Meet (Quite Optimal)                           |                       Zoom (Quite Optimal)                       |
| :--------------------------------------------------------------------: | :----------------------------------------------------------------------------: | :--------------------------------------------------------------: |
| <img src="assets/discord.png" alt="Discord Integration" width="220" /> | <img src="assets/google-meet.png" alt="Google Meet Integration" width="220" /> | <img src="assets/zoom.png" alt="Zoom Integration" width="220" /> |

---

## Core Features

- **AI Meeting Summarization**
  Transcribes meeting audio locally using `audio2textjs` (Whisper `small` model) and sends clean text transcripts to Google Gemini (`@google/genai`) with strict JSON schema output. Produces executive summaries, key points, and action items while filtering out unclear speech-to-text noise. Exports reports to **PDF** (via Puppeteer) and **TXT**.
- **Meeting Session Management & Document History**
  Saves every summarized meeting as a persistent `MeetWise` document with versioned `DocumentHistory` entries (`text` field) in PostgreSQL. Users can browse, search, filter, and inspect full document details and raw AI output.
- **Discord Voice Bot & Audio Pipeline**
  Provides `/discord/status`, `/discord/channels`, `/discord/voice-members`, `/discord/join-voice`, `/discord/start-recording`, and `/discord/stop-recording` endpoints to manage live Discord voice capture and multi-channel PCM-to-WAV conversion.
- **Google Meet OAuth & Session Management**
  Supports OAuth 2.0 connection (`/api/v1/google-meet/auth/url`, `/auth/callback`), Meet space creation (`/create`), session listing (`/sessions`), and transcript summarization (`/sessions/:sessionId/summarize`).
- **Smart Reminders & Calendar Scheduler**
  Full CRUD API (`/api/v1/reminders`) paired with a `node-cron` background scheduler (`reminderScheduler.service.js`) that checks due reminders every minute and dispatches alerts. The frontend includes an interactive calendar with a date/month picker popover.
- **Follow-Up & To-Do List Management**
  Dedicated `FollowUp` and `Task` models (`/api/v1/follow-ups`, `/api/v1/tasks`) for organizing post-meeting action items with priority levels, deadlines, assignees, and completion status.
- **Real-Time Notifications**
  Coordinates database persistence, Socket.IO room/broadcast pushes (`notification:new`, `notification:broadcast`), and Discord channel alerts via `notificationDispatcher.service.js`.
- **Meeting & Chat History**
  Tracks past meeting sessions (`HistoryScreen`) and stores conversational reminder/follow-up threads (`ChatSubReminderHistory` and `ChatReminderHistoryDetail`).
- **User Authentication & Role-Based Access Control (RBAC)**
  JWT access & refresh tokens stored in HttpOnly signed cookies (`cookie-parser`), `bcryptjs` password hashing, cookie-based session refresh (`AuthContext`), and role management (`ADMIN`, `LEAD`, `MEMBER`, `GUEST`).

---

## How JunAI Works

1. **Authenticate & Connect Platform:** Sign in to JunAI using cookie-backed JWT authentication, then select a meeting platform (connect Discord bot to a voice channel or link Google Meet via OAuth 2.0).
2. **Start or Join a Meeting:** Start a recording session on Discord or create/access a Google Meet session.
3. **Capture & Process Audio:** For Discord meetings, JunAI captures per-speaker Opus streams, decodes them to PCM, and merges them into a unified `meeting.wav` file via FFmpeg.
4. **Transcribe & Summarize with AI:** `audio2textjs` transcribes the audio into text locally, and Google Gemini extracts a structured JSON summary (`title`, `date`, `summary`, `keyPoints`, `actionItems`).
5. **Persist & Export Insights:** JunAI stores the document and its history in PostgreSQL (`MeetWise` & `DocumentHistory`) and renders an executive PDF report via Puppeteer.
6. **Automate Follow-Ups & Reminders:** Users review summaries, manage follow-up tasks, and schedule smart reminders that trigger real-time Socket.IO and Discord notifications.

```mermaid
flowchart LR
    A[Meeting Platform<br/>Discord / Google Meet / Zoom] --> B[Session & Audio Capture<br/>Discord Voice / OAuth Meet]
    B --> C[Audio Processing<br/>PCM Merge & FFmpeg WAV]
    C --> D[Local Transcription<br/>audio2textjs Whisper]
    D --> E[AI Summarization<br/>Google Gemini JSON Schema]
    E --> F[Database & Export<br/>PostgreSQL + Puppeteer PDF]
    E --> G[Productivity & Alerts<br/>Tasks, Reminders, Socket.IO & Discord]
```

---

## AI Agent Capabilities

JunAI is built to act as an operational **Meeting AI Agent** rather than a passive Q&A chatbot:

- **Structured Understanding:** Processes raw meeting transcripts and user title hints into strict, schema-validated JSON (`title`, `summary`, `keyPoints`, `actionItems`) while ignoring noisy or unintelligible speech fragments.
- **Automated Pipeline Execution:** Stopping a Discord recording automatically triggers audio finalization, local Whisper transcription, Gemini summarization, database document creation, PDF generation, and notification dispatching in one chained workflow.
- **Background Scheduling & Monitoring:** A `node-cron` scheduler continuously monitors upcoming `Reminder` records every minute and autonomously triggers `dispatchNotification` when deadlines or kickoff times arrive.
- **Cross-Channel Tool & Service Orchestration:** Coordinates multiple backend services—FFmpeg audio processing, Google Meet APIs, Discord Bot messaging, Puppeteer PDF rendering, and Socket.IO real-time events—to complete end-to-end productivity workflows.

---

## Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

- `lucide-react`, `@base-ui/react`, `react-day-picker`, `date-fns`, `socket.io-client`, `class-variance-authority`, `tailwind-merge`

### Backend

![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4.8-010101?style=flat-square&logo=socketdotio&logoColor=white)

- `express`, `nodemon`, `multer`, `node-cron`, `puppeteer`, `cookie-parser`, `dotenv`

### Database & ORM

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7.10-2D3748?style=flat-square&logo=prisma&logoColor=white)

- `@prisma/client`, `@prisma/adapter-pg`, `pg`

### AI / Machine Learning & Audio

![Google Gemini](https://img.shields.io/badge/Google%20Gemini-@google/genai-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Whisper](https://img.shields.io/badge/Whisper-audio2textjs-4B5563?style=flat-square)
![FFmpeg](https://img.shields.io/badge/FFmpeg-ffmpeg--static-007808?style=flat-square&logo=ffmpeg&logoColor=white)

- `@google/genai`, `audio2textjs`, `ffmpeg-static`, `prism-media`

### Authentication & Security

- `jsonwebtoken` (JWT Access & Refresh Tokens), `bcryptjs`, `cookie-parser` (HttpOnly signed cookies), AES-256-GCM encryption for stored Google OAuth tokens

### External APIs & Integrations

- `discord.js`, `@discordjs/voice`, `@discordjs/opus`
- `googleapis`, `@google-apps/meet`, `@google-cloud/local-auth`

### Infrastructure & API Tooling

- Bruno API collection (`bru/`) for testing endpoints
- `scripts/generate_api_docs_pdf.cjs` for API documentation generation

---

## Project Structure

```text
JunAI/
├── assets/                          # Platform illustrations (discord, google-meet, zoom)
├── backend/
│   ├── app.js                       # Express app, Socket.IO, CORS, Discord bot & route setup
│   ├── nodemon.json                 # Nodemon watch/ignore config (ignores uploads/)
│   ├── package.json
│   ├── prisma/
│   │   ├── schema.prisma            # PostgreSQL schema (User, Role, MeetWise, Reminder, FollowUp, Task, etc.)
│   │   ├── seed.js                  # Default roles, admin user, and sample reminder seeder
│   │   └── migrations/              # Prisma migration history
│   └── src/
│       ├── config/                  # Database, Discord, Gemini, Google OAuth, Multer, Socket.IO configs
│       ├── controllers/             # Route controllers (auth, discord, gemini, google-meet, meetwise, reminders, followUp, task, chat, notification, audio2text, user, role)
│       ├── middleware/              # JWT authMiddleware, asyncHandler, errorHandler
│       ├── routes/                  # Modular /api/v1/* Express routers
│       ├── services/                # Business logic, audio merging, FFmpeg, Gemini summarizer, cron scheduler
│       └── utils/                   # Audio2Text utility, JWT helpers, Discord file helpers, response/error utilities
├── bru/                             # Bruno API testing collections (Auth, Chats, Documents, Discord, Reminders, etc.)
├── frontend/
│   ├── package.json
│   ├── vite.config.ts               # Vite config & dev proxy (/api, /discord, /summarize-meeting)
│   └── src/
│       ├── App.tsx                  # Main workspace shell, auth guard & screen navigation
│       ├── context/                 # AuthContext (cookie refresh) & UserContext
│       ├── components/
│       │   ├── layout/              # Sidebar, Topbar, WireframeNavigator
│       │   ├── screens/             # Dashboard, MeetingRecorder, Documents, History, Schedule, FollowUp, Notifications, UsersRbac, Settings, AuthScreens
│       │   └── ui/                  # Reusable UI primitives (button, card, calendar, popover, dialog, table, etc.)
│       ├── presenter/               # Screen presenters (e.g., useSchedulePresenter)
│       ├── services/api/            # Typed fetch API client & domain modules
│       └── types/                   # TypeScript interfaces
└── scripts/
    └── generate_api_docs_pdf.cjs    # Utility script to generate API docs PDF
```

---

## Installation and Getting Started

### Prerequisites

- **Node.js** (v18+ or v20+ recommended)
- **PostgreSQL** (running locally or via a managed instance)
- **npm**
- **Discord Bot Token** _(required for Discord voice recording & notifications)_
- **Google Gemini API Key** _(required for AI summarization)_
- **Google Cloud OAuth Credentials** _(optional, required only for Google Meet integration)_

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd JunAI
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (see [Environment Variables](#environment-variables) below), then sync the database and seed initial data:

```bash
# Push Prisma schema to PostgreSQL
npm run prisma:push

# Generate Prisma Client
npm run prisma:generate

# Seed default roles, admin user, and sample reminder
npm run prisma:seed
```

Start the backend development server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api`, `/discord`, and `/summarize-meeting` requests to `http://localhost:3000` (configurable in `frontend/vite.config.ts`).

---

## Environment Variables

Create `backend/.env` using the following template. **Never commit real secrets or API keys.**

```env
# Server & CORS
PORT=3000
CORS_ORIGIN=http://localhost:5173

# Database
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/new_junai_db?schema=public"

# Authentication & Cookies
ACCESS_TOKEN=YOUR_JWT_ACCESS_SECRET
REFRESH_TOKEN=YOUR_JWT_REFRESH_SECRET
SECRET_COOKIE=YOUR_COOKIE_SIGNING_SECRET

# AI Providers
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
OPEN_AI_API_KEY=YOUR_OPENAI_API_KEY

# Discord Bot Integration
DISCORD_TOKEN=YOUR_DISCORD_BOT_TOKEN
GUILD_ID=YOUR_DISCORD_GUILD_ID
VOICE_CHANNEL_ID=YOUR_DISCORD_VOICE_CHANNEL_ID

# Google Meet OAuth Integration (Optional)
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET
GOOGLE_REDIRECT_URI=http://localhost:3000/api/v1/google-meet/auth/callback
GOOGLE_TOKEN_ENCRYPTION_KEY=YOUR_32_BYTE_BASE64_ENCRYPTION_KEY
```

| Variable                                                            | Purpose                                                                                        |
| :------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------- |
| `PORT`                                                              | Port where the Express backend server listens (default `4000` in code, `3000` for Vite proxy). |
| `CORS_ORIGIN`                                                       | Allowed frontend origin for CORS and Socket.IO (e.g. `http://localhost:5173`).                 |
| `DATABASE_URL`                                                      | PostgreSQL connection string used by Prisma ORM.                                               |
| `ACCESS_TOKEN` / `REFRESH_TOKEN`                                    | Secrets used to sign and verify JWT access and refresh tokens.                                 |
| `SECRET_COOKIE`                                                     | Secret used by `cookie-parser` to sign HttpOnly authentication cookies.                        |
| `GEMINI_API_KEY`                                                    | API key for Google Gemini (`@google/genai`) meeting summarization.                             |
| `OPEN_AI_API_KEY`                                                   | Optional OpenAI API key configured in the backend environment.                                 |
| `DISCORD_TOKEN`                                                     | Discord bot token for connecting to guilds and voice channels.                                 |
| `GUILD_ID` / `VOICE_CHANNEL_ID`                                     | Default Discord server and voice channel IDs for bot operations.                               |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` / `GOOGLE_REDIRECT_URI` | Google OAuth 2.0 credentials for Google Meet API integration.                                  |
| `GOOGLE_TOKEN_ENCRYPTION_KEY`                                       | Base64-encoded 32-byte key used for AES-256-GCM encryption of Google OAuth tokens.             |

---

## Screenshots and Demonstrations

> **Note:** Application screenshots are not yet stored in the repository. Add screenshots to `assets/screenshots/` and replace the placeholders below once captured.

### Dashboard

<!-- TODO: Add Dashboard screenshot (assets/screenshots/dashboard.png) -->

_Placeholder: Overview of recent meetings, quick recorder launch, upcoming schedules, and summary shortcuts (`S-06`)._

### Meeting Session

<!-- TODO: Add Meeting Session screenshot (assets/screenshots/meeting-session.png) -->

_Placeholder: Platform selector, Discord voice channel scanner, live active speaker tracker, and audio processing pipeline (`S-11` to `S-16`)._

### AI Summary

<!-- TODO: Add AI Summary screenshot (assets/screenshots/ai-summary.png) -->

_Placeholder: Gemini-generated meeting summary, key decisions, action items checklist, raw transcript view, and PDF/TXT export (`S-17` to `S-23`)._

### Reminder and To-Do Management

<!-- TODO: Add Reminder and To-Do Management screenshot (assets/screenshots/reminders-todo.png) -->

_Placeholder: Interactive calendar with month/date picker, scheduled meeting agenda, and follow-up task tracker (`S-29` to `S-34`, `S-42`)._

### Platform Integration

<!-- TODO: Add Platform Integration screenshot (assets/screenshots/platform-integration.png) -->

_Placeholder: Discord bot status/channel setup and Google Meet OAuth connection settings._

---

## Roadmap

### Completed

- [x] Full Discord voice channel capture pipeline (Opus $\rightarrow$ PCM $\rightarrow$ FFmpeg WAV)
- [x] Local speech-to-text transcription via `audio2textjs` + Google Gemini structured JSON summarization
- [x] Persistent `MeetWise` & `DocumentHistory` storage in PostgreSQL with PDF (Puppeteer) and TXT export
- [x] Google Meet OAuth 2.0 connection, encrypted token storage, space creation, and session summarization
- [x] Smart reminder scheduling (`node-cron`) and real-time notifications (Socket.IO + Discord)
- [x] Follow-up & To-Do task management APIs and UI
- [x] Cookie-based JWT authentication (`AuthContext`) and RBAC user management

### In Progress

- [ ] Unifying real-time Socket.IO notification listeners across all frontend views
- [ ] Expanding automated test coverage across backend services and frontend components
- [ ] Resolving remaining TypeScript type alignment between mock data and backend DTOs

### Planned

- [ ] Backend Zoom Meeting SDK / Cloud Webhook integration for automated Zoom recording & summarization
- [ ] Live real-time audio capture for Google Meet sessions
- [ ] Expanding AI Agent tool-calling capabilities for autonomous task and calendar actions
- [ ] Additional meeting platform integrations

---

## Contributing

Contributions are welcome! To contribute to JunAI:

1. **Fork** the repository on GitHub.
2. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Commit your changes** with clear, descriptive commit messages:
   ```bash
   git commit -m "feat: add your feature description"
   ```
4. **Push** your branch to your fork:
   ```bash
   git push origin feat/your-feature-name
   ```
5. **Open a Pull Request** describing what was changed and why.

---

## License

This project is licensed under the **ISC License** (as specified in `backend/package.json`).
