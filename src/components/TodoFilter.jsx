import { useRecoilState } from "recoil";
import { todoFilterState } from "../atoms/filterAtom";

export function TodoFilter() {
  const [filter, setFilter] = useRecoilState(todoFilterState);

  return (
    <div>
      <button onClick={() => setFilter("all")} disabled={filter === "all"}>
        Todas
      </button>

      <button
        onClick={() => setFilter("completed")}
        disabled={filter === "completed"}
      >
        Concluídas
      </button>

      <button
        onClick={() => setFilter("pending")}
        disabled={filter === "pending"}
      >
        Pendentes
      </button>
    </div>
  );
}
