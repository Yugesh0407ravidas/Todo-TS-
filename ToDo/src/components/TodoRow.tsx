import React from "react";
import type {  Todo,} from "../types/todo";

interface Props {
  todo: Todo;
  index: number;
  handleDelete: ( id: number ) => void;
  handleEdit: ( todo: Todo) => void;
  handleToggleComplete: ( todo: Todo ) => void;
}

const TodoRow = ({
  todo,
  handleDelete,
  handleEdit,
  handleToggleComplete,
}: Props) => {

  return (
    <tr>
      {/* TITLE */}
      <td> {todo.title}</td>
      {/* DESCRIPTION */}
      <td> {todo.description} </td>
      {/* STATUS */}
      <td> {todo.completed ? "✅ Completed" : "⏳ Pending"} </td>
      {/* PRIORITY */}
      <td className={todo.priority.toLowerCase() } > {todo.priority} </td>
      {/* CREATED */}
      <td>{todo.createdAt} </td>
      {/* COMPLETED AT */}
      <td> {todo.completedAt || "-"} </td>
      {/* DUE DATE */}
      <td>{todo.dueDate}</td>
      {/* ACTIONS */}
      <td className="actions">
        {/* EDIT */}
        <button
          className="edit-btn"
          onClick={() => handleEdit(todo) }
        >
          Edit
        </button>

        {/* DELETE */}
        <button
          className="delete-btn"
          onClick={() => { handleDelete(todo.id);
          }
        }
        >
          Delete
        </button>

        {/* COMPLETE */}
        <button
          className="complete-btn"
          onClick={() =>  handleToggleComplete( todo) } >
          {todo.completed  ? "Undo"  : "Complete"}
        </button>
      </td>
    </tr>
  );
};

export default React.memo( TodoRow);