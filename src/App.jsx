import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import { TodoFilter } from "./components/TodoFilter";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="app-card">
        <h1>To-do List</h1>

        <TodoForm />
        <TodoFilter />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
