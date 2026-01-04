# WebSocket Events: Task Management Application

**Feature**: Task Management Application
**Branch**: `001-task-management-app`
**Created**: 2026-01-04
**Protocol**: Socket.io

## Overview

This document defines all real-time WebSocket events for collaborative features. Socket.io is used for bi-directional communication between clients and server, with room-based broadcasting for project-specific updates.

## Connection & Authentication

### Client → Server: `connect`

Emitted automatically by Socket.io when connection is established.

**Handler**: Server authenticates via JWT from initial WebSocket handshake.

```typescript
// Client
const socket = io('http://localhost:3000', {
  auth: {
    token: accessToken // JWT from HTTP-only cookie or localStorage
  }
});
```

### Server → Client: `connect_error`

Emitted when authentication fails.

```typescript
{
  message: string; // Error description
  code: string;    // Error code (e.g., "AUTH_FAILED")
}
```

### Client → Server: `disconnect`

Emitted automatically when client disconnects.

---

## Room Management

### Client → Server: `joinProject`

Join a project room to receive real-time updates for that project.

**Payload**:
```typescript
{
  projectId: string; // UUID
}
```

**Response** (acknowledgment):
```typescript
{
  success: boolean;
  message?: string;
  projectId?: string;
  memberCount?: number; // Number of currently connected members
}
```

**Error Responses**:
- `403`: User is not a member of this project
- `404`: Project not found

### Client → Server: `leaveProject`

Leave a project room.

**Payload**:
```typescript
{
  projectId: string; // UUID
}
```

**Response** (acknowledgment):
```typescript
{
  success: boolean;
}
```

---

## Task Events

### Client → Server: `task:create`

Create a new task (emitted as alternative to REST API for real-time UX).

**Payload**:
```typescript
{
  projectId: string;
  title: string;
  description?: string;
  status?: "To Do" | "In Progress" | "Done";
  priority?: "Low" | "Medium" | "High" | "Critical";
  dueDate?: string; // ISO 8601 date
  assigneeId?: string;
}
```

**Response** (acknowledgment):
```typescript
{
  success: boolean;
  task?: {
    id: string;
    projectId: string;
    title: string;
    description?: string;
    status: string;
    priority?: string;
    dueDate?: string;
    createdBy: string;
    assignee?: User;
    createdAt: string;
    updatedAt: string;
    position: number;
  };
  error?: string;
}
```

### Server → Client: `task:created`

Broadcast to all project room members when a task is created.

**Payload**:
```typescript
{
  task: {
    id: string;
    projectId: string;
    title: string;
    description?: string;
    status: string;
    priority?: string;
    dueDate?: string;
    createdBy: string;
    creator: User;
    assignee?: User;
    createdAt: string;
    updatedAt: string;
    position: number;
  };
  createdBy: {
    id: string;
    displayName: string;
  };
}
```

### Client → Server: `task:update`

Update an existing task.

**Payload**:
```typescript
{
  taskId: string;
  updates: {
    title?: string;
    description?: string;
    status?: "To Do" | "In Progress" | "Done";
    priority?: "Low" | "Medium" | "High" | "Critical";
    dueDate?: string | null;
    assigneeId?: string | null;
    position?: number;
  };
}
```

**Response** (acknowledgment):
```typescript
{
  success: boolean;
  task?: Task;
  error?: string;
}
```

### Server → Client: `task:updated`

Broadcast to all project room members when a task is updated.

**Payload**:
```typescript
{
  taskId: string;
  task: Task; // Full updated task object
  changes: {
    field: string;
    oldValue: any;
    newValue: any;
  }[];
  updatedBy: {
    id: string;
    displayName: string;
  };
}
```

### Client → Server: `task:delete`

Delete a task.

**Payload**:
```typescript
{
  taskId: string;
}
```

**Response** (acknowledgment):
```typescript
{
  success: boolean;
  error?: string;
}
```

### Server → Client: `task:deleted`

Broadcast to all project room members when a task is deleted.

**Payload**:
```typescript
{
  taskId: string;
  projectId: string;
  deletedBy: {
    id: string;
    displayName: string;
  };
}
```

### Server → Client: `task:assigned`

Sent specifically to the newly assigned user when a task is assigned to them.

**Payload**:
```typescript
{
  task: Task;
  project: {
    id: string;
    name: string;
  };
  assignedBy: {
    id: string;
    displayName: string;
  };
}
```

---

## Kanban Board Events

### Client → Server: `task:move`

Move a task to a different column (status) and/or reorder within column.

**Payload**:
```typescript
{
  taskId: string;
  newStatus: "To Do" | "In Progress" | "Done";
  newPosition: number;
}
```

**Response** (acknowledgment):
```typescript
{
  success: boolean;
  task?: Task;
  error?: string;
}
```

### Server → Client: `task:moved`

Broadcast to all project room members when a task is moved on Kanban board.

**Payload**:
```typescript
{
  taskId: string;
  oldStatus: string;
  newStatus: string;
  oldPosition: number;
  newPosition: number;
  task: Task; // Full task object with updated status/position
  movedBy: {
    id: string;
    displayName: string;
  };
}
```

### Client → Server: `column:create`

Create a custom Kanban column (owner only).

**Payload**:
```typescript
{
  projectId: string;
  name: string;
  statusValue: "To Do" | "In Progress" | "Done" | "Custom";
  position?: number;
}
```

**Response** (acknowledgment):
```typescript
{
  success: boolean;
  column?: KanbanColumn;
  error?: string;
}
```

### Server → Client: `column:created`

Broadcast to all project room members when a column is created.

**Payload**:
```typescript
{
  column: KanbanColumn;
  createdBy: {
    id: string;
    displayName: string;
  };
}
```

### Client → Server: `column:update`

Update column (name or position).

**Payload**:
```typescript
{
  columnId: string;
  updates: {
    name?: string;
    position?: number;
  };
}
```

**Response** (acknowledgment):
```typescript
{
  success: boolean;
  column?: KanbanColumn;
  error?: string;
}
```

### Server → Client: `column:updated`

Broadcast to all project room members when a column is updated.

**Payload**:
```typescript
{
  columnId: string;
  column: KanbanColumn;
  updatedBy: {
    id: string;
    displayName: string;
  };
}
```

### Client → Server: `column:delete`

Delete a custom column (owner only, cannot delete defaults).

**Payload**:
```typescript
{
  columnId: string;
}
```

**Response** (acknowledgment):
```typescript
{
  success: boolean;
  error?: string;
}
```

### Server → Client: `column:deleted`

Broadcast to all project room members when a column is deleted.

**Payload**:
```typescript
{
  columnId: string;
  projectId: string;
  deletedBy: {
    id: string;
    displayName: string;
  };
}
```

---

## Project Membership Events

### Server → Client: `member:joined`

Broadcast to all project room members when a new member joins the project.

**Payload**:
```typescript
{
  projectId: string;
  member: {
    id: string;
    userId: string;
    user: User;
    role: "owner" | "member";
    joinedAt: string;
  };
}
```

### Server → Client: `member:removed`

Broadcast to all project room members when a member is removed.

**Payload**:
```typescript
{
  projectId: string;
  userId: string;
  membershipId: string;
  removedBy: {
    id: string;
    displayName: string;
  };
}
```

---

## Presence & Collaboration Awareness

### Client → Server: `presence:viewing`

Indicate that user is currently viewing a specific task.

**Payload**:
```typescript
{
  taskId: string;
}
```

### Server → Client: `presence:userViewing`

Broadcast to project room when another user starts viewing a task.

**Payload**:
```typescript
{
  taskId: string;
  user: {
    id: string;
    displayName: string;
  };
}
```

### Client → Server: `presence:editing`

Indicate that user is actively editing a specific task.

**Payload**:
```typescript
{
  taskId: string;
}
```

### Server → Client: `presence:userEditing`

Broadcast to project room when another user starts editing a task.

**Payload**:
```typescript
{
  taskId: string;
  user: {
    id: string;
    displayName: string;
  };
}
```

### Client → Server: `presence:stopEditing`

Indicate that user stopped editing a task.

**Payload**:
```typescript
{
  taskId: string;
}
```

### Server → Client: `presence:userStoppedEditing`

Broadcast when a user stops editing a task.

**Payload**:
```typescript
{
  taskId: string;
  userId: string;
}
```

---

## Error Events

### Server → Client: `error`

Generic error event for unhandled errors.

**Payload**:
```typescript
{
  message: string;
  code?: string;
  details?: any;
}
```

### Server → Client: `unauthorized`

Emitted when user attempts an action they're not authorized for.

**Payload**:
```typescript
{
  action: string; // The attempted action
  message: string;
  requiredRole?: "owner" | "member";
}
```

---

## Implementation Notes

### Room Structure

Projects use room names in the format: `project:{projectId}`

```typescript
// Server-side
socket.join(`project:${projectId}`);

// Broadcasting to room
io.to(`project:${projectId}`).emit('task:created', payload);

// Broadcasting to room except sender
socket.to(`project:${projectId}`).emit('task:updated', payload);
```

### Acknowledgments

All client-to-server events support acknowledgments for request-response pattern:

```typescript
// Client
socket.emit('task:create', payload, (response) => {
  if (response.success) {
    console.log('Task created:', response.task);
  } else {
    console.error('Error:', response.error);
  }
});
```

### Reconnection Handling

Socket.io automatically handles reconnection. On reconnect:

1. Client re-authenticates with JWT
2. Client re-joins project rooms
3. Server sends `project:sync` event with current state

```typescript
// Client-side reconnection
socket.on('connect', () => {
  // Re-join active projects
  activeProjects.forEach(projectId => {
    socket.emit('joinProject', { projectId });
  });
});
```

### Performance Considerations

- Maximum 50 concurrent users per project room (monitored via `memberCount`)
- Debounce rapid task updates (position changes during drag) on client-side
- Use acknowledgments sparingly; prefer fire-and-forget for non-critical updates
- Compress large payloads (Socket.io handles this automatically)

### Security

- All events verify user is authenticated and has project membership
- Owner-only actions (columns, member removal) enforce role check
- Payload validation on server-side before broadcasting
- Rate limiting on event emissions (prevent spam)

### Type Safety

```typescript
// Shared types between client and server
interface ServerToClientEvents {
  'task:created': (payload: TaskCreatedPayload) => void;
  'task:updated': (payload: TaskUpdatedPayload) => void;
  'task:deleted': (payload: TaskDeletedPayload) => void;
  // ... all server→client events
}

interface ClientToServerEvents {
  'task:create': (payload: CreateTaskPayload, callback: (response: TaskResponse) => void) => void;
  'task:update': (payload: UpdateTaskPayload, callback: (response: TaskResponse) => void) => void;
  // ... all client→server events
}

// Typed socket
const io: Server<ClientToServerEvents, ServerToClientEvents> = new Server(httpServer);
```
