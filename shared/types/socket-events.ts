// Socket.io event types (will be implemented in Phase 8 - User Story 6)
export interface ServerToClientEvents {
  'task:created': (payload: any) => void;
  'task:updated': (payload: any) => void;
  'task:deleted': (payload: any) => void;
}

export interface ClientToServerEvents {
  'task:create': (payload: any, callback: (response: any) => void) => void;
  'task:update': (payload: any, callback: (response: any) => void) => void;
  joinProject: (payload: { projectId: string }) => void;
}
