# BBS SignFlow Production Operations Runbook

## System Architecture
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, `pdf-lib`, `react-pdf`, HTML5 Canvas signature pad.
- **Form Catalog**: Official California BBS pre-loaded templates (`BBS_Weekly_Summary_Log.pdf`, `Experience_Verification_Form_EVF.pdf`, `Supervision_Agreement.pdf`).
- **Backend Dispatch Service**: Node.js microservice (`server.js`) handling dual-signer invitations.

## Development & Deployment

### 1. Local Development
```bash
# Verify TypeScript compilation
npx tsc --noEmit

# Start dual-signer dispatch service
node server.js
```

### 2. Vercel SPA Deployment
```bash
npx vercel deploy --prod
```

### 3. Docker Deployment
```bash
docker-compose up -d --build
curl http://localhost:3001/api/health
```

## API Endpoints
- `GET /api/health`: Health status.
- `POST /api/dispatch`: Queues supervisor digital signing invite email.
