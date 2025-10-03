export default function ButtonDelete({todd_id, deleteTodo}: {todd_id: number, deleteTodo: (id: number) => void}) {
  return (
   <button 
    className="
      px-4 py-2 
      bg-red-500 hover:bg-red-600 
      text-white font-medium text-sm
      border-2 border-red-500 hover:border-red-600
      rounded-lg
      cursor-pointer
      transform transition-all duration-200 
      hover:scale-105 hover:shadow-lg
      active:scale-95
      flex items-center gap-2
    " 
    onClick={() => deleteTodo(todd_id)}
    >
    <span className="text-lg">🗑️</span>
      Delete
   </button>
  )
}