# Casino To-Do — Server

Express + MongoDB + WebSocket back end.

## Setup

```bash
npm install
cp .env.example .env
# Edit .env and paste your MongoDB Atlas connection string
npm run dev   # development (nodemon)
npm start     # production
```

## Environment Variables

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `PORT` | HTTP / WS port (default `3000`) |

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/tasks` | Fetch all tasks (newest first) |
| `POST` | `/api/tasks` | Create a task `{ title: string }` |
| `GET` | `/health` | Health check |

## WebSocket Events

Connect to `ws://localhost:3000`.

The server broadcasts the following JSON messages to all connected clients:

```json
{ "event": "task:created", "payload": { /* Task document */ } }
```
