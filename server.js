import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 3001;

const server = http.createServer((req, res) => {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Healthcheck
  if (req.url === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'healthy', service: 'BBS SignFlow Dispatcher', timestamp: new Date().toISOString() }));
    return;
  }

  // Dual-Signer Dispatch Endpoint
  if (req.url === '/api/dispatch' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const { documentId, supervisorName, supervisorEmail, note } = payload;
        if (!supervisorEmail || !supervisorName) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'supervisorName and supervisorEmail are required' }));
          return;
        }

        const dispatchToken = `bbs_sign_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
        console.log(`[BBS SignFlow] Dispatched signing request to ${supervisorEmail} for doc ${documentId}`);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          dispatchToken,
          supervisorEmail,
          status: 'queued',
          message: `Signing invitation queued for ${supervisorName} (${supervisorEmail})`
        }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Failed to process dispatch request' }));
      }
    });
    return;
  }

  // Fallback
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`BBS SignFlow server running on http://localhost:${PORT}`);
});
