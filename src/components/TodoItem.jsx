import { useState } from "react";
import { db } from "../firebase";
import { doc, updateDoc } from "firebase/firestore";

function TodoItem({ todo, deleteTodo, toggleComplete }) {

  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleUpdate = async () => {

    await updateDoc(doc(db, "todos", todo.id), {
      text: newText
    });

    setIsEditing(false);
  };

  return (
    <div className="todo">

      {isEditing ? (
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <p className={todo.completed ? "completed" : ""}>
          {todo.text}
        </p>
      )}

      <span className={`priority ${todo.priority}`}>
        {todo.priority}
      </span>

      <div>

        <button
          className="complete-btn"
          onClick={() => toggleComplete(todo)}
        >
          Complete
        </button>

        {isEditing ? (
          <button onClick={handleUpdate}>
            Save
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() => deleteTodo(todo.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TodoItem;