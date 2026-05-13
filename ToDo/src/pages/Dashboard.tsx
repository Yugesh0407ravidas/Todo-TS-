import { useNavigate } from "react-router-dom";
import TodoForm from "../components/TodoForm";
import type { Todo } from "../types/todo";

interface Props {

  handleAddTodo: (
    title: string,
    description: string,
    priority: string,
    dueDate: string
  ) => void;

  editingTodo: Todo | null;

  handleUpdate: ( todo: Todo ) => void;
}

const Dashboard = ({ handleAddTodo,editingTodo, handleUpdate,}: Props) => {
  const navigate = useNavigate();
const logout = () => {
  const confirmLogout = window.confirm( "Are you sure you want to logout?" );
  if (confirmLogout) {
    localStorage.removeItem( "isAuth");
    navigate("/");
  }
};

  return (

    <div className="container">
      <h1> Add Todo  </h1>
      <div className="nav-buttons">
        <button onClick={() =>  navigate("/table") } >
          View Tasks
        </button>

        <button onClick={logout} >
          Logout
        </button>
      </div>

      <TodoForm
        handleAddTodo={ handleAddTodo }
        editingTodo={ editingTodo}
        handleUpdate={ handleUpdate}
      />
    </div>
  );
};

export default Dashboard;