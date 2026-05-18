import axios from "axios";
import type {  Todo,} from "../types/todo";

/* API URL */

const API_URL ="https://jsonplaceholder.typicode.com/todos";

/* GET TODOS */

export const getTodos =
  async (): Promise<Todo[]> => {

    try {
      const response = await axios.get( `${API_URL}?_limit=10`);

      /* MAP API DATA */

      return response.data.map(
        (todo: any) => ({

          id: Number(todo.id),
          title: todo.title,
          description: "Sample Description",
          completed:todo.completed,
          createdAt:  new Date().toLocaleString(),
          completedAt:  todo.completed  ? new Date().toLocaleString() : null,
          priority: "Medium",
          dueDate: new Date().toISOString().split("T")[0],
        })
      );

    } catch (error) {
      console.log( "Fetch Todos Error", error );
      return [];
    }
  };


/* CREATE TODO */

export const createTodo =
  async (
    todo: Todo
  ): Promise<Todo> => {

    try {
      await axios.post( API_URL, todo);

      /* IMPORTANT */

      /* RETURN ORIGINAL TODO */
      /* WITH SAME UNIQUE ID */

      return {
        ...todo,
       };

    } catch (error) {
      console.log( "Create Todo Error", error);
      return todo;
    }
  };


/* UPDATE TODO */

export const updateTodo =
  async (
    id: number,
    updatedTodo: Todo
  ): Promise<Todo> => {

    try {

      await axios.put( `${API_URL}/${id}`, updatedTodo );

      /* IMPORTANT */

      return {
        ...updatedTodo,
      };

    } catch (error) {
      console.log( "Update Todo Error", error);
      return updatedTodo;
    }
  };

/* DELETE TODO */

export const deleteTodo =
  async (
    id: number
  ): Promise<boolean> => {

    try {
      await axios.delete(`${API_URL}/${id}`);
      return true;
    } catch (error) {
      console.log( "Delete Todo Error", error);
      return false;
    }
  };