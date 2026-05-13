import { useEffect, useState, useCallback} from "react";
import { BrowserRouter, Routes, Route,} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import TablePage from "./pages/TablePage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from "./routes/PrivateRoute";
import { getTodos, createTodo, updateTodo, deleteTodo,} from "./services/todoServices";
import type { Todo } from "./types/todo";

const App = () => {
  

  const [todos, setTodos] = useState<Todo[]>([]);

  const [editingTodo, setEditingTodo] = useState<Todo | null>( null );

  // FETCH TODOS

  const fetchTodos = useCallback(
      async () => {
        const data = await getTodos();
        setTodos(data);
      },
      []
    );

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  // ADD TODO

  const handleAddTodo = useCallback(
      async (
        title: string,
        description: string,
        priority: string,
        dueDate: string
      ) => {

        const newTodo: Todo = {
          id: Date.now(),
          title,
          description,
          completed: false,
          createdAt: new Date().toLocaleString(),
          completedAt: null,
          priority: priority as "Low" | "Medium" |  "High",
          dueDate,
        };
        const created = await createTodo( newTodo );
        setTodos((prev) => [ created, ...prev, ]);
        alert("Task Added Successfully ");
      },
      []
    );

  // DELETE

  const handleDelete =
    useCallback(
      async (id: number) => {
        await deleteTodo(id);
        setTodos((prev) => prev.filter( (todo) => todo.id !== id )
        );
      },
      []
    );

  // EDIT

  const handleEdit =
    useCallback( (todo: Todo) => {
     setEditingTodo(todo);
      },
      []
    );

  // UPDATE

  const handleUpdate =
    useCallback( async ( updatedTodo: Todo ) => {
      const updated = await updateTodo( updatedTodo.id, updatedTodo );

      setTodos((prev) => prev.map((todo) => todo.id ===  updated.id ? updated : todo ));
      setEditingTodo(null);
      alert("Task Updated successfully");
      },
     []
    );

  // TOGGLE COMPLETE

  const handleToggleComplete =
    useCallback(async (todo: Todo) => {
        const updatedTodo: Todo = { ...todo,
          completed: !todo.completed,
          completedAt: !todo.completed  ? new Date().toLocaleString(): null,
        };

        const updated = await updateTodo( todo.id, updatedTodo );

        setTodos((prev) => prev.map((item) =>  item.id === updated.id ? updated: item )
        );
      },
      []
    );

  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={ <Register /> } />

        <Route path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard
                handleAddTodo={ handleAddTodo}
                editingTodo={ editingTodo }
                handleUpdate={ handleUpdate } />
            </PrivateRoute>
          }
        />

        <Route path="/table"
          element={
            <PrivateRoute>
              <TablePage
                todos={todos}
                setTodos={setTodos} handleDelete={ handleDelete }
                handleEdit={ handleEdit }
                handleToggleComplete={ handleToggleComplete}
              />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;