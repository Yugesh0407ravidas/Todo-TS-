import {
  useState,
  useEffect,
} from "react";

import type { Todo } from "../types/todo";

interface Props {

  handleAddTodo: (
    title: string,
    description: string,
    priority: string,
    dueDate: string
  ) => void;

  editingTodo: Todo | null;

  handleUpdate: (
    todo: Todo
  ) => void;
}

const TodoForm = ({
  handleAddTodo,
  editingTodo,
  handleUpdate,
}: Props) => {

  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const [priority, setPriority] =
    useState("Medium");

  const [dueDate, setDueDate] =
    useState("");

  useEffect(() => {

    if (editingTodo) {

      setTitle(
        editingTodo.title
      );

      setDescription(
        editingTodo.description
      );

      setPriority(
        editingTodo.priority
      );

      setDueDate(
        editingTodo.dueDate
      );
    }

  }, [editingTodo]);

  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (
      !title.trim() ||
      !description.trim()
    )
      return;

    if (editingTodo) {

      handleUpdate({
        ...editingTodo,
        title,
        description,
        priority:
          priority as
          "Low" |
          "Medium" |
          "High",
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
    setPriority("Medium");
    setDueDate("");
  };

  return (
    <form
      className="todo-form"
      onSubmit={
        handleSubmit
      }
    >

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) =>
          setTitle(
            e.target.value
          )
        }
      />

      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) =>
          setDescription(
            e.target.value
          )
        }
      />

      <select
        value={priority}
        onChange={(e) =>
          setPriority(
            e.target.value
          )
        }
      >
        <option value="Low">
          Low
        </option>

        <option value="Medium">
          Medium
        </option>

        <option value="High">
          High
        </option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) =>
          setDueDate(
            e.target.value
          )
        }
      />

      <button type="submit">
        {editingTodo
          ? "Update"
          : "Add Task"}
      </button>

    </form>
  );
};

export default TodoForm;