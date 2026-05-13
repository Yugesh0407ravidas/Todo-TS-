import React from "react";

import { Draggable,} from "@hello-pangea/dnd";

import type { Todo } from "../types/todo";

interface Props {

  todo: Todo;

  index: number;

  handleDelete: (id: number) => void;

  handleEdit: (todo: Todo) => void;

  handleToggleComplete: ( todo: Todo) => void;
}

const TodoRow = ({ todo, index, handleDelete, handleEdit, handleToggleComplete,}: Props) => {

  return (

    <Draggable
      draggableId={ todo.id.toString() }  index={index}>
      {(provided) => (

        <tr
          ref={provided.innerRef}
          {
            ...provided.draggableProps
          }
          {
            ...provided.dragHandleProps
          }
        >
          <td>
            {todo.title}
          </td>
          <td>
            {todo.description}
          </td>
          <td>
            {todo.completed
              ? "Completed"
              : "Pending"}
          </td>

          <td
            className={
              todo.priority.toLowerCase()
            }
          >
            {todo.priority}
          </td>

          <td>
            {todo.createdAt}
          </td>

          <td>
            {
              todo.completedAt ||
              "-"
            }
          </td>

          <td>
            {todo.dueDate}
          </td>

          <td className="actions">

            <button
              className="edit-btn"
              onClick={() => handleEdit(todo) } >
              Edit
            </button>

           <button
           className="delete-btn"
            onClick={() => {

          const confirmDelete = window.confirm( `Delete "${todo.title}" ?` );

        if (confirmDelete) {
         handleDelete( todo.id);
    }
  }}
>
  Delete
</button>

            <button
              className="complete-btn"
              onClick={() =>
                handleToggleComplete(
                  todo
                )
              }
            >
              {todo.completed
                ? "Undo"
                : "Complete"}
            </button>

          </td>

        </tr>
      )}

    </Draggable>
  );
};

export default React.memo(
  TodoRow
);