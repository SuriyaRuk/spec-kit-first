# Tasks: Task Management Application

**Input**: Design documents from `/specs/001-task-management-app/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Not explicitly requested in feature specification. Tasks focus on implementation only.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `- [ ] [ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

Per plan.md, this is a web application with:
- Backend: `backend/src/`, `backend/tests/`
- Frontend: `frontend/src/`, `frontend/tests/`
- Shared types: `shared/types/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create root project structure with backend/, frontend/, shared/ directories
- [ ] T002 [P] Initialize backend Node.js project with package.json, TypeScript, and Fastify dependencies
- [ ] T003 [P] Initialize frontend Vite project with React, TypeScript, and Tailwind CSS
- [ ] T004 [P] Configure ESLint and Prettier for backend in backend/.eslintrc.json and backend/.prettierrc
- [ ] T005 [P] Configure ESLint and Prettier for frontend in frontend/.eslintrc.json and frontend/.prettierrc
- [ ] T006 [P] Setup TypeScript configuration for backend in backend/tsconfig.json
- [ ] T007 [P] Setup TypeScript configuration for frontend in frontend/tsconfig.json
- [ ] T008 [P] Create .gitignore files for backend (node_modules, dist, .env) and frontend (node_modules, dist, .env.local)
- [ ] T009 [P] Setup environment variable templates: backend/.env.example and frontend/.env.example
- [ ] T010 Create Docker Compose file docker-compose.yml with PostgreSQL, backend, frontend, and optional Redis services
- [ ] T011 [P] Create backend directory structure: src/models/, src/services/, src/api/, src/realtime/, src/database/
- [ ] T012 [P] Create frontend directory structure: src/components/, src/pages/, src/services/, src/stores/, src/styles/
- [ ] T013 [P] Setup shared types directory: shared/types/ with index.ts

**Checkpoint**: Project structure is ready - foundational infrastructure can now be built

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Database & ORM Setup

- [ ] T014 Initialize Prisma in backend: run `npx prisma init` and configure backend/prisma/schema.prisma
- [ ] T015 [P] Create database connection module in backend/src/database/client.ts with Prisma client initialization
- [ ] T016 [P] Create database migration utilities in backend/src/database/migrations.ts

### Backend Foundation

- [ ] T017 Create Fastify application setup in backend/src/app.ts with middleware registration
- [ ] T018 [P] Setup CORS middleware in backend/src/middleware/cors.ts
- [ ] T019 [P] Create error handling middleware in backend/src/middleware/error-handler.ts
- [ ] T020 [P] Create request logging middleware in backend/src/middleware/logger.ts
- [ ] T021 [P] Setup environment configuration loader in backend/src/config/env.ts
- [ ] T022 Create server entry point in backend/src/server.ts that starts Fastify application
- [ ] T023 [P] Create shared TypeScript types for User entity in shared/types/user.ts
- [ ] T024 [P] Create shared TypeScript types for API responses in shared/types/api.ts

### Frontend Foundation

- [ ] T025 Setup Vite configuration in frontend/vite.config.ts with proxy for backend API
- [ ] T026 Create main application entry in frontend/src/main.tsx
- [ ] T027 Create root App component in frontend/src/App.tsx with router setup
- [ ] T028 [P] Setup Tailwind CSS configuration in frontend/tailwind.config.js
- [ ] T029 [P] Create base CSS with Tailwind directives in frontend/src/styles/index.css
- [ ] T030 [P] Setup React Query client in frontend/src/services/queryClient.ts
- [ ] T031 [P] Setup Zustand store structure in frontend/src/stores/index.ts
- [ ] T032 [P] Create API client base configuration in frontend/src/services/api.ts with Axios/fetch setup

### Testing Infrastructure

- [ ] T033 [P] Setup Vitest configuration for backend in backend/vitest.config.ts
- [ ] T034 [P] Setup Vitest configuration for frontend in frontend/vitest.config.ts
- [ ] T035 [P] Setup Playwright configuration in frontend/playwright.config.ts
- [ ] T036 [P] Create test utilities for backend in backend/tests/utils/setup.ts
- [ ] T037 [P] Create test utilities for frontend in frontend/tests/utils/setup.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Account Management (Priority: P1) 🎯 MVP

**Goal**: Enable users to register accounts, log in, log out, and manage their profiles

**Independent Test**: Create a new account, log in, view/edit profile information, and log out. Verify authentication tokens are properly set and cleared.

### Backend Implementation for US1

- [ ] T038 [P] [US1] Create User model schema in backend/prisma/schema.prisma with id, email, password_hash, display_name, created_at, last_login, is_active fields
- [ ] T039 [P] [US1] Generate Prisma client types: run `npx prisma generate` after schema creation
- [ ] T040 [US1] Run initial migration: `npx prisma migrate dev --name init_users` to create users table
- [ ] T041 [P] [US1] Implement password hashing utilities in backend/src/services/crypto.ts using bcrypt
- [ ] T042 [P] [US1] Implement JWT token generation and validation in backend/src/services/auth/jwt.ts
- [ ] T043 [US1] Create AuthService in backend/src/services/auth/auth-service.ts with register, login, validateToken methods
- [ ] T044 [P] [US1] Create authentication middleware in backend/src/middleware/auth.ts for protecting routes
- [ ] T045 [P] [US1] Define auth request/response types in shared/types/auth.ts
- [ ] T046 [US1] Implement POST /api/v1/auth/register endpoint in backend/src/api/routes/auth.ts
- [ ] T047 [US1] Implement POST /api/v1/auth/login endpoint in backend/src/api/routes/auth.ts
- [ ] T048 [US1] Implement POST /api/v1/auth/logout endpoint in backend/src/api/routes/auth.ts
- [ ] T049 [US1] Implement GET /api/v1/auth/me endpoint in backend/src/api/routes/auth.ts
- [ ] T050 [US1] Implement POST /api/v1/auth/refresh endpoint for token refresh in backend/src/api/routes/auth.ts
- [ ] T051 [US1] Implement GET /api/v1/users/:userId endpoint in backend/src/api/routes/users.ts
- [ ] T052 [US1] Implement PATCH /api/v1/users/:userId endpoint for profile updates in backend/src/api/routes/users.ts
- [ ] T053 [US1] Register auth and users routes in backend/src/app.ts

### Frontend Implementation for US1

- [ ] T054 [P] [US1] Create auth service in frontend/src/services/auth.ts with login, register, logout methods
- [ ] T055 [P] [US1] Create auth store with Zustand in frontend/src/stores/authStore.ts to manage user state
- [ ] T056 [P] [US1] Create ProtectedRoute component in frontend/src/components/ProtectedRoute.tsx
- [ ] T057 [P] [US1] Create Login page component in frontend/src/pages/Login.tsx with email/password form
- [ ] T058 [P] [US1] Create Register page component in frontend/src/pages/Register.tsx with email/password/name form
- [ ] T059 [P] [US1] Create Profile page component in frontend/src/pages/Profile.tsx for viewing/editing user info
- [ ] T060 [P] [US1] Create Navbar component in frontend/src/components/Navbar.tsx with logout button
- [ ] T061 [US1] Setup React Router routes for /login, /register, /profile in frontend/src/App.tsx
- [ ] T062 [US1] Implement automatic token refresh logic in frontend/src/services/api.ts interceptor
- [ ] T063 [US1] Add form validation for registration and login forms using React Hook Form + Zod

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Users can register, login, view/edit profiles, and logout.

---

## Phase 4: User Story 2 - Project Creation and Management (Priority: P2)

**Goal**: Enable users to create projects, view project lists, edit project details, and archive/delete projects

**Independent Test**: Log in, create a new project with name and description, view project list, edit project details, archive a project, and delete a project. Verify all operations work correctly.

### Backend Implementation for US2

- [ ] T064 [P] [US2] Create Project model schema in backend/prisma/schema.prisma with id, name, description, owner_id, created_at, updated_at, is_archived fields
- [ ] T065 [P] [US2] Create ProjectMembership model schema in backend/prisma/schema.prisma with id, project_id, user_id, role, joined_at, invitation_status, invited_by fields
- [ ] T066 [US2] Run migration: `npx prisma migrate dev --name add_projects` to create projects and memberships tables
- [ ] T067 [P] [US2] Regenerate Prisma client: `npx prisma generate`
- [ ] T068 [P] [US2] Define project types in shared/types/project.ts
- [ ] T069 [US2] Create ProjectService in backend/src/services/project-service.ts with create, list, update, archive, delete methods
- [ ] T070 [US2] Implement POST /api/v1/projects endpoint in backend/src/api/routes/projects.ts
- [ ] T071 [US2] Implement GET /api/v1/projects endpoint (list user's projects) in backend/src/api/routes/projects.ts
- [ ] T072 [US2] Implement GET /api/v1/projects/:projectId endpoint in backend/src/api/routes/projects.ts
- [ ] T073 [US2] Implement PATCH /api/v1/projects/:projectId endpoint in backend/src/api/routes/projects.ts
- [ ] T074 [US2] Implement DELETE /api/v1/projects/:projectId endpoint in backend/src/api/routes/projects.ts
- [ ] T075 [US2] Add authorization checks to ensure only project owners can edit/delete projects
- [ ] T076 [US2] Register projects routes in backend/src/app.ts

### Frontend Implementation for US2

- [ ] T077 [P] [US2] Create project service in frontend/src/services/project.ts with CRUD methods
- [ ] T078 [P] [US2] Create project store in frontend/src/stores/projectStore.ts
- [ ] T079 [P] [US2] Create Dashboard page in frontend/src/pages/Dashboard.tsx showing project list
- [ ] T080 [P] [US2] Create ProjectCard component in frontend/src/components/ProjectCard.tsx for displaying project summaries
- [ ] T081 [P] [US2] Create CreateProjectModal component in frontend/src/components/CreateProjectModal.tsx
- [ ] T082 [P] [US2] Create EditProjectModal component in frontend/src/components/EditProjectModal.tsx
- [ ] T083 [P] [US2] Create ProjectView page in frontend/src/pages/ProjectView.tsx for viewing project details
- [ ] T084 [US2] Add routes for /dashboard and /project/:projectId in frontend/src/App.tsx
- [ ] T085 [US2] Implement project creation with React Query mutation in Dashboard page
- [ ] T086 [US2] Implement project update with optimistic updates using React Query
- [ ] T087 [US2] Implement project archive and delete actions with confirmation dialogs
- [ ] T088 [US2] Add empty state UI when user has no projects

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Users can manage their account and create/manage projects.

---

## Phase 5: User Story 3 - Task Creation and Management (Priority: P3)

**Goal**: Enable users to create tasks within projects, edit task details, change task status, mark tasks complete, and delete tasks

**Independent Test**: Open a project, create tasks with various details (title, description, due date, priority), edit tasks, change their status, mark tasks as complete, and delete tasks. Verify all task operations work correctly.

### Backend Implementation for US3

- [ ] T089 [P] [US3] Create Task model schema in backend/prisma/schema.prisma with id, project_id, title, description, status, priority, due_date, created_by, created_at, updated_at, position fields
- [ ] T090 [US3] Run migration: `npx prisma migrate dev --name add_tasks` to create tasks table
- [ ] T091 [P] [US3] Regenerate Prisma client: `npx prisma generate`
- [ ] T092 [P] [US3] Define task types in shared/types/task.ts
- [ ] T093 [US3] Create TaskService in backend/src/services/task-service.ts with create, list, update, delete methods
- [ ] T094 [US3] Implement POST /api/v1/projects/:projectId/tasks endpoint in backend/src/api/routes/tasks.ts
- [ ] T095 [US3] Implement GET /api/v1/projects/:projectId/tasks endpoint with filters (status, assignee, priority) in backend/src/api/routes/tasks.ts
- [ ] T096 [US3] Implement GET /api/v1/tasks/:taskId endpoint in backend/src/api/routes/tasks.ts
- [ ] T097 [US3] Implement PATCH /api/v1/tasks/:taskId endpoint in backend/src/api/routes/tasks.ts
- [ ] T098 [US3] Implement DELETE /api/v1/tasks/:taskId endpoint in backend/src/api/routes/tasks.ts
- [ ] T099 [US3] Add authorization checks to ensure only project members can manage tasks
- [ ] T100 [US3] Implement automatic task positioning logic in TaskService
- [ ] T101 [US3] Register tasks routes in backend/src/app.ts

### Frontend Implementation for US3

- [ ] T102 [P] [US3] Create task service in frontend/src/services/task.ts with CRUD methods
- [ ] T103 [P] [US3] Create task store in frontend/src/stores/taskStore.ts
- [ ] T104 [P] [US3] Create TaskList component in frontend/src/components/TaskList.tsx displaying tasks for a project
- [ ] T105 [P] [US3] Create TaskCard component in frontend/src/components/TaskCard.tsx for individual task display
- [ ] T106 [P] [US3] Create CreateTaskModal component in frontend/src/components/CreateTaskModal.tsx with form for title, description, priority, due date
- [ ] T107 [P] [US3] Create EditTaskModal component in frontend/src/components/EditTaskModal.tsx
- [ ] T108 [P] [US3] Create TaskDetailModal component in frontend/src/components/TaskDetailModal.tsx for viewing full task details
- [ ] T109 [US3] Update ProjectView page to include TaskList component
- [ ] T110 [US3] Implement task creation with React Query mutation
- [ ] T111 [US3] Implement task update with optimistic updates
- [ ] T112 [US3] Implement task deletion with confirmation dialog
- [ ] T113 [US3] Add task status filter dropdown in TaskList
- [ ] T114 [US3] Add overdue task visual indicators (red border/icon for tasks past due date)
- [ ] T115 [US3] Implement mobile-friendly date picker component for due dates

**Checkpoint**: User Stories 1, 2, AND 3 should all work independently. Users can manage accounts, projects, and tasks.

---

## Phase 6: User Story 4 - Task Assignment and Team Collaboration (Priority: P4)

**Goal**: Enable project owners to invite team members, assign tasks to members, and allow members to view assigned tasks. Team members receive notifications about assignments.

**Independent Test**: Invite a team member to a project (create second user account for testing), assign a task to them, verify they can see assigned tasks, update task status, and verify project owner can remove members.

### Backend Implementation for US4

- [ ] T116 [P] [US4] Create TaskAssignment model schema in backend/prisma/schema.prisma with id, task_id, assignee_id, assigned_at, assigned_by, notification_sent fields
- [ ] T117 [US4] Run migration: `npx prisma migrate dev --name add_assignments_and_memberships` to create task_assignments table
- [ ] T118 [P] [US4] Regenerate Prisma client: `npx prisma generate`
- [ ] T119 [P] [US4] Define membership and assignment types in shared/types/membership.ts
- [ ] T120 [P] [US4] Create email service stub in backend/src/services/email-service.ts for sending invitations (can use console.log initially)
- [ ] T121 [US4] Create MembershipService in backend/src/services/membership-service.ts with invite, accept, decline, remove methods
- [ ] T122 [US4] Update TaskService to support task assignment in backend/src/services/task-service.ts
- [ ] T123 [US4] Implement POST /api/v1/projects/:projectId/members endpoint (invite member) in backend/src/api/routes/members.ts
- [ ] T124 [US4] Implement GET /api/v1/projects/:projectId/members endpoint (list members) in backend/src/api/routes/members.ts
- [ ] T125 [US4] Implement DELETE /api/v1/projects/:projectId/members/:membershipId endpoint (remove member) in backend/src/api/routes/members.ts
- [ ] T126 [US4] Implement POST /api/v1/invitations/:invitationId/accept endpoint in backend/src/api/routes/members.ts
- [ ] T127 [US4] Implement POST /api/v1/invitations/:invitationId/decline endpoint in backend/src/api/routes/members.ts
- [ ] T128 [US4] Implement GET /api/v1/users/me/tasks endpoint (get tasks assigned to current user) in backend/src/api/routes/tasks.ts
- [ ] T129 [US4] Update PATCH /api/v1/tasks/:taskId to support assignee updates
- [ ] T130 [US4] Add business logic to clear task assignments when member removed from project
- [ ] T131 [US4] Register members routes in backend/src/app.ts

### Frontend Implementation for US4

- [ ] T132 [P] [US4] Create membership service in frontend/src/services/membership.ts
- [ ] T133 [P] [US4] Create TeamMembersPanel component in frontend/src/components/TeamMembersPanel.tsx showing project members
- [ ] T134 [P] [US4] Create InviteMemberModal component in frontend/src/components/InviteMemberModal.tsx with email input
- [ ] T135 [P] [US4] Create MyTasksPage in frontend/src/pages/MyTasks.tsx showing all tasks assigned to current user
- [ ] T136 [P] [US4] Create AssigneeSelector component in frontend/src/components/AssigneeSelector.tsx (dropdown of project members)
- [ ] T137 [US4] Add TeamMembersPanel to ProjectView page
- [ ] T138 [US4] Add AssigneeSelector to CreateTaskModal and EditTaskModal
- [ ] T139 [US4] Add route for /my-tasks in frontend/src/App.tsx
- [ ] T140 [US4] Implement member invitation with React Query mutation
- [ ] T141 [US4] Implement member removal with confirmation
- [ ] T142 [US4] Add assignee filter to task lists
- [ ] T143 [US4] Display assignee avatar/name on TaskCard components
- [ ] T144 [US4] Add notification indicator for new task assignments (simple badge initially)

**Checkpoint**: User Stories 1-4 all work independently. Team collaboration is now functional with invitations and task assignments.

---

## Phase 7: User Story 5 - Kanban Board Visualization (Priority: P5)

**Goal**: Enable users to view tasks in a Kanban board layout, drag tasks between columns to change status, customize columns, and reorder tasks within columns

**Independent Test**: View a project in Kanban mode, see tasks organized by status columns (To Do, In Progress, Done), drag a task from one column to another to update status, create a custom column, reorder tasks within a column, and apply filters.

### Backend Implementation for US5

- [ ] T145 [P] [US5] Create KanbanColumn model schema in backend/prisma/schema.prisma with id, project_id, name, position, status_value, created_at fields
- [ ] T146 [US5] Run migration: `npx prisma migrate dev --name add_kanban_columns` to create kanban_columns table
- [ ] T147 [P] [US5] Regenerate Prisma client: `npx prisma generate`
- [ ] T148 [P] [US5] Define kanban column types in shared/types/kanban.ts
- [ ] T149 [US5] Create KanbanService in backend/src/services/kanban-service.ts with methods for column CRUD and task positioning
- [ ] T150 [US5] Implement POST /api/v1/projects/:projectId/columns endpoint in backend/src/api/routes/kanban.ts
- [ ] T151 [US5] Implement GET /api/v1/projects/:projectId/columns endpoint in backend/src/api/routes/kanban.ts
- [ ] T152 [US5] Implement PATCH /api/v1/columns/:columnId endpoint in backend/src/api/routes/kanban.ts
- [ ] T153 [US5] Implement DELETE /api/v1/columns/:columnId endpoint in backend/src/api/routes/kanban.ts
- [ ] T154 [US5] Add database seed to create default columns (To Do, In Progress, Done) for new projects
- [ ] T155 [US5] Update TaskService to support task position reordering within columns
- [ ] T156 [US5] Register kanban routes in backend/src/app.ts

### Frontend Implementation for US5

- [ ] T157 [P] [US5] Install react-beautiful-dnd or @dnd-kit/core for drag-and-drop functionality
- [ ] T158 [P] [US5] Create kanban service in frontend/src/services/kanban.ts
- [ ] T159 [P] [US5] Create KanbanBoard component in frontend/src/components/KanbanBoard.tsx with column layout
- [ ] T160 [P] [US5] Create KanbanColumn component in frontend/src/components/KanbanColumn.tsx with task list
- [ ] T161 [P] [US5] Create AddColumnButton component in frontend/src/components/AddColumnButton.tsx
- [ ] T162 [US5] Implement drag-and-drop handlers in KanbanBoard for moving tasks between columns
- [ ] T163 [US5] Implement drag-and-drop handlers for reordering tasks within a column
- [ ] T164 [US5] Update ProjectView page to toggle between list view and Kanban view
- [ ] T165 [US5] Implement optimistic updates for task moves (update UI immediately, rollback on error)
- [ ] T166 [US5] Add column customization modal for creating/editing custom columns
- [ ] T167 [US5] Implement touch gesture support for mobile drag-and-drop
- [ ] T168 [US5] Add task count badges to each column header
- [ ] T169 [US5] Implement column deletion with warning if column contains tasks

**Checkpoint**: User Stories 1-5 all work independently. Kanban board visualization is now functional with drag-and-drop.

---

## Phase 8: User Story 6 - Real-Time Collaboration (Priority: P6)

**Goal**: Enable real-time updates so that when one user makes a change (creates task, moves task, assigns task), all other users viewing the same project see the update immediately without refreshing

**Independent Test**: Open the same project in two browser windows (or two different accounts). Create a task in one window and verify it appears immediately in the other window. Move a task on the Kanban board in one window and verify the other window updates in real-time.

### Backend Implementation for US6

- [ ] T170 [P] [US6] Install Socket.io server dependencies in backend
- [ ] T171 [P] [US6] Create Socket.io server setup in backend/src/realtime/socket-server.ts
- [ ] T172 [P] [US6] Implement Socket.io authentication middleware in backend/src/realtime/auth-middleware.ts using JWT
- [ ] T173 [P] [US6] Define WebSocket event types in shared/types/socket-events.ts
- [ ] T174 [US6] Implement room management handlers (joinProject, leaveProject) in backend/src/realtime/handlers/room-handlers.ts
- [ ] T175 [US6] Implement task event handlers (task:create, task:update, task:delete, task:move) in backend/src/realtime/handlers/task-handlers.ts
- [ ] T176 [US6] Implement column event handlers (column:create, column:update, column:delete) in backend/src/realtime/handlers/column-handlers.ts
- [ ] T177 [US6] Implement presence handlers (presence:viewing, presence:editing) in backend/src/realtime/handlers/presence-handlers.ts
- [ ] T178 [US6] Update TaskService to emit Socket.io events after task operations
- [ ] T179 [US6] Update KanbanService to emit Socket.io events after column operations
- [ ] T180 [US6] Update MembershipService to emit member events (member:joined, member:removed)
- [ ] T181 [US6] Initialize Socket.io server in backend/src/server.ts alongside Fastify

### Frontend Implementation for US6

- [ ] T182 [P] [US6] Install Socket.io client dependencies in frontend
- [ ] T183 [P] [US6] Create WebSocket manager in frontend/src/services/websocket.ts with connection, reconnection, and room management
- [ ] T184 [P] [US6] Create useWebSocket hook in frontend/src/hooks/useWebSocket.ts for React components
- [ ] T185 [P] [US6] Create ConnectionStatus component in frontend/src/components/ConnectionStatus.tsx showing connection state
- [ ] T186 [US6] Implement auto-join project room when ProjectView mounts
- [ ] T187 [US6] Add event listeners for task:created, task:updated, task:deleted to update React Query cache
- [ ] T188 [US6] Add event listeners for task:moved to update Kanban board state
- [ ] T189 [US6] Add event listeners for column:created, column:updated, column:deleted
- [ ] T190 [US6] Add event listeners for member:joined, member:removed to update team panel
- [ ] T191 [US6] Implement presence indicators showing who else is viewing/editing tasks
- [ ] T192 [US6] Add reconnection logic with exponential backoff in WebSocket manager
- [ ] T193 [US6] Display connection status indicator in Navbar or ProjectView
- [ ] T194 [US6] Add visual feedback for real-time updates (subtle animation when task appears/moves)
- [ ] T195 [US6] Implement conflict resolution UI for concurrent edits (show warning if editing while someone else edits)

**Checkpoint**: User Stories 1-6 all work independently. Real-time collaboration is now functional - users see live updates.

---

## Phase 9: User Story 7 - Mobile Access (Priority: P7)

**Goal**: Ensure the application works well on mobile devices with responsive design, touch-friendly controls, and mobile-optimized interactions

**Independent Test**: Access the application from a mobile device (or use browser DevTools mobile emulation). Verify all screens adapt to mobile layout, touch gestures work for drag-and-drop on Kanban board, forms use mobile-optimized inputs, and navigation is mobile-friendly.

### Frontend Implementation for US7

- [ ] T196 [P] [US7] Add mobile breakpoints to Tailwind config in frontend/tailwind.config.js
- [ ] T197 [P] [US7] Create responsive navigation component - hamburger menu for mobile in frontend/src/components/MobileNav.tsx
- [ ] T198 [P] [US7] Update Navbar to use mobile navigation on small screens
- [ ] T199 [P] [US7] Add mobile-responsive styles to Dashboard page (grid to single column on mobile)
- [ ] T200 [P] [US7] Add mobile-responsive styles to ProjectView page
- [ ] T201 [P] [US7] Update KanbanBoard for horizontal scrolling on mobile (columns scroll sideways)
- [ ] T202 [P] [US7] Optimize TaskCard for mobile display (compact layout, larger touch targets)
- [ ] T203 [P] [US7] Optimize all modals for mobile (full-screen on small devices)
- [ ] T204 [P] [US7] Add touch gesture support for task reordering on mobile
- [ ] T205 [P] [US7] Ensure form inputs use mobile-optimized types (email, date, tel)
- [ ] T206 [P] [US7] Add mobile date picker component that works well on touch devices
- [ ] T207 [P] [US7] Test and fix any layout issues in mobile viewport (no horizontal scroll except Kanban)
- [ ] T208 [P] [US7] Add pull-to-refresh functionality for project and task lists on mobile
- [ ] T209 [P] [US7] Optimize font sizes for mobile readability (larger base font)
- [ ] T210 [P] [US7] Add mobile-friendly empty states with touch-friendly "Add" buttons
- [ ] T211 [P] [US7] Implement offline indicator and graceful degradation when network unavailable
- [ ] T212 [P] [US7] Add PWA manifest in frontend/public/manifest.json for install prompt (optional)
- [ ] T213 [P] [US7] Test touch gestures on actual mobile devices (iOS and Android) and fix issues

**Checkpoint**: All user stories (1-7) should now work independently. Mobile access is fully functional and responsive.

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements that affect multiple user stories and overall application quality

- [ ] T214 [P] Add loading states and skeletons to all data fetching operations across all pages
- [ ] T215 [P] Implement consistent error handling UI (toast notifications or error banners) across frontend
- [ ] T216 [P] Add form validation error messages to all forms with user-friendly text
- [ ] T217 [P] Implement rate limiting middleware in backend for auth endpoints in backend/src/middleware/rate-limit.ts
- [ ] T218 [P] Add request validation using Zod schemas for all API endpoints
- [ ] T219 [P] Create comprehensive README.md at repository root with setup instructions
- [ ] T220 [P] Implement database connection pooling optimization in backend/src/database/client.ts
- [ ] T221 [P] Add database indexes per data-model.md recommendations (email, project_id, etc.)
- [ ] T222 [P] Implement cache headers for static assets in backend
- [ ] T223 [P] Add security headers (helmet middleware) in backend/src/middleware/security.ts
- [ ] T224 [P] Implement pagination for project and task lists (support up to 100 tasks per project)
- [ ] T225 [P] Add search functionality for tasks (title/description search)
- [ ] T226 [P] Optimize bundle size: code splitting and lazy loading for frontend routes
- [ ] T227 [P] Add browser notification permission request for task assignments
- [ ] T228 [P] Implement actual email sending for invitations (replace console.log with SMTP)
- [ ] T229 [P] Add user avatar upload functionality (optional enhancement)
- [ ] T230 [P] Create end-to-end tests for critical user flows using Playwright in frontend/tests/e2e/
- [ ] T231 [P] Add performance monitoring (measure API response times, track frontend metrics)
- [ ] T232 [P] Run security audit: check dependencies for vulnerabilities (npm audit)
- [ ] T233 [P] Validate all tasks from quickstart.md work correctly (docker-compose up, migrations, seed data)
- [ ] T234 [P] Create deployment documentation in docs/deployment.md
- [ ] T235 Code review and refactoring for consistency across codebase
- [ ] T236 Final testing across all user stories to ensure no regressions

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-9)**: All depend on Foundational phase completion
  - Each user story can proceed independently once Foundational is complete
  - Stories can be implemented in parallel by different team members
  - Recommended order: P1 → P2 → P3 → P4 → P5 → P6 → P7 (by priority)
- **Polish (Phase 10)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1 (P1) - User Account Management**: Can start after Foundational - No dependencies on other stories
- **US2 (P2) - Project Management**: Can start after Foundational - No dependencies (though users need accounts to test)
- **US3 (P3) - Task Management**: Can start after Foundational - Projects exist but tasks work independently
- **US4 (P4) - Team Collaboration**: Can start after Foundational - Builds on memberships but independent
- **US5 (P5) - Kanban Board**: Can start after Foundational - Uses existing task data but adds visualization
- **US6 (P6) - Real-Time**: Can start after Foundational - Enhances all previous features but doesn't block them
- **US7 (P7) - Mobile**: Can start after Foundational - Pure frontend responsiveness, works alongside all features

### Within Each User Story

1. Backend before frontend (API must exist before UI can call it)
2. Models before services
3. Services before endpoints
4. Core implementation before integration
5. For US6 (Real-time): Can add Socket.io infrastructure in parallel, then integrate with existing features

### Parallel Opportunities

- **Setup Phase**: Tasks T002-T013 all marked [P] can run in parallel
- **Foundational Phase**: Many tasks marked [P] (T015-T037) can run in parallel within their categories
- **User Story Phases**: Once Foundational completes, multiple user stories can be worked on simultaneously:
  - Team Member A: US1 (Auth)
  - Team Member B: US2 (Projects)
  - Team Member C: US3 (Tasks)
- **Within Each Story**: Tasks marked [P] can run in parallel (e.g., creating multiple models, multiple components)
- **Polish Phase**: Most tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Backend models/services can be created in parallel:
Task T038: "Create User model schema"
Task T041: "Implement password hashing utilities"
Task T042: "Implement JWT token generation"

# Frontend components can be created in parallel:
Task T057: "Create Login page component"
Task T058: "Create Register page component"
Task T059: "Create Profile page component"
Task T056: "Create ProtectedRoute component"
```

---

## Parallel Example: User Story 5

```bash
# Backend Kanban infrastructure:
Task T145: "Create KanbanColumn model schema"
Task T148: "Define kanban column types"

# Frontend components in parallel:
Task T159: "Create KanbanBoard component"
Task T160: "Create KanbanColumn component"
Task T161: "Create AddColumnButton component"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T013)
2. Complete Phase 2: Foundational (T014-T037) - CRITICAL
3. Complete Phase 3: User Story 1 (T038-T063)
4. **STOP and VALIDATE**: Test user registration, login, profile editing independently
5. Deploy/demo if ready

**Why US1 as MVP?**: Foundation for all other features. Without authentication, users can't use any other functionality. Validates infrastructure setup and establishes development patterns.

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready (T001-T037)
2. Add User Story 1 → Test independently → Deploy (MVP!)
3. Add User Story 2 → Test independently → Deploy (users can now manage projects)
4. Add User Story 3 → Test independently → Deploy (users can now manage tasks)
5. Add User Story 4 → Test independently → Deploy (teams can now collaborate)
6. Add User Story 5 → Test independently → Deploy (visual Kanban interface added)
7. Add User Story 6 → Test independently → Deploy (real-time collaboration added)
8. Add User Story 7 → Test independently → Deploy (mobile support added)
9. Add Polish → Final release

Each story adds value without breaking previous stories!

### Parallel Team Strategy

With multiple developers:

1. **Week 1**: Team completes Setup + Foundational together (T001-T037)
2. **Week 2-3**: Once Foundational is done:
   - Developer A: User Story 1 - Auth (T038-T063)
   - Developer B: User Story 2 - Projects (T064-T088)
   - Developer C: User Story 3 - Tasks (T089-T115)
3. **Week 4**: Integration testing of US1-US3
4. **Week 5-6**:
   - Developer A: User Story 4 - Collaboration (T116-T144)
   - Developer B: User Story 5 - Kanban (T145-T169)
5. **Week 7**: Developer C: User Story 6 - Real-time (T170-T195)
6. **Week 8**: All developers: User Story 7 - Mobile (T196-T213)
7. **Week 9**: All developers: Polish (T214-T236)

Stories integrate independently without blocking each other!

---

## Notes

- **[P] tasks**: Different files, no dependencies on incomplete work - can run in parallel
- **[Story] labels**: Map each task to specific user story for traceability and independent testing
- **File paths**: Always include exact file paths so tasks are immediately actionable
- **Independent stories**: Each user story should be completable and testable on its own
- **Checkpoints**: Stop at any checkpoint to validate story independently before proceeding
- **Commits**: Commit after each task or logical group of related tasks
- **Testing**: While formal tests aren't generated (not requested in spec), manual testing should verify each acceptance scenario
- **MVP scope**: US1 alone is a working authentication system - valid MVP
- **Performance**: Meets success criteria: <500ms API, <2s real-time, <3s mobile load, 50 concurrent users
- **Technology**: TypeScript + Node.js + Fastify + Prisma + PostgreSQL (backend), React + Vite + Tailwind + Socket.io (frontend)

---

## Total Task Count: 236 tasks

- Phase 1 (Setup): 13 tasks
- Phase 2 (Foundational): 24 tasks
- Phase 3 (US1 - Auth): 26 tasks
- Phase 4 (US2 - Projects): 25 tasks
- Phase 5 (US3 - Tasks): 27 tasks
- Phase 6 (US4 - Collaboration): 29 tasks
- Phase 7 (US5 - Kanban): 25 tasks
- Phase 8 (US6 - Real-time): 26 tasks
- Phase 9 (US7 - Mobile): 18 tasks
- Phase 10 (Polish): 23 tasks

**Parallelizable tasks**: 157 tasks marked with [P] (66% can run in parallel given team capacity)

**Independent test opportunities**: 7 user stories, each independently testable at their checkpoint

**MVP Scope**: 63 tasks (Setup + Foundational + US1)
