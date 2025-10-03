import { useState } from "react";

interface NewTodoProps {
  addNewToDo: (title: string) => void;
}
export default function NewTodo({addNewToDo}: NewTodoProps) {
  const [inputValue, setInputValue] = useState("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page refresh
    if (inputValue.trim()) {
      addNewToDo(inputValue.trim());
      setInputValue(""); // Clear input after submission
    }
  };
  return (
    <div className="max-w-2xl mx-auto my-10 p-4 border rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Add New To-Do</h2>
      <form className="flex gap-2" onSubmit={handleSubmit}>
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter new to-do" 
          className="flex-grow p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button 
          type="submit" 
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium text-sm border-2 border-blue-500 hover:border-blue-600 rounded-lg transform transition-all duration-200 hover:scale-105 hover:shadow-lg active:scale-95"
        >
          Add
        </button>
      </form>
    </div>
  );
}