import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import mongoose from 'mongoose';
import { WebSocketServer } from 'ws';
import { setWss } from './ws';
import tasksRouter from './routes/tasks';

const app = express();
const server = http.createServer(app);

// ── WebSocket Server ──────────────────────────────────────────────────────────
const wss = new WebSocketServer({ server });
setWss(wss);

wss.on('connection', (socket) => {
  console.log('[WS] Client connected');
  socket.on('close', () => console.log('[WS] Client disconnected'));
  socket.on('error', (err: Error) => console.error('[WS] Error:', err.message));
});

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/tasks', tasksRouter);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// ── MongoDB + Start ───────────────────────────────────────────────────────────
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('ERROR: MONGODB_URI is not set. Copy .env.example to .env and fill in your connection string.');
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('[DB] Connected to MongoDB');
    server.listen(PORT, () => {
      console.log(`[HTTP] Server listening on http://localhost:${PORT}`);
      console.log(`[WS]   WebSocket accepting on ws://localhost:${PORT}`);
    });
  })
  .catch((err: Error) => {
    console.error('[DB] Connection failed:', err.message);
    process.exit(1);
  });
