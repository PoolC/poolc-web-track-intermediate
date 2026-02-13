/**
 * Todo status enum
 */
export type TodoStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

/**
 * Todo entity type (matches Prisma model)
 * The `user` field is populated via Prisma's `include: { user: { select: { id: true, name: true } } }`
 */
export interface Todo {
  id: number;
  title: string;
  description: string | null;
  status: TodoStatus;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
  user: {
    id: number;
    name: string;
  };
}

/**
 * Create todo DTO
 */
export interface CreateTodoDto {
  title: string;
  description?: string;
}

/**
 * Update todo DTO
 */
export interface UpdateTodoDto {
  title?: string;
  description?: string;
  status?: TodoStatus;
}

/**
 * Todo query parameters (pagination, filtering)
 */
export interface TodoQueryParams {
  page?: number;
  limit?: number;
  status?: TodoStatus;
}

/**
 * Todo statistics
 */
export interface TodoStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
}
