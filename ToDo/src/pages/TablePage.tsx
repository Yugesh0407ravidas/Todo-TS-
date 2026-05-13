import { useMemo, useState,} from "react";

import { useNavigate,} from "react-router-dom";

import { DragDropContext} from "@hello-pangea/dnd";

import TodoTable from "../components/TodoTable";

import type { Todo } from "../types/todo";

interface Props {

  todos: Todo[];

  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;

  handleDelete: ( id: number) => void;

  handleEdit: ( todo: Todo) => void;

  handleToggleComplete: ( todo: Todo ) => void;
}

const TablePage = ({ todos, setTodos, handleDelete, handleEdit, handleToggleComplete,}: Props) => {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [filterStatus, setFilterStatus] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);

  const todosPerPage = 5;

  // FILTER

  const filteredTodos = useMemo(() => {

      return todos.filter( (todo) => {
          const matchesSearch = todo.title.toLowerCase().includes(search.toLowerCase() );
          const matchesFilter = filterStatus === "All" ? true : filterStatus === "Completed" ? todo.completed : !todo.completed;

          return (
            matchesSearch &&  matchesFilter
          );
        }
      );

    }, [ todos, search, filterStatus,]);

  // PAGINATION

  const indexOfLastTodo = currentPage * todosPerPage;

  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;

  const currentTodos = filteredTodos.slice( indexOfFirstTodo, indexOfLastTodo );

  const totalPages = Math.ceil( filteredTodos.length / todosPerPage);

  // COMPLETED COUNT

  const completedCount = todos.filter( (todo) => todo.completed ).length;

  // DRAG DROP

  const handleDragEnd = ( result: any) => {

    if (!result.destination)
      return;

    const items =  Array.from(todos);

    const [reorderedItem] = items.splice( result.source.index,  1);

    items.splice( result.destination.index, 0, reorderedItem );

    setTodos(items);
  };

  return (

    <div className="container">

      {/* HEADER */}

      <div className="table-header">

        <h1>  View Tasks 📋 </h1>

        <button
          className="add-task-btn"
          onClick={() =>  navigate( "/dashboard" ) }>
          + Add More Tasks
        </button>

      </div>

      {/* STATS */}

      <div className="stats">
        ✅ Completed: {completedCount}
      </div>

      {/* SEARCH + FILTER */}

      <div className="top-controls">

        <input
          type="text"
          placeholder="Search Task..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        <select
          value={filterStatus}
          onChange={(e) =>
            setFilterStatus(
              e.target.value
            )
          }
        >

          <option value="All">
            All
          </option>

          <option value="Completed">
            Completed
          </option>

          <option value="Pending">
            Pending
          </option>

        </select>

      </div>

      {/* EMPTY MESSAGE */}

      {filteredTodos.length === 0 ? (

        <p className="empty-message">
          No Todo Yet,
          Please Add Todo 🚀
         </p>
           ) : (
        <>

          {/* TABLE */}

          <DragDropContext onDragEnd={ handleDragEnd  } >

            <TodoTable
              todos={currentTodos}
              handleDelete={ handleDelete }
             handleEdit={(todo) => {
               handleEdit(todo);
               navigate("/dashboard");
          }}
              handleToggleComplete={  handleToggleComplete }
            />

          </DragDropContext>

          {/* PAGINATION */}

          <div className="pagination">

            <button
              disabled={ currentPage === 1 }
              onClick={() =>
                setCurrentPage( currentPage - 1 )
              }
            >
              Prev
            </button>

            <span>  Page {currentPage} of {totalPages} </span>

            <button
              disabled={ currentPage === totalPages }
              onClick={() =>
                setCurrentPage( currentPage + 1 )
              }
            >
              Next
            </button>

          </div>

        </>

      )}

    </div>
  );
};

export default TablePage;