import { WebSocketServer, WebSocket } from 'ws';
import { WsEventName, WsMessage } from './types';

let wss: WebSocketServer | null = null;

export function setWss(instance: WebSocketServer): void {
  wss = instance;
}

export function broadcast<T>(event: WsEventName, payload: T): void {
  if (!wss) return;
  const message: WsMessage<T> = { event, payload };
  const serialised = JSON.stringify(message);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(serialised);
    }
  });
}
