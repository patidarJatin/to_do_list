import React from 'react'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/ToDoList'

const Home = () => {
  return (
    <div>
      <TodoForm/>
      <hr className='m-3 w-[90%]  '/>
      <TodoList filter='all' />
    </div>
  )
}

export default Home
