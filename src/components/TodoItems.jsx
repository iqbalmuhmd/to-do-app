export default function TodoItem({ text, id, status, submitToggle }) {
  return (
    <li
      className={`todo-item ${status ? "done" : ""}`}
      onClick={() => submitToggle(id)}
    >
      {text}
    </li>
  );
}
