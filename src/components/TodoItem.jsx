import { useRecoilState } from "recoil";
import { todoListState } from "../atoms/todoAtom";

export function TodoItem({ todo }) {
  const [todos, setTodos] = useRecoilState(todoListState);

  function toggleCompleted() {
    const updatedTodos = todos.map((t) =>
      t.id === todo.id ? { ...t, completed: !t.completed } : t
    );
    setTodos(updatedTodos);
  }

  function removeTodo() {
    const filteredTodos = todos.filter((t) => t.id !== todo.id);
    setTodos(filteredTodos);
  }

  return (
    <li>
      <span
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
        }}
      >
        {todo.text}
      </span>

      <button onClick={toggleCompleted}>
        {todo.completed ? "Desmarcar" : "Concluir"}
      </button>

      <button onClick={removeTodo}>Remover</button>
    </li>
  );
}
