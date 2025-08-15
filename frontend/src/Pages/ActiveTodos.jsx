import React from 'react'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/ToDoList'

const ActiveTodos = () => {
  return (
    <div>
      <h1 className='text-xl font-bold font-sans mb-3 text-gray-500 '>Active Task</h1>
      <TodoList filter='active'/>
    </div>
  )
}

export default ActiveTodos
