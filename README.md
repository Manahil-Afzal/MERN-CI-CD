# MERN-CI-CD

This project demonstrates a **MERN application with CI/CD using GitHub Actions** + **Docker** + **SSH deployment**.

---

## 1) Architecture (high level)

- **Client (React/Vite)**
  - UI calls the backend API.
  - Client tests run during CI.
  - Docker builds the production frontend bundle.

- **Server (Node/Express + MongoDB)**
  - REST API (e.g., `/api/health`, `/api/items`).
  - MongoDB connection is configured using environment variables.
  - Server tests run during CI.
  - Docker runs the Express server.

- **CI/CD (GitHub Actions)**
  - On every push/PR:
    1. Install dependencies
    2. Run **client tests**
    3. Run **server tests**
    4. Build Docker images for `client` and `server`
    5. Push images to **GHCR**
  - After success:
    - Deploy via **SSH** using repository secrets and a remote `docker-compose.yml` pattern.

---

## 2) Folder structure

```text
MERN-CI-CD/
  client/
    src/
    public/
    package.json
    Dockerfile
    vite.config.*
  server/
    src/
    package.json
    Dockerfile
  .github/
    workflows/
      deploy.yaml
  README.md
  TODO.md
```

---

## 3) Tech stack

- **React** (Vite)
- **Node.js / Express**
- **MongoDB**
- **Jest + Supertest** (server tests)
- **Vitest** (client tests)
- **Docker**
- **GitHub Actions** (CI/CD)

---

## 4) Environment variables

### Server environment variables

Create a `.env` file in **server/** or pass variables via Docker/CI.

```bash
PORT=5000
MONGODB_URI=mongodb://mongo:27017/mern
NODE_ENV=production
```

### Client environment variables

For API base URL:

```bash
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 5) Docker setup

Each side has its own Dockerfile.

- `client/Dockerfile`
  - Builds the React app and serves it from a lightweight server image.

- `server/Dockerfile`
  - Installs production dependencies and starts Express.

> Note: This repo does **not** include Docker Compose by default unless you add it later.

---

## 6) GitHub Actions workflow (`.github/workflows/deploy.yaml`)

### Required GitHub secrets

The workflow needs these repository secrets:

1. **SSH for deployment**
   - `SSH_HOST` (example: `203.0.113.10`)
   - `SSH_USER` (example: `ubuntu`)
   - `SSH_KEY` (private key content, add in GitHub as secret)

2. **GHCR authentication**
   - GHCR login uses `GITHUB_TOKEN` by default (no extra secret required in most cases).

3. **(Optional but recommended) Mongo & app runtime variables on the remote host**
   - The deploy script expects a remote `docker-compose.yml` or will pull/present images.

### What the workflow does

- Runs tests
- Builds and pushes images
- SSH deploys by pulling images on the server

---

## 7) Remote deployment expectations (SSH)

On the remote host, you should have a directory (example: `~/mern-cicd`) where docker-compose runs.

A typical remote `docker-compose.yml` pattern:

```yaml
services:
  mongo:
    image: mongo:7
    restart: unless-stopped
    volumes:
      - mongo_data:/data/db

  server:
    image: ghcr.io/<OWNER>/mern-cicd-server:${GITHUB_SHA}
    restart: unless-stopped
    environment:
      - PORT=5000
      - MONGODB_URI=mongodb://mongo:27017/mern

  client:
    image: ghcr.io/<OWNER>/mern-cicd-client:${GITHUB_SHA}
    restart: unless-stopped
    ports:
      - "3000:80"

volumes:
  mongo_data:
```

Workflow will SSH and execute a compose pull/up sequence.

---

## 8) How to push to GitHub

```bash
# Create repository locally
echo "# MERN-CI-CD" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Manahil-Afzal/MERN-CI-CD.git
git push -u origin main

# Or push existing repository
git remote add origin https://github.com/Manahil-Afzal/MERN-CI-CD.git
git branch -M main
git push -u origin main
```

---

## 9) Notes

- Tests are required to pass before deployment.
- If the remote deploy environment is not ready, CI builds/tests will still run and pass.

