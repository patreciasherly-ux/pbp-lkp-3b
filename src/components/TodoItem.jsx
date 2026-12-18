
import { useState } from "react";

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  // State lokal untuk mode edit
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (editText.trim() === "") {
      return;
    }

    onEdit(todo.id, editText);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {isEditing ? (
        <div className="edit-area">
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

          <button onClick={handleEdit}>Simpan</button>
          <button onClick={() => {
            setEditText(todo.text);
            setIsEditing(false);
          }}>
            Batal
          </button>
        </div>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>

          <div className="todo-actions">
            <button onClick={() => setIsEditing(true)}>
              Edit
            </button>

            <button onClick={() => onDelete(todo.id)}>
              Hapus
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;
