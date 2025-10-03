interface TodoProps {
  todd_id: number,
  toggleTodoStatus: (id: number, completed: boolean) => void
}


export default function ButtonUndo({todd_id, toggleTodoStatus}: TodoProps) {
  return (
   <button 
    className="
      px-4 py-2 
      bg-green-500 hover:bg-green-600 
      text-white font-medium text-sm
      border-2 border-green-500 hover:border-green-600
      rounded-lg
      cursor-pointer
      transform transition-all duration-200 
      hover:scale-105 hover:shadow-lg
      active:scale-95
      flex items-center gap-2
    " 
    onClick={() => toggleTodoStatus(todd_id, true)}
    >
      <span className="text-lg">✓</span>
      Mark as done
   </button>
  )
}