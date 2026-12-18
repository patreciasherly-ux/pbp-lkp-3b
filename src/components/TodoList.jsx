
import TodoItem from "./TodoItem";

function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit
}) {
  return (
    <div className="todo-list">

      {todos.length === 0 ? (
        <div className="empty-state">
          <p>Belum ada tugas.</p>
          <small>Tambahkan tugas pertamamu!</small>
        </div>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))
      )}

    </div>
  );
}

export default TodoList;
