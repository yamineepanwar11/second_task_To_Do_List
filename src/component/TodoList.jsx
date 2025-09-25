import { useState } from "react";

function TodoList({ todos, onToggleTodo, onDeleteTodo, onEditTodo }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    if (!editText.trim()) return;
    onEditTodo(editingId, editText.trim());
    setEditingId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  if (todos.length === 0) {
    return <p className="text-center text-gray-400 italic">No tasks yet</p>;
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="flex justify-between items-center p-3 border border-gray-200 rounded-xl hover:shadow-md hover:bg-gray-50 transition"
        >
          {editingId === todo.id ? (
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveEdit();
                if (e.key === "Escape") cancelEdit();
              }}
              className="flex-1 px-2 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              autoFocus
            />
          ) : (
            <span
              onClick={() => onToggleTodo(todo.id)}
              className={`flex-1 cursor-pointer ${
                todo.completed ? "line-through text-gray-400" : "text-gray-800"
              }`}
            >
              {todo.text}
            </span>
          )}

          <div className="flex gap-2 ml-3">
            {editingId === todo.id ? (
              <>
                <button
                  onClick={saveEdit}
                  className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="px-3 py-1 bg-gray-400 hover:bg-gray-500 text-white rounded-lg text-sm transition"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => startEdit(todo)}
                  className="px-3 py-1 bg-indigo-400 hover:bg-indigo-500 text-white rounded-lg text-sm transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteTodo(todo.id)}
                  className="px-3 py-1 bg-red-400 hover:bg-red-500 text-white rounded-lg text-sm transition"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodoList;
