
import { useEffect, useState } from "react";
import { dummyTodos } from "../data/todos";

  export default function useToDo() {
  function toggleTodoStatus(id: number, completed: boolean) {
    const index = todos.findIndex(todo => todo.id === id);
    if (index !== -1) {
      todos[index].completed = completed;
      setTodos([...todos]); 
      // we use ... spread because it creates a new array reference. 
      // If we just did setTodos(dummyTodos), React would see the same reference and not re-render.
    }
  }

  function addNewTodo(title: string) {
    setTodos((prev) =>  [{ id: Date.now(), title, completed: false },  ...prev]);
  }

  function deleteTodo(id: number) {
    const filtered = todos.filter(todo => todo.id !== id);
    setTodos(filtered);
  }

  const [todos, setTodos] = useState(dummyTodos);

  useEffect(() => {
    console.log(todos);
  }, [todos])

  return { todos, addNewTodo, toggleTodoStatus, deleteTodo };
}