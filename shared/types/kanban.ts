// Kanban types (will be implemented in Phase 7 - User Story 5)
export interface KanbanColumn {
  id: string;
  projectId: string;
  name: string;
  position: number;
  statusValue: string;
  createdAt: string;
}
