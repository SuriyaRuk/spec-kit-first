// Membership types (will be implemented in Phase 6 - User Story 4)
export interface ProjectMembership {
  id: string;
  projectId: string;
  userId: string;
  role: 'owner' | 'member';
  joinedAt: string;
  invitationStatus: 'pending' | 'accepted' | 'declined';
}
