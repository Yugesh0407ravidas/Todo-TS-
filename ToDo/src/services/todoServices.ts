import axios from "axios";

import type { Todo } from "../types/todo";

const API_URL = "https://jsonplaceholder.typicode.com/todos";

export const getTodos = async (): Promise<Todo[]> => {

  const response = await axios.get(  `${API_URL}?_limit=10`);

  return response.data.map(
    (todo: any) => ({
      id: todo.id,
      title: todo.title,
      description: "Sample Description",
      completed: todo.completed,
      createdAt: new Date().toLocaleString(),
      completedAt: todo.completed ? new Date().toLocaleString() : null,
      priority: "Medium",
      dueDate: new Date().toISOString().split("T")[0],
    })
  );
};

export const createTodo = async ( todo: Todo): Promise<Todo> => {
  const response = await axios.post( API_URL, todo);
  return response.data;
};

export const updateTodo = async ( id: number, updatedTodo: Todo): Promise<Todo> => {
  const response = await axios.put( `${API_URL}/${id}`, updatedTodo);
  return response.data;
};

export const deleteTodo = async ( id: number): Promise<void> => {
  await axios.delete( `${API_URL}/${id}`);
};