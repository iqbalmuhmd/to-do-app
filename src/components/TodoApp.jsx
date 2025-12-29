import { useState } from "react";
import TodoItem from "./TodoItems";
import "./styles/TodoApp.css";

export default function TodoApp() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  function submitForm() {
    setTodos((prevTodos) => [
      ...prevTodos,
      { id: Date.now(), text: input, status: false },
    ]);
    setInput("");
  }

  function ToggleTodo(i) {
    const newTodos = todos.map((todo, index) => {
      if (todo.id === i) {
        return {
          ...todo,
          status: !todo.status,
        };
      }
      return todo;
    });
    setTodos(newTodos);
    console.log(todos)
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
        <button onClick={() => submitForm()}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => {
          return (
            <TodoItem
              key={todo.id}
              text={todo.text}
              id={todo.id}
              status={todo.status}
              submitToggle={ToggleTodo}
            />  
          );
        })}
      </ul>

      <div className="actions">
        <button>Undo</button>
        <button>Redo</button>
        <button>Reset</button>
      </div>
    </div>
  );
}
