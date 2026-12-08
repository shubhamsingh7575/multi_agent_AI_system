<div align="center">

# 🤖 NexsusAI

### One Workspace. Multiple AI Agents. Endless Possibilities.

A full-stack, multi-agent AI workspace powered by a microservices architecture, combining intelligent conversations, document analysis, code assistance, web search and automated content generation.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

[Features](#-features) · [Architecture](#-system-architecture) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [API](#-api-reference) · [Deployment](#-deployment)

</div>

---

## 📖 Overview

**NexsusAI** brings multiple AI-powered workflows into a unified web application. Users can interact with specialized agents, analyze PDFs and images, generate documents and presentations, and manage conversations from a single interface.

The backend separates authentication, conversation management, AI orchestration and billing into dedicated Express services behind a centralized API gateway.

## ✨ Features

| Capability | Description |
| :--- | :--- |
| 💬 AI Conversations | Intelligent chat with persistent conversation and message history. |
| 🔎 Web Search | Search-powered AI workflows. |
| 💻 Coding Assistant | Code assistance with a Monaco editor interface. |
| 📚 PDF RAG | Upload PDFs and ask document-specific questions using Qdrant vector search. |
| 📄 PDF Generation | Generate PDF documents and store generated files in AWS S3. |
| 📊 PPT Generation | Create presentations through AI-powered workflows. |
| 👁️ Vision | Analyze images using AI vision capabilities. |
| 🔐 Authentication | Firebase Google sign-in and Redis-backed HTTP-only session cookies. |
| 💳 Billing | Razorpay payment integration and plan updates. |
| 🧩 Microservices | Dedicated Auth, Chat, Agent and Billing services behind an API gateway. |

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| Frontend | ![React](https://img.shields.io/badge/React-20232A?logo=react) ![Redux](https://img.shields.io/badge/Redux-764ABC?logo=redux) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) Markdown, Monaco Editor |
| Backend | ![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?logo=express) REST APIs, Microservices |
| Data & Sessions | ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white) ![Redis](https://img.shields.io/badge/Redis-DC382D?logo=redis&logoColor=white) |
| AI & Retrieval | Groq, Google AI, OpenRouter, Tavily, Qdrant |
| Authentication | ![Firebase](https://img.shields.io/badge/Firebase-DD2C00?logo=firebase&logoColor=white) |
| Storage & Payments | ![AWS S3](https://img.shields.io/badge/AWS_S3-569A31?logo=amazons3&logoColor=white) ![Razorpay](https://img.shields.io/badge/Razorpay-02042B?logo=razorpay&logoColor=white) |
| Infrastructure | ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel) ![Render](https://img.shields.io/badge/Render-000000?logo=render) |

## 🏗 System Architecture

```mermaid
flowchart TD
    U[User] --> F[React Frontend / Vercel]
    F --> G[API Gateway / Render]
    G --> A[Auth Service]
    G --> C[Chat Service]
    G --> X[Agent Service]
    G --> B[Billing Service]
    G --> R[(Redis)]
    A --> R
    A --> FB[Firebase]
    A --> M[(MongoDB Atlas)]
    C --> M
    X --> M
    X --> R
    X --> A
    X --> C
    X --> Q[(Qdrant)]
    X --> S[AWS S3]
    X --> AI[AI and Search Providers]
    B --> M
    B --> A
    B --> P[Razorpay]
```

## 📁 Repository Structure

```text
frontend/
  src/components
  src/features
  src/pages
  src/redux
  utils
```

```text
backend/
  gateway/
  services/auth/
  services/chat/
  services/agent/
  services/billing/
  shared/redis/
```

## ⚙️ Microservices

| Service | Local port | Purpose |
| --- | ---: | --- |
| Gateway | 8000 | Public API, CORS, cookies, proxy, auth middleware |
| Auth | 8001 | Firebase verification, users, sessions, credits |
| Chat | 8002 | Conversations and messages |
| Agent | 8003 | AI graph, models, uploads, PDF/PPT/image workflows |
| Billing | 8004 | Razorpay orders and verification |

## 🚀 Getting Started

### Prerequisites

- Node.js 22+
- npm
- Docker Desktop
- MongoDB Atlas
- Firebase project
- Qdrant Cloud
- AWS S3 or S3-compatible storage
- Razorpay account

### Security & Credentials

Never commit:

```text
.env
.env.*
serviceAccountKey.json
MONGODB_URI
REDIS_URL
AWS_ACCESS_KEY_ID
AWS_SECRET_KEY
QDRANT_API_KEY
GROQ_API_KEY
GOOGLE_API_KEY
OPENROUTER_API_KEY
TAVILY_API_KEY
RAZORPAY_KEY_SECRET
```

Create a root .gitignore:

```text
.env
.env.*
node_modules/
dist/
temp/
serviceAccountKey.json
```

If a credential was pushed publicly, rotate it before deleting the file. Deleting a file does not invalidate the old credential.

### Environment Variables

#### backend/gateway/.env

```text
PORT=8000
AUTH_SERVICE=http://localhost:8001
CHAT_SERVICE=http://localhost:8002
AGENT_SERVICE=http://localhost:8003
BILLING_SERVICE=http://localhost:8004
FRONTEND_URL=http://localhost:5173
REDIS_URL=redis://localhost:6379
```

#### backend/services/auth/.env

```text
PORT=8001
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
REDIS_URL=redis://localhost:6379
FRONTEND_URL=http://localhost:5173
```

For local Firebase Admin authentication, keep the service-account file at:

```text
backend/services/auth/serviceAccountKey.json
```

#### backend/services/chat/.env

```text
PORT=8002
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
```

#### backend/services/agent/.env

```text
PORT=8003
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
CHAT_SERVICE=http://localhost:8002
AUTH_SERVICE=http://localhost:8001
REDIS_URL=redis://localhost:6379
GROQ_API_KEY=<your-key>
GOOGLE_API_KEY=<your-key>
OPENROUTER_API_KEY=<your-key>
TAVILY_API_KEY=<your-key>
QDRANT_URL=https://<your-cluster>
QDRANT_API_KEY=<your-key>
AWS_REGION=<region>
AWS_ACCESS_KEY_ID=<access-key>
AWS_SECRET_KEY=<secret-key>
AWS_BUCKET_NAME=<bucket>
```

#### backend/services/billing/.env

```text
PORT=8004
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
AUTH_SERVICE=http://localhost:8001
RAZORPAY_KEY_ID=<your-key>
RAZORPAY_KEY_SECRET=<your-secret>
```

#### frontend/.env

```text
VITE_FIREBASE_API_KEY=<firebase-web-api-key>
VITE_SERVER_URL=http://localhost:8000
VITE_RAZORPAY_KEY_ID=<razorpay-key-id>
```

Never expose backend secrets through VITE variables.

### Local Setup

Install dependencies:

```text
cd frontend
npm install
cd ..\backend\gateway
npm install
cd ..\services\auth
npm install
cd ..\chat
npm install
cd ..\agent
npm install
cd ..\billing
npm install
```

Start Redis:

```text
cd backend
docker compose up -d redis
```

Start each backend service in a separate terminal:

```text
cd backend\gateway
npm run dev
```

```text
cd backend\services\auth
npm run dev
```

```text
cd backend\services\chat
npm run dev
```

```text
cd backend\services\agent
npm run dev
```

```text
cd backend\services\billing
npm run dev
```

Start the frontend:

```text
cd frontend
npm run dev
```

Open http://localhost:5173.

### Production Start

Each backend package uses:

```text
npm start
```

which runs:

```text
node index.js
```

Use npm start in production, not nodemon.

### Docker Builds

The Dockerfiles use backend as the build context. Run from the repository root:

```text
docker build -f backend/gateway/Dockerfile -t nexsusai-gateway backend
docker build -f backend/services/auth/Dockerfile -t nexsusai-auth backend
docker build -f backend/services/chat/Dockerfile -t nexsusai-chat backend
docker build -f backend/services/agent/Dockerfile -t nexsusai-agent backend
docker build -f backend/services/billing/Dockerfile -t nexsusai-billing backend
```

## 🔌 API Reference

The frontend calls the gateway, not individual services.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | /api/me | Current session user |
| POST | /api/auth/login | Firebase token login |
| GET | /api/auth/logout | Logout |
| GET | /api/chat/create-conversation | Create conversation |
| GET | /api/chat/get-conversations | List conversations |
| POST | /api/chat/update-conversation | Update conversation |
| GET | /api/chat/get-messages/:conversationId | Load messages |
| POST | /api/agent/chat | Run an agent request |
| POST | /api/billing/create | Create Razorpay order |
| POST | /api/billing/verify | Verify payment |

Agent multipart fields:

```text
prompt
conversationId
agent
file (optional PDF or image)
```

## ☁️ Deployment

### Vercel — Frontend

Create a Vercel project from the GitHub repository:

```text
Root Directory: frontend
Framework: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

Production variables:

```text
VITE_SERVER_URL=https://<gateway-service>.onrender.com
VITE_FIREBASE_API_KEY=<firebase-web-api-key>
VITE_RAZORPAY_KEY_ID=<razorpay-key>
```

Redeploy Vercel after changing VITE variables because they are embedded at build time.

### Render — Backend

Create one Render Web Service for each backend service.

Common settings for every service:

```text
Language: Docker
Root Directory: backend
Docker Context: .
Build Command: blank
Start Command: blank
```

Render Dockerfile paths:

| Service | Dockerfile path |
| --- | --- |
| Auth | services/auth/Dockerfile |
| Chat | services/chat/Dockerfile |
| Agent | services/agent/Dockerfile |
| Billing | services/billing/Dockerfile |
| Gateway | gateway/Dockerfile |

Render uses the CMD inside each Dockerfile. Do not use local localhost URLs in production.

#### Auth variables

```text
MONGODB_URI=<production-uri>
REDIS_URL=<render-key-value-internal-url>
FRONTEND_URL=https://<your-vercel-domain>
```

Upload a Render Secret File named serviceAccountKey.json. The Firebase Admin configuration reads it from /etc/secrets/serviceAccountKey.json.

#### Chat variables

```text
MONGODB_URI=<production-uri>
```

#### Agent variables

```text
MONGODB_URI=<production-uri>
REDIS_URL=<render-key-value-internal-url>
AUTH_SERVICE=https://<auth-service>.onrender.com
CHAT_SERVICE=https://<chat-service>.onrender.com
GROQ_API_KEY=<key>
GOOGLE_API_KEY=<key>
OPENROUTER_API_KEY=<key>
TAVILY_API_KEY=<key>
QDRANT_URL=https://<cluster>
QDRANT_API_KEY=<key>
AWS_REGION=<region>
AWS_ACCESS_KEY_ID=<key>
AWS_SECRET_KEY=<secret>
AWS_BUCKET_NAME=<bucket>
```

#### Billing variables

```text
MONGODB_URI=<production-uri>
AUTH_SERVICE=https://<auth-service>.onrender.com
RAZORPAY_KEY_ID=<key>
RAZORPAY_KEY_SECRET=<secret>
```

#### Gateway variables

```text
FRONTEND_URL=https://<your-vercel-domain>
REDIS_URL=<render-key-value-internal-url>
AUTH_SERVICE=https://<auth-service>.onrender.com
CHAT_SERVICE=https://<chat-service>.onrender.com
AGENT_SERVICE=https://<agent-service>.onrender.com
BILLING_SERVICE=https://<billing-service>.onrender.com
```

Render provides PORT automatically. Local PORT values 8000–8004 should stay only in local .env files.

## 🔗 External Services

### Firebase

Enable Google under Authentication → Sign-in method. Add the Vercel hostname under Authentication → Settings → Authorized domains. Add only the hostname, such as your-project.vercel.app.

### MongoDB Atlas

Use a dedicated production database user and keep the URI only in Render variables. Review Atlas access history if the URI was ever public.

### Qdrant

QDRANT_URL must start with https:// and QDRANT_API_KEY must belong to the same cluster. A 403 response from /collections means the key is missing, invalid, revoked, or for another cluster.

### AWS S3

The Agent service uses AWS credentials and the bucket name for generated files. Keep them only in Render.

### Razorpay

The Billing service uses the Razorpay ID and secret. The frontend only needs the public key ID.

## 📋 Deployment Checklist

1. Create Render Key Value/Redis.
2. Deploy Auth.
3. Deploy Chat.
4. Deploy Agent.
5. Deploy Billing.
6. Deploy Gateway.
7. Put the Gateway URL into Vercel as VITE_SERVER_URL.
8. Add the Vercel domain to Firebase Authorized Domains.
9. Set FRONTEND_URL in Auth and Gateway to the Vercel URL.
10. Redeploy Vercel and test login, chat, PDF analysis, file generation, and billing.

## 🧰 Troubleshooting

### /api/me returns 400 before login

This is expected when no session cookie exists. After successful login it should return 200.

### Google popup errors

- auth/cancelled-popup-request means multiple popup requests were started.
- auth/popup-closed-by-user means the popup closed before authentication completed.
- auth/unauthorized-domain means the exact Vercel hostname is missing from Firebase.
- ERR_CONNECTION_CLOSED can be caused by browser extensions, VPN, network filtering, API-key restrictions, or blocked Google requests.

### Auth exits with Unexpected end of JSON input

The Render Secret File serviceAccountKey.json is empty or incomplete. Paste the complete JSON content and redeploy Auth.

### Qdrant returns 403

Verify QDRANT_URL includes https:// and that QDRANT_API_KEY belongs to the same Qdrant cluster.

### Production still calls localhost

Replace all production service URLs with their Render URLs. Keep localhost values only in local .env files.

## 📜 License

Add the license you intend to use before publishing the project for reuse. Without a license, default copyright law applies.

---

<div align="center">

**Built by Shubham Singh**

If you find this project interesting, consider giving the repository a ⭐.

</div>
