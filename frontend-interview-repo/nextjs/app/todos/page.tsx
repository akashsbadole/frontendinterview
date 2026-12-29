import { addTodo } from "./actions";

export default function TodosPage() {
  return (
    <main>
      <h1>Todos</h1>
      <form action={addTodo}>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" required />
        <button type="submit">Add</button>
      </form>
    </main>
  );
}
