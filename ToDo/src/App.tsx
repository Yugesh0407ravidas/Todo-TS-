import { useEffect, useCallback,} from "react";
import { BrowserRouter, Routes, Route,} from "react-router-dom";
import { useDispatch, useSelector,} from "react-redux";
import type { RootState,} from "./redux/store";
import { setTodos,addTodo, deleteTodo, updateTodo, setEditingTodo,} from "./features/todo/todoSlice";
import Dashboard from "./pages/Dashboard";
import TablePage from "./pages/TablePage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from "./routes/PrivateRoute";
import { getTodos, createTodo, updateTodo as updateTodoService,deleteTodo as deleteTodoService,} from "./services/todoServices";
import type { Todo } from "./types/todo";

const App = () => {

  const dispatch = useDispatch();
  const todos = useSelector(
    (state: RootState) =>  state.todo.todos);

  const editingTodo =
    useSelector(
      (state: RootState) =>  state.todo.editingTodo);

  /* ========================= */
  /* FETCH TODOS */
  /* ========================= */

  const fetchTodos =
    useCallback(
      async () => {
        try {
          const data = await getTodos();
          dispatch( setTodos(data) );

        } catch (error) {
          console.log( "Fetch Error",  error );
        }
      },
      [dispatch]
    );

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  /* ========================= */
  /* ADD TODO */
  /* ========================= */

  const handleAddTodo =
    useCallback(
      async (
        title: string,
        description: string,
        priority: string,
        dueDate: string
      ) => {
        try {
          const newTodo: Todo = {
            id: Date.now(),
            title,
            description,
            completed: false,
            createdAt: new Date().toLocaleString(),
            completedAt: null,
            priority: priority as | "Low"| "Medium" | "High",
            dueDate,
          };

          const created = await createTodo( newTodo);
          dispatch( addTodo(created));
          alert(  "✅ Task Added Successfully" );

        } catch (error) {
          console.log( "Add Error",  error );
        }
      },
      [dispatch]
    );

  /* ========================= */
  /* DELETE TODO */
  /* ========================= */

  const handleDelete =
    useCallback(
      async (  id: number ) => {
        const confirmDelete =  window.confirm(  "Are you sure you want to delete this task?" );
        if (!confirmDelete)
          return;
        try {
          await deleteTodoService( id );
          dispatch( deleteTodo(id) );
        } catch (error) {
          console.log( "Delete Error", error);
        }
      },
      [dispatch]
    );

  /* ========================= */
  /* EDIT TODO */
  /* ========================= */

  const handleEdit = useCallback(
      (todo: Todo) => {
        dispatch(
          setEditingTodo(todo)
        );
      },
      [dispatch]
    );

  /* ========================= */
  /* UPDATE TODO */
  /* ========================= */

  const handleUpdate = useCallback(
      async ( updatedTodo: Todo ) => {
        try {
          const updated = await updateTodoService( updatedTodo.id, updatedTodo );
          dispatch( updateTodo(updated));
          dispatch( setEditingTodo(null));
          alert( "✅ Task Updated Successfully" );
        } catch (error) {
          console.log( "Update Error",  error );
        }
      },
      [dispatch]
    );

  /* ========================= */
  /* TOGGLE COMPLETE */
  /* ========================= */

  const handleToggleComplete =useCallback( async ( todo: Todo) => {
        try {
          const updatedTodo: Todo = {
            ...todo,
            completed: !todo.completed,
            completedAt:!todo.completed ? new Date().toLocaleString()  : null,
          };

          const updated = await updateTodoService( todo.id, updatedTodo );

          dispatch( updateTodo(updated) );

        } catch (error) {
          console.log( "Complete Error", error );
        }
      },
      [dispatch]
    );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />}/>
        <Route path="/register" element={<Register />} />
        <Route  path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard
                handleAddTodo={ handleAddTodo  }
                editingTodo={ editingTodo}
                handleUpdate={ handleUpdate}
              />
            </PrivateRoute>
          }
        />
        <Route path="/table"
          element={
            <PrivateRoute>
              <TablePage
                todos={todos}
                handleDelete={ handleDelete }
                handleEdit={ handleEdit }
                handleToggleComplete={ handleToggleComplete }
              />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;