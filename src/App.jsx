import { useState, useEffect } from "react";
import TodoInput from "./component/TodoInput";
import TodoList from "./component/TodoList";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  };

  const clearAll = () => {
    setTodos([]);
    localStorage.removeItem("todos");
  };

  return (
    <div className="min-h-screen flex justify-center items-start bg-gradient-to-r from-purple-100 to-pink-100 p-6">
      <div className="w-full max-w-md bg-white p-6 rounded-3xl shadow-xl border border-gray-200">
        <h1 className="text-4xl font-extrabold text-center text-purple-600 mb-6">
          To-Do App
        </h1>

        <TodoInput onAddTodo={addTodo} />

        <TodoList
          todos={todos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          onEditTodo={editTodo}
        />

        {todos.length > 0 && (
          <button
            onClick={clearAll}
            className="w-full mt-6 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-xl shadow-md transition"
          >
            Clear All Tasks
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
