
import { useState, useEffect } from "react";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";

import "./App.css";

function App() {

  // STATE GLOBAL: menyimpan seluruh daftar tugas
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // STATE GLOBAL: menyimpan filter yang dipilih
  const [filter, setFilter] = useState("all");

  // USEEFFECT: menyimpan data ketika todos berubah
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Menambahkan tugas
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos((previousTodos) => [
      ...previousTodos,
      newTodo
    ]);
  };

  // Mengubah status tugas
  const toggleTodo = (id) => {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Menghapus tugas
  const deleteTodo = (id) => {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  };

  // Mengedit tugas
  const editTodo = (id, newText) => {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  // Menyaring tugas berdasarkan kategori
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;
  });

  // Menghitung jumlah tugas
  const totalTodos = todos.length;

  const completedTodos = todos.filter(
    (todo) => todo.completed
  ).length;

  const activeTodos = totalTodos - completedTodos;

  return (
    <div className="app-container">

      <div className="todo-card">

        <header className="app-header">
          <h1>My To-Do List</h1>
          <p>Atur aktivitasmu agar lebih produktif.</p>
        </header>

        <div className="todo-stats">
          <div className="stat-box">
            <h2>{totalTodos}</h2>
            <p>Total Tugas</p>
          </div>

          <div className="stat-box">
            <h2>{activeTodos}</h2>
            <p>Belum Selesai</p>
          </div>

          <div className="stat-box">
            <h2>{completedTodos}</h2>
            <p>Selesai</p>
          </div>
        </div>

        <TodoForm onAddTodo={addTodo} />

        <TodoFilter
          filter={filter}
          onFilterChange={setFilter}
        />

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        <footer className="app-footer">
          <p>
            Tetap produktif, satu tugas dalam satu waktu!
          </p>
        </footer>

      </div>

    </div>
  );
}

export default App;
