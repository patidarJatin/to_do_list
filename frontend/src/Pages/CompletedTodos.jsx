import React from 'react'
import TodoList from '../components/ToDoList'

const CompletedTodos = () => {
  return (
    <div>
      <h1 className='text-xl font-bold font-sans mb-3 text-gray-500 '>Complete Task</h1>
      <TodoList filter='completed'/>
    </div>
  )
}

export default CompletedTodos
