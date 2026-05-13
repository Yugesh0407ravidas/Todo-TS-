import { Droppable,} from "@hello-pangea/dnd";

import TodoRow from "./TodoRow";

import type { Todo } from "../types/todo";

interface Props {

  todos: Todo[];

  handleDelete: (id: number) => void;

  handleEdit: ( todo: Todo) => void;

  handleToggleComplete: ( todo: Todo ) => void;
}

const TodoTable = ({
  todos,
  handleDelete,
  handleEdit,
  handleToggleComplete,
}: Props) => {

  return (

    <div className="table-container">

      <table>

        <thead>
          <tr>

            <th>Title</th>

            <th>Description</th>

            <th>Status</th>

            <th>Priority</th>

            <th>Created</th>

            <th>Completed</th>

            <th>Due Date</th>

            <th>Actions</th>

          </tr>
        </thead>

        <Droppable droppableId="todos">

          {(provided) => (

            <tbody
              ref={
                provided.innerRef
              }
              {
                ...provided.droppableProps
              }
            >

              {todos.map(
                (todo, index) => (

                  <TodoRow
                    key={todo.id}
                    todo={todo}
                    index={index}
                    handleDelete={
                      handleDelete
                    }
                    handleEdit={
                      handleEdit
                    }
                    handleToggleComplete={
                      handleToggleComplete
                    }
                  />
                )
              )}

              {
                provided.placeholder
              }

            </tbody>
          )}

        </Droppable>

      </table>

    </div>
  );
};

export default TodoTable;