import { useState, useEffect,} from "react";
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

const TodoForm = ({
  handleAddTodo,
  editingTodo,
  handleUpdate,
}: Props) => {

  const [title, setTitle] =  useState("");
  const [  description,  setDescription, ] = useState("");
  const [  priority,  setPriority,] = useState("");
  const [dueDate, setDueDate] =  useState("");

  useEffect(() => {

    if (editingTodo) {
      setTitle( editingTodo.title  );
      setDescription(  editingTodo.description );
      setPriority(  editingTodo.priority );
      setDueDate(  editingTodo.dueDate );
    }

  }, [editingTodo]);

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    if (
      !title.trim() ||
      !description.trim() ||
      !priority
    )
      return;

    if (editingTodo) {

      handleUpdate({
        ...editingTodo,
        title,
        description,
        priority:  priority as| "Low" | "Medium" | "High",
        dueDate,
      });

    } else {
      handleAddTodo(
        title,
        description,
        priority,
        dueDate
      );

    }
    setTitle("");
    setDescription("");
    setPriority("");
    setDueDate("");
  };

  return (

    <form
      className="todo-form"
      onSubmit={  handleSubmit}
    >

      {/* TITLE */}

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        required
        onChange={(e) =>  setTitle(  e.target.value )
        }
      />

      {/* DESCRIPTION */}

      <textarea
        placeholder="Task Description"
        value={description}
        required
        onChange={(e) => setDescription(  e.target.value )
        }
      />

      {/* PRIORITY */}

      <select
        value={priority}
        onChange={(e) => setPriority( e.target.value  ) }
        required
      >

        <option
          value=""
          disabled
          hidden
        >
         Give Priority
        </option>
        <option value="Low">  Low </option>
        <option value="Medium"> Medium </option>
        <option value="High"> High</option>
      </select>

      {/* DATE */}

      <input
        type="text"
        placeholder="Add Date"
        required
        value={dueDate}
        onFocus={(e) => (e.target.type = "date")}
        onBlur={(e) => {
          if (!e.target.value)  {
             e.target.type = "text" }
             }}
        onChange={(e) => setDueDate( e.target.value  ) }
      />

      {/* BUTTON */}

      <button type="submit">
        {editingTodo? "Update Task" : "Add Task"}
      </button>
    </form>
  );
};

export default TodoForm;