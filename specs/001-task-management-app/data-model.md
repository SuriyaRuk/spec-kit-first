# Data Model: Task Management Application

**Feature**: Task Management Application
**Branch**: `001-task-management-app`
**Created**: 2026-01-04

## Overview

This document defines the data entities, their attributes, relationships, and validation rules for the task management application. The data model supports user authentication, project organization, task management, team collaboration, and Kanban board visualization.

## Entity Definitions

### User

Represents an individual with an account in the system.

**Attributes:**
- `id` (UUID, primary key): Unique identifier
- `email` (string, unique, required): User's email address, used for login and notifications
- `password_hash` (string, required): Securely hashed password (never store plain text)
- `display_name` (string, required): User's display name shown in UI
- `created_at` (timestamp, required): Account creation date
- `last_login` (timestamp, nullable): Last successful login timestamp
- `is_active` (boolean, default: true): Account active status

**Validation Rules:**
- Email must be valid format (RFC 5322)
- Email must be unique across all users
- Display name: 1-100 characters
- Password: minimum 8 characters (enforced at application layer before hashing)

**Relationships:**
- One user can own many projects (as owner)
- One user can be a member of many projects (via ProjectMembership)
- One user can be assigned to many tasks (via TaskAssignment)
- One user can create many tasks

**Indexes:**
- Primary: `id`
- Unique: `email`
- Index: `created_at` (for user analytics)

---

### Project

Represents a workspace for organizing related tasks.

**Attributes:**
- `id` (UUID, primary key): Unique identifier
- `name` (string, required): Project name
- `description` (text, nullable): Project description
- `owner_id` (UUID, foreign key → User.id, required): Project creator/owner
- `created_at` (timestamp, required): Project creation date
- `updated_at` (timestamp, required): Last modification timestamp
- `is_archived` (boolean, default: false): Archive status

**Validation Rules:**
- Name: 1-200 characters, required
- Description: 0-2000 characters, optional
- Owner must be a valid user

**Relationships:**
- One project belongs to one owner (User)
- One project has many members (via ProjectMembership)
- One project contains many tasks
- One project has many Kanban columns

**Indexes:**
- Primary: `id`
- Foreign key: `owner_id`
- Index: `updated_at` (for sorting by recent activity)
- Index: `is_archived` (for filtering active projects)

**Business Rules:**
- Project owner is automatically added as a member
- Archived projects are hidden from default views but data is preserved
- Deleting a project requires confirmation and affects all related tasks

---

### Task

Represents a single work item within a project.

**Attributes:**
- `id` (UUID, primary key): Unique identifier
- `project_id` (UUID, foreign key → Project.id, required): Parent project
- `title` (string, required): Task title
- `description` (text, nullable): Detailed task description
- `status` (enum, required): Current status (To Do, In Progress, Done)
- `priority` (enum, nullable): Priority level (Low, Medium, High, Critical)
- `due_date` (date, nullable): Optional due date
- `created_by` (UUID, foreign key → User.id, required): Task creator
- `created_at` (timestamp, required): Creation timestamp
- `updated_at` (timestamp, required): Last modification timestamp
- `position` (integer, required): Position within Kanban column for ordering

**Validation Rules:**
- Title: 1-500 characters, required
- Description: 0-10000 characters, optional
- Status: must be one of (To Do, In Progress, Done)
- Priority: must be one of (Low, Medium, High, Critical) or null
- Due date: cannot be in the past (enforced at creation, warnings for overdue)
- Position: non-negative integer

**Relationships:**
- One task belongs to one project
- One task created by one user
- One task can be assigned to zero or one user (via TaskAssignment)

**Indexes:**
- Primary: `id`
- Foreign keys: `project_id`, `created_by`
- Composite: (`project_id`, `status`, `position`) for Kanban board queries
- Index: `due_date` (for overdue task queries)

**State Transitions:**
- To Do → In Progress → Done (typical flow)
- Any status can transition to any other status (user can move backward)
- Status change triggers real-time update to all project viewers

---

### ProjectMembership

Represents the relationship between users and projects (many-to-many).

**Attributes:**
- `id` (UUID, primary key): Unique identifier
- `project_id` (UUID, foreign key → Project.id, required): Project reference
- `user_id` (UUID, foreign key → User.id, required): User reference
- `role` (enum, required): Member role (owner, member)
- `joined_at` (timestamp, required): When user joined the project
- `invitation_status` (enum, required): Invitation state (pending, accepted, declined)
- `invited_by` (UUID, foreign key → User.id, nullable): Who sent the invitation

**Validation Rules:**
- One user can only have one membership record per project (unique constraint on `project_id` + `user_id`)
- Role: must be one of (owner, member)
- Invitation status: must be one of (pending, accepted, declined)

**Relationships:**
- One membership belongs to one project
- One membership belongs to one user
- One membership may reference who invited them (User)

**Indexes:**
- Primary: `id`
- Unique composite: (`project_id`, `user_id`)
- Foreign keys: `project_id`, `user_id`, `invited_by`
- Index: `invitation_status` (for pending invitation queries)

**Business Rules:**
- Project owner automatically has a membership with role="owner" and status="accepted"
- Members with status="pending" cannot access project until they accept invitation
- Declining invitation removes the membership record
- Removing a member revokes all their task assignments in that project

---

### TaskAssignment

Represents the assignment of a task to a specific user.

**Attributes:**
- `id` (UUID, primary key): Unique identifier
- `task_id` (UUID, foreign key → Task.id, required): Task reference
- `assignee_id` (UUID, foreign key → User.id, required): Assigned user
- `assigned_at` (timestamp, required): Assignment timestamp
- `assigned_by` (UUID, foreign key → User.id, required): Who made the assignment
- `notification_sent` (boolean, default: false): Whether notification was delivered

**Validation Rules:**
- One task can only have one active assignment (unique constraint on `task_id`)
- Assignee must be a member of the task's project

**Relationships:**
- One assignment belongs to one task
- One assignment references one assignee (User)
- One assignment references who assigned it (User)

**Indexes:**
- Primary: `id`
- Unique: `task_id` (one assignee per task)
- Foreign keys: `task_id`, `assignee_id`, `assigned_by`
- Index: `assignee_id` (for "my tasks" queries)

**Business Rules:**
- Assigning a task triggers notification to assignee
- Removing a user from project clears all their task assignments
- Re-assigning updates the existing record (maintains assignment history via updated timestamp)

---

### KanbanColumn

Represents a customizable status column in the Kanban board view.

**Attributes:**
- `id` (UUID, primary key): Unique identifier
- `project_id` (UUID, foreign key → Project.id, required): Parent project
- `name` (string, required): Column display name
- `position` (integer, required): Column order (left to right)
- `status_value` (enum, required): Associated task status (To Do, In Progress, Done, Custom)
- `created_at` (timestamp, required): Creation timestamp

**Validation Rules:**
- Name: 1-50 characters, required
- Position: non-negative integer
- One project cannot have duplicate column names (unique constraint on `project_id` + `name`)
- Column positions within a project must be unique

**Relationships:**
- One column belongs to one project
- Tasks are grouped in columns by matching their status to column's `status_value`

**Indexes:**
- Primary: `id`
- Foreign key: `project_id`
- Unique composite: (`project_id`, `name`)
- Composite: (`project_id`, `position`) for column ordering

**Business Rules:**
- New projects get default columns: "To Do" (position 0), "In Progress" (position 1), "Done" (position 2)
- Project owners can add custom columns with custom status values
- Deleting a column does not delete tasks; tasks revert to default status mapping
- Reordering columns updates position values for all affected columns

---

## Relationships Summary

```
User (1) ──────< (many) ProjectMembership (many) >────── (1) Project
  │                                                           │
  │ creates                                                   │ contains
  │                                                           │
  └──────────────────────> (many) Task <──────────────────────┘
                              │
                              │ assigned via
                              │
                         TaskAssignment (1:1)
                              │
                              └──────> User (assignee)

Project (1) ──────< (many) KanbanColumn
```

## Query Patterns

### Common Queries

1. **Get all projects for a user** (dashboard):
   ```
   SELECT p.* FROM projects p
   JOIN project_memberships pm ON p.id = pm.project_id
   WHERE pm.user_id = ? AND pm.invitation_status = 'accepted'
   AND p.is_archived = false
   ORDER BY p.updated_at DESC
   ```

2. **Get all tasks in a project** (Kanban board):
   ```
   SELECT t.*, u.display_name as assignee_name
   FROM tasks t
   LEFT JOIN task_assignments ta ON t.id = ta.task_id
   LEFT JOIN users u ON ta.assignee_id = u.id
   WHERE t.project_id = ?
   ORDER BY t.status, t.position
   ```

3. **Get tasks assigned to a user** (my tasks):
   ```
   SELECT t.*, p.name as project_name
   FROM tasks t
   JOIN task_assignments ta ON t.id = ta.task_id
   JOIN projects p ON t.project_id = p.id
   WHERE ta.assignee_id = ?
   ORDER BY t.due_date ASC NULLS LAST
   ```

4. **Get project members**:
   ```
   SELECT u.*, pm.role
   FROM users u
   JOIN project_memberships pm ON u.id = pm.user_id
   WHERE pm.project_id = ? AND pm.invitation_status = 'accepted'
   ORDER BY pm.role DESC, u.display_name
   ```

### Performance Considerations

- Use composite indexes for common filter combinations (project_id + status, assignee_id + status)
- Implement pagination for tasks when project exceeds 100 tasks
- Cache active project memberships to avoid repeated joins on authorization checks
- Use database triggers or application events to update `updated_at` timestamps
- Consider materialized views for dashboard aggregations (task counts, overdue counts)

## Data Integrity

### Referential Integrity
- All foreign keys enforce CASCADE on parent delete for dependent records
- User deletion cascades to their memberships, created tasks, and assignments
- Project deletion cascades to all tasks, memberships, columns, and assignments

### Constraints
- Unique email addresses per user
- Unique (project_id, user_id) per membership
- Unique task_id per assignment (one assignee per task)
- Unique (project_id, name) per column
- Positive values for position fields

### Validation
- Email format validation (application layer + database CHECK constraint)
- Enum value validation for status, priority, role, invitation_status
- Date validation (due_date warnings for past dates)
- Authorization checks before allowing task assignments (assignee must be project member)

## Migration Strategy

When implementing this data model:

1. **Phase 1** (P1-P3 user stories): User, Project, Task entities with basic relationships
2. **Phase 2** (P4): ProjectMembership, TaskAssignment entities for collaboration
3. **Phase 3** (P5): KanbanColumn entity for customizable boards
4. **Indexes**: Add after entities created, measure query performance to optimize
5. **Migrations**: Use migration framework (Alembic/Prisma/etc) to version schema changes

Each phase should include database migration scripts that are reversible (up/down migrations).
