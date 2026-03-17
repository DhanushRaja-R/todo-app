import { useState, useEffect } from "react";
import { db } from "./firebase";

import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import "./App.css";

function App() {

  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
const [darkMode,setDarkMode] = useState(false)

useEffect(()=>{
  document.body.className = darkMode ? "dark" : "light"
},[darkMode])
  // Fetch todos from Firebase
  useEffect(() => {

    const todosRef = collection(db, "todos");

    const unsubscribe = onSnapshot(todosRef, (snapshot) => {

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setTodos(data);
    });

    return () => unsubscribe();

  }, []);

  // Add Todo
  const addTodo = async (todo) => {
    try {
      await addDoc(collection(db, "todos"), {
        text: todo.text,
        priority: todo.priority,
        completed: false,
        createdAt: Date.now()
      });
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    try {
      await deleteDoc(doc(db, "todos", id));
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  // Toggle Complete
  const toggleComplete = async (todo) => {
    try {
      await updateDoc(doc(db, "todos", todo.id), {
        completed: !todo.completed
      });
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  // Search + Filter
  const filteredTodos = todos
    .filter((todo) =>
      todo.text?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((todo) => {
      if (filter === "completed") return todo.completed;
      if (filter === "pending") return !todo.completed;
      return true;
    });

  return (
    <div className="body">
    <div className="container">
      <button
  className="toggle-btn"
  onClick={()=>setDarkMode(!darkMode)}
>
  {darkMode ? "☀ Light" : "🌙 Dark"}
</button>

      <h1>Todo App</h1>

      {/* Search */}
      <input
        placeholder="Search todos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add Todo */}
      <TodoForm addTodo={addTodo} />

      {/* Filter Buttons */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
          />
        ))}
      </div>

    </div>
    </div>
  );
}

export default App;
