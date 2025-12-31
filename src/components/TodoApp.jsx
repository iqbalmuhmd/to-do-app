import { useState } from "react";
import TodoItem from "./TodoItems";
import "./styles/TodoApp.css";

export default function TodoApp() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([[]]);
  const [currentMove, setCurrentMove] = useState(0);

  const currentTodos = history[currentMove] ?? [];

  function submitForm() {
    if (!input.trim()) return;

    const nextTodos = [
      ...currentTodos,
      {
        id: Date.now(),
        text: input,
        status: false,
      },
    ];

    const baseHistory =
      currentMove < history.length - 1
        ? history.slice(0, currentMove + 1)
        : history;

    const nextHistory = [...baseHistory, nextTodos];

    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    setInput("");
  }

  function toggleTodo(id) {
    const nextTodos = currentTodos.map((todo) =>
      todo.id === id ? { ...todo, status: !todo.status } : todo
    );

    const baseHistory =
      currentMove < history.length - 1
        ? history.slice(0, currentMove + 1)
        : history;

    const nextHistory = [...baseHistory, nextTodos];

    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function undo() {
    if (currentMove > 0) {
      setCurrentMove(currentMove - 1);
    }
  }

  function redo() {
    if (currentMove < history.length - 1) {
      setCurrentMove(currentMove + 1);
    }
  }

  function reset() {
    setHistory([[]]);
    setCurrentMove(0);
    setInput("");
  }

  return (
    <div className="app">
      <h2>Todo with Undo / Redo</h2>

      <div className="input-row">
        <input
          placeholder="Enter todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={submitForm}>Add</button>
      </div>

      <ul className="todo-list">
        {currentTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            text={todo.text}
            status={todo.status}
            onToggle={() => toggleTodo(todo.id)}
          />
        ))}
      </ul>

      <div className="actions">
        <button onClick={undo} disabled={currentMove === 0}>
          Undo
        </button>
        <button onClick={redo} disabled={currentMove === history.length - 1}>
          Redo
        </button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
