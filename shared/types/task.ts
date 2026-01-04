// Task types (will be implemented in Phase 5 - User Story 3)
export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  status: 'To Do' | 'In Progress' | 'Done';
  priority: 'Low' | 'Medium' | 'High' | 'Critical' | null;
  dueDate: string | null;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  position: number;
}
