import React, { useContext } from 'react'
import { userContext } from '../Context/ToDoContext';
import TodoItems from './TodoItems';

const TodoList = ({filter='all'}) => {
    const{todos,loading,error} = useContext(userContext);  
    const filteredTodos = todos.filter((todo) =>{
      if(filter === 'active') return !todo.completed
      if(filter === 'completed') return todo.completed
      return true
    });
    
    if(loading) return <div>Loading...</div>;
    if(error) return <div>{error}</div>;
    
  return (
  
    <div >
    <table className="table-auto border-collapse border border-gray-300 w-[90%] m-3 ">
    <thead className="bg-gray-200">
      <tr>
        <th className="border px-2 py-1 w-[12%]">Action</th>
        <th className="border px-2 py-1 w-[27%] break-words">Title</th>
        <th className="border px-2 py-1 w-[52%] break-words">Description</th>
        <th className="border px-2 py-1 w-[13%]">Status</th>
      </tr>
    </thead>
    <tbody>
      {filteredTodos.map((todo,index) => (
        <TodoItems key={index} todo={todo}  />
      ))}
    </tbody>
  </table>
  
  </div>
  )
}

export default TodoList
