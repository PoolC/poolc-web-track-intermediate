export type TodoStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';

export interface Todo {
  id: number;
  title: string;
  description: string | null;
  status: TodoStatus;
  createdAt: string;
  updatedAt: string;
  userId: number;
  user: {
    id: number;
    name: string;
  };
}

export interface CreateTodoData {
  title: string;
  description?: string;
}

export interface UpdateTodoData {
  title?: string;
  description?: string;
  status?: TodoStatus;
}

export interface TodoQueryParams {
  page?: number;
  limit?: number;
  status?: TodoStatus;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface TodosResponse {
  success: boolean;
  data: Todo[];
  pagination: Pagination;
}

export interface TodoStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
}
