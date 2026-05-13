export interface Todo {
  id: number;

  title: string;

  description: string;

  completed: boolean;

  createdAt: string;

  completedAt?: string | null;

  priority: "Low" | "Medium" | "High";

  dueDate: string;
}