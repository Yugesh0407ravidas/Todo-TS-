import { createSlice,} from "@reduxjs/toolkit";
import type { PayloadAction,} from "@reduxjs/toolkit";
import type { Todo,} from "../../types/todo";

/* ========================= */
/* STATE TYPE */
/* ========================= */

interface TodoState {
  todos: Todo[];
  editingTodo:Todo | null;
}

/* ========================= */
/* INITIAL STATE */
/* ========================= */

const initialState: TodoState = {
  todos: [],
  editingTodo: null,
};

/* ========================= */
/* TODO SLICE */
/* ========================= */

const todoSlice =
  createSlice({
    name: "todo",
    initialState,
    reducers: {

      /* ========================= */
      /* SET TODOS */
      /* ========================= */

      setTodos: (
        state,
        action: PayloadAction<Todo[]>
      ) => {
        state.todos = action.payload;
      },

      /* ========================= */
      /* ADD TODO */
      /* ========================= */

      addTodo: (
        state,
        action: PayloadAction<Todo>
      ) => {
        const exists = state.todos.some((todo) => todo.id === action.payload.id );

        /* PREVENT DUPLICATE TODOS */

        if (!exists) {
          state.todos.unshift(  action.payload);
        }
      },

      /* ========================= */
      /* DELETE TODO */
      /* ========================= */

      deleteTodo: (
        state,
        action: PayloadAction<number>
      ) => {
        state.todos = state.todos.filter(
            (todo) => todo.id !== action.payload
          );
      },

      /* ========================= */
      /* UPDATE TODO */
      /* ========================= */

      updateTodo: (
        state,
        action: PayloadAction<Todo>
      ) => {
        state.todos =
          state.todos.map(
            (todo) =>
              todo.id === action.payload.id ? { ...todo,  ...action.payload, } : todo
          );
      },

      /* ========================= */
      /* EDITING TODO */
      /* ========================= */

      setEditingTodo: (
        state,
        action: PayloadAction< Todo | null  >
      ) => {
        state.editingTodo = action.payload;
      },
    },
  });

/* ========================= */
/* EXPORT ACTIONS */
/* ========================= */

export const {
  setTodos,
  addTodo,
  deleteTodo,
  updateTodo,
  setEditingTodo,
} = todoSlice.actions;

/* ========================= */
/* EXPORT REDUCER */
/* ========================= */

export default todoSlice.reducer;