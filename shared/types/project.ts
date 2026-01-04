// Project types (will be implemented in Phase 4 - User Story 2)
export interface Project {
  id: string;
  name: string;
  description: string | null;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  isArchived: boolean;
}
