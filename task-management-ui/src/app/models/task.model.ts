export interface TaskItem {
  id: number;
  title: string;
  description?: string;
  dueDate?: string | null;
  priority: number;
  isCompleted: boolean;
  createdAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  dueDate?: string | null;
  priority: number;
}

export interface UpdateTaskRequest {
  title: string;
  description?: string;
  dueDate?: string | null;
  priority: number;
  isCompleted: boolean;
}