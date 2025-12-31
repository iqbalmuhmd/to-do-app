export default function TodoItem({ text, status, onToggle }) {
  return (
    <li
      className={`todo-item ${status ? "done" : ""}`}
      onClick={onToggle}
      style={{ cursor: "pointer" }}
    >
      {text}
    </li>
  );
}
