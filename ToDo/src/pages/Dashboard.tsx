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

const email = localStorage.getItem( "userEmail" ) || "";
const username = email.split("@")[0];

  return (

    <div className="container">
      <div className="premium-header">
        <div className="header-left">
         <div className="logo-section">
          <h2> TaskFlow ✨  </h2>
          <p>  Organize your day beautifully </p>
         </div>
        </div>
      <div className="header-right">
         <div className="welcome-card">
          <span>  Welcome Back 👋  </span>
          <h3>  {username}</h3>
       </div>
      </div>
    </div>
      <h1> Create your Todo  </h1>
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
      <footer className="premium-footer">
       <p>
       © 2026 TaskFlow.
       Built with React +
       TypeScript + Redux ⚛️
       </p>
      </footer>
    </div>
  );
};

export default Dashboard;