import type { Todo } from "../types/todo";
import ButtonUndo from "./buttons/ButtonUndo";
import ButtonComplete from "./buttons/ButtonComplete";
import ButtonDelete from "./buttons/ButtonDelete";
import { componentDidMount } from "react";
interface TodoProps {
  todd: Todo;
  toggleTodoStatus: (id: number, completed: boolean) => void;
  deleteTodo: (id: number) => void;
}

export default function ToDo({ todd, toggleTodoStatus, deleteTodo }: TodoProps) {

  return (
    <div
      className={`
      bg-white border-2 rounded-xl p-4 m-2 shadow-sm w-1/2
      transition-all duration-300 hover:shadow-md hover:border-blue-400 hover:-translate-y-0.5
      ${
        todd.completed
          ? "bg-blue-50 border-green-400 opacity-80"
          : "border-gray-200"
      }
    `}
    >
      <div className="flex justify-between items-center gap-4">
        <h3
          className={`
          text-lg font-semibold flex-1
          ${todd.completed ? "line-through text-gray-500" : "text-gray-800"}
        `}
        >
          {todd.title}
        </h3>

        <span
          className={`
          px-3 py-1.5 w-30 rounded-full text-sm font-medium whitespace-nowrap
          ${
            todd.completed
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }
        `}
        >
          {todd.completed ? "✅ Completed" : "⏳ Pending"}
        </span>
        {todd.completed ? (
          <ButtonUndo todd_id={todd.id} toggleTodoStatus={toggleTodoStatus} />
        ) : (
          <ButtonComplete
            todd_id={todd.id}
            toggleTodoStatus={toggleTodoStatus}
          />
        )}

        <ButtonDelete todd_id={todd.id} deleteTodo={deleteTodo}/>
      </div>
    </div>
  );
}
