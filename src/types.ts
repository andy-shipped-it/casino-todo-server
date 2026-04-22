export interface ITask {
  _id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type WsEventName = 'task:created';

export interface WsMessage<T = unknown> {
  event: WsEventName;
  payload: T;
}
