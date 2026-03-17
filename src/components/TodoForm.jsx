import { useState } from "react";

function TodoForm({ addTodo }) {

  const [text,setText] = useState("");
  const [priority,setPriority] = useState("medium");

  const handleSubmit = (e)=>{
    e.preventDefault();

    if(!text) return;

    addTodo({
      text,
      priority,
      completed:false,
      createdAt:Date.now()
    });

    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        placeholder="Add new task..."
        value={text}
        onChange={(e)=>setText(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e)=>setPriority(e.target.value)}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button>Add</button>

    </form>
  );
}

export default TodoForm;