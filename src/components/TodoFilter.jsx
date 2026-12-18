
function TodoFilter({ filter, onFilterChange }) {
  const filters = [
    { value: "all", label: "Semua" },
    { value: "active", label: "Belum Selesai" },
    { value: "completed", label: "Selesai" }
  ];

  return (
    <div className="todo-filter">
      {filters.map((item) => (
        <button
          key={item.value}
          className={filter === item.value ? "active" : ""}
          onClick={() => onFilterChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilter;
