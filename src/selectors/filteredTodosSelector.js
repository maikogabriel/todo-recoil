import { selector } from "recoil";
import { todoListState } from "../atoms/todoAtom";
import { todoFilterState } from "../atoms/filterAtom";

/*
  Selector que retorna a lista de tarefas
  com base no filtro selecionado
*/
export const filteredTodoListState = selector({
  key: "filteredTodoListState",
  get: ({ get }) => {
    const todos = get(todoListState);
    const filter = get(todoFilterState);

    switch (filter) {
      case "completed":
        return todos.filter((todo) => todo.completed);
      case "pending":
        return todos.filter((todo) => !todo.completed);
      default:
        return todos;
    }
  },
});
