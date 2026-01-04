// User entity types
export interface User {
  id: string;
  email: string;
  displayName: string;
  createdAt: string;
  lastLogin: string | null;
  isActive: boolean;
}

export interface CreateUserInput {
  email: string;
  password: string;
  displayName: string;
}

export interface UpdateUserInput {
  displayName?: string;
  email?: string;
  password?: string;
}

export type UserWithoutSensitive = Omit<User, 'password'>;
