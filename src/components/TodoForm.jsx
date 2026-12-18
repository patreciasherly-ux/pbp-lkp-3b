
import { useState } from "react";

function TodoForm({ onAddTodo }) {
  // State lokal untuk menyimpan tulisan dari input
  const [task, setTask] = useState("");

  // Fungsi ketika form dikirim
  const handleSubmit = (e) => {
    e.preventDefault();

    // Mencegah tugas kosong
    if (task.trim() === "") {
      return;
    }

    // Mengirim tugas ke komponen App
    onAddTodo(task);

    // Mengosongkan input
    setTask("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Apa yang ingin kamu kerjakan?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">
        + Tambah Tugas
      </button>
    </form>
  );
}

export default TodoForm;
