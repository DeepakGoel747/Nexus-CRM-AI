# Nexus CRM AI

**AI-assisted customer relationship management | Final-year engineering project**

Nexus CRM AI is a self-hosted CRM customization that brings customer records, sales activities, workflow automation and conversational AI into a unified workspace. The project is maintained by Deepak Goel and is intended for local development and academic demonstration.

## Features

- Contact and company management
- Sales opportunities and pipeline tracking
- Tasks, notes and customizable record views
- Workflow automation and AI-assisted record operations
- Conversational AI interface with configurable model providers
- Workspace-based organization and authentication
- Light and dark interface themes
- Optional Google OAuth integration, requiring valid local credentials

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Jotai |
| Backend | Node.js, NestJS, TypeScript |
| APIs | GraphQL and REST |
| Data | PostgreSQL, TypeORM |
| Background jobs and cache | Redis, BullMQ |
| AI integration | AI SDK, configurable external model providers |
| Development | Nx, Yarn, Docker |

## Architecture

```mermaid
flowchart TD
    U[User] --> F[React frontend]
    F --> B[NestJS backend]
    B --> P[(PostgreSQL)]
    B --> R[(Redis)]
    R --> W[Background worker]
    W --> P
    B --> A[Configured AI provider]
```

## Local development

### Prerequisites

- Git
- Node.js 26.5.1 or compatible 26.x release
- Yarn 4.18.1 (via Corepack)
- Docker Desktop with PostgreSQL and Redis
- Windows Command Prompt for the included launcher

### 1. Clone and install dependencies

```bash
git clone https://github.com/DeepakGoel747/Nexus-CRM-AI.git
cd Nexus-CRM-AI
corepack enable
yarn install
```

### 2. Configure local services

The included Windows launcher expects an existing PostgreSQL container on port 5433, a database named `twenty_dev`, and a Redis container on port 6379 with a working health check. The container names are specified in the launcher.

Copy the server's `.env.example` to `.env` in its package directory if you have not already configured it. Set the database URL, Redis URL, frontend URL and a strong random application secret. Configure the frontend to use the local backend.

For AI functionality, supply a valid API key for your chosen provider (for example, `GOOGLE_API_KEY`) and select an available model. Google sign-in additionally requires OAuth client credentials and a matching callback URL. Never commit secrets or local environment files.

### 3. Prepare the application

The launcher assumes the backend and worker have already been compiled, frontend dependencies are installed, and the database schema has been initialized. For a new development database, the server's Nx `database:init` target provides schema initialization. Do not reset an existing database.

The repository retains upstream internal package names for build compatibility. Windows-specific build prerequisites may be needed on a fresh machine.

### 4. Launch on Windows

Start Docker Desktop, then run the included [Windows startup script](./start-twenty.bat) from the repository root. It starts the existing database and Redis containers, checks their readiness, and launches the backend, worker and frontend.

| Service | Local address |
| --- | --- |
| CRM interface | http://localhost:3001 |
| Backend | http://localhost:3000 |
| Backend health check | http://localhost:3000/healthz |
| PostgreSQL | localhost:5433 |
| Redis | localhost:6379 |

The launcher is designed for a previously prepared local environment, not a one-command installation on a fresh machine.

## Project status

The project is intended to be demonstrated locally. No public hosted instance is advertised. AI responses and optional OAuth functionality depend on valid credentials and provider availability.

## Maintainer and attribution

Maintained by **Deepak Goel** as a final-year engineering project. Nexus CRM AI is a customized derivative of the [Twenty open-source CRM](https://github.com/twentyhq/twenty), not an independently written replacement for its entire codebase.

## License

See [LICENSE](./LICENSE) for the applicable terms. Most of the project is licensed under AGPLv3, with certain packages under MIT and designated enterprise files subject to separate commercial terms. Original copyright and license notices remain applicable.
