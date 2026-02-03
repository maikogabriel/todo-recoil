import { useState } from "react";
import { useRecoilState } from "recoil";
import { todoListState } from "../atoms/todoAtom";

export function TodoForm() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useRecoilState(todoListState);

  function handleSubmit(e) {
    e.preventDefault();

    if (!text.trim()) return;

    // Cria uma nova tarefa
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Digite uma tarefa..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}
