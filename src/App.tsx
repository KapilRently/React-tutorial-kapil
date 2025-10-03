import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { dummyTodos } from './data/todos'
import Todo  from './components/ToDo'
import NewTodo from './components/NewTodo'
import useToDo from './hooks/useToDo'

function App() {

  const { todos, addNewTodo, toggleTodoStatus, deleteTodo } = useToDo();

  return (
  <main className='py-10'>
    <h1 className='font-bold text-3xl text-center'>Your To do</h1>
    <div className='flex flex-col items-center'>
      <NewTodo addNewToDo={addNewTodo}/>
      {todos.map((todo) => (
        <Todo key={todo.id} todd={todo} toggleTodoStatus={toggleTodoStatus} deleteTodo={deleteTodo} /> 
      ))}
    </div>
  </main>
  )
}

export default App


// useState, useEffect, customhooks, form handling, props.

// To do: redux, nav bar, api routing.