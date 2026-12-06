# Opal — AI-Powered Video Recording & Sharing Platform

> A full-stack AI-powered video recording and sharing platform designed for modern outreach, combining real-time video uploads, desktop screen recording, AI-powered insights, team workspaces, and subscription management.

## ✨ Overview

**Opal** is a full-stack SaaS platform that enables users to record, upload, share, and analyze personalized videos for outreach.

The platform supports **real-time chunk-based video uploads**, a dedicated **cross-platform desktop recording application**, AI-generated **titles, summaries, and transcriptions**, team workspaces, real-time viewer notifications, and subscription-based usage limits.

The system is designed with a scalable architecture using **Next.js, Node.js, Socket.io, PostgreSQL, AWS S3, Electron, and OpenAI**.

---

## 🚀 Key Features

### 🎥 Real-Time Video Uploading

* Uploads video in chunks through **WebSockets using Socket.io**.
* Streams chunks directly to **AWS S3** instead of relying on third-party video platforms.
* Supports efficient handling of large video files.

### 🖥️ Cross-Platform Recording

* Dedicated **Electron.js desktop application**.
* Supports:

  * Screen recording
  * Webcam recording
  * System audio recording
* Works across **Windows and macOS**.

### 🤖 AI-Powered Video Insights

* Automatically generates:

  * Video titles
  * Video descriptions
  * Video summaries
* Uses **OpenAI Whisper** for automatic transcription.
* Provides contextual AI interaction through **Voiceflow**.

### 👥 Multi-Tenant Workspaces

* Supports personal and team workspaces.
* Workspace-based access control and permissions.
* Users can switch between different workspaces seamlessly.

### 🔔 Real-Time Viewer Notifications

* Detects when a prospect views a shared video.
* Sends instant notifications to help users follow up at the right time.

### 💳 Subscription & Usage Management

* Integrated with **Stripe** for subscription management.
* Supports Free and Pro tiers.
* Enforces plan-specific limits such as:

  * Monthly video limits
  * Recording quality limits
  * Feature availability

### ⚡ Optimistic UI

* Uses **TanStack React Query** for server-state management and optimistic updates.
* **Redux Toolkit** handles client-side application state.
* Provides a responsive experience with minimal UI latency.

---

## 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │     Next.js Web      │
                    │   App Router + TS    │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    Node.js / API     │
                    │   Express + Prisma   │
                    └───────┬─────┬────────┘
                            │     │
               ┌────────────┘     └─────────────┐
               ▼                                ▼
        ┌──────────────┐                 ┌──────────────┐
        │  Socket.io   │                 │ Neon Postgres│
        │ Real-time    │                 │  Database    │
        └──────┬───────┘                 └──────────────┘
               │
               ▼
        ┌──────────────┐
        │    AWS S3    │
        │ Video Storage│
        └──────┬───────┘
               │
               ▼
        ┌──────────────┐
        │ AWS CloudFront│
        │ CDN Delivery │
        └──────────────┘

        ┌──────────────────────┐
        │ Electron Recording   │
        │ Screen + Camera +    │
        │ System Audio         │
        └──────────┬───────────┘
                   │
                   ▼
              Socket.io
```

---

## 🛠️ Tech Stack

### Frontend

* **Next.js**
* **TypeScript**
* **Tailwind CSS**
* **shadcn/ui**
* **Redux Toolkit**
* **TanStack React Query**

### Desktop Application

* **Electron.js**
* **React**
* **Vite**

### Backend

* **Node.js**
* **Express.js**
* **Socket.io**
* **Prisma ORM**

### Database & Authentication

* **Neon PostgreSQL**
* **Clerk Authentication**

### Cloud Infrastructure

* **AWS S3** — Video storage
* **AWS CloudFront** — Content delivery

### AI & Automation

* **OpenAI** — AI-generated titles, descriptions and summaries
* **OpenAI Whisper** — Video transcription
* **Voiceflow** — Contextual AI assistant

### Payments & Communication

* **Stripe** — Subscription management
* **Nodemailer** — Email notifications

---

## 📁 Project Structure

```text
Opal/
│
├── web/                 # Next.js web application
│   ├── app/
│   ├── components/
│   └── ...
│
├── desktop/             # Electron recording application
│   ├── electron/
│   ├── src/
│   └── ...
│
├── server/              # Express + Socket.io backend
│   ├── controllers/
│   ├── routes/
│   ├── sockets/
│   └── ...
│
├── prisma/              # Database schema & migrations
│   └── schema.prisma
│
└── README.md
```

---

## 🔄 Core Workflow

```text
Record Video
     │
     ▼
Electron Desktop App
     │
     ▼
Video Chunking
     │
     ▼
Socket.io
     │
     ▼
Node.js Backend
     │
     ▼
AWS S3
     │
     ├──────────────► CloudFront
     │
     ▼
AI Processing
     │
     ├──► Whisper → Transcript
     ├──► OpenAI  → Title / Summary
     └──► Voiceflow → AI Interaction
```

---

## 🔐 Authentication & Authorization

* Authentication handled through **Clerk**.
* Workspace-level access control.
* Supports different permission levels for team members.
* Subscription-based feature and usage restrictions.

---

## 💡 Engineering Highlights

* Designed a **real-time chunk upload pipeline** using WebSockets and AWS S3.
* Built a **cross-platform Electron recording client** for screen, webcam, and system audio capture.
* Implemented **AI-powered video processing** for transcription and content generation.
* Designed a **multi-tenant workspace architecture** with role-based permissions.
* Integrated **Stripe subscription management** with plan-specific limits.
* Implemented **optimistic UI updates** for a faster user experience.
* Built the application using a modular **Next.js + Express + PostgreSQL** architecture.

---

## 📌 Future Improvements

* Adaptive video compression and transcoding
* Advanced video analytics
* Custom video thumbnails
* Team-level analytics dashboards
* Additional AI-powered outreach automation
* Improved video processing pipeline with background workers

---

## 👩‍💻 Built With

**Next.js • TypeScript • React • Electron • Node.js • Express • Socket.io • Prisma • PostgreSQL • AWS S3 • CloudFront • OpenAI • Whisper • Voiceflow • Clerk • Stripe • Redux Toolkit • TanStack Query • Tailwind CSS**

---

⭐ If you found this project interesting, consider giving the repository a star!
