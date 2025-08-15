import { createContext, useEffect, useState } from "react";
import { createToDo, deleteToDo, getAllToDo, updateToDo } from "../services/api";


export const userContext = createContext();

 export const ToDoProvider = (prpos) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const[error,setError] = useState(null)
  useEffect(() => {
    fetchTodo();
  },[])

  const fetchTodo = async () => {
    try {
      setLoading(true);
      const data = await getAllToDo();
      setTodos(Array.isArray(data) ? data : [data]);
      setError(null)
    } catch (error) {
      setError(error.message)
      console.log(error);
     }finally{
      setLoading(false);
     }
  };

  const addTodoItem =async({title,description})=>{
    try { 
      const newTodo = await createToDo({title,description,completed:false});
      setTodos(prev=>[...prev,newTodo.todo])
    } catch (error) {
      setError(error.message)
      console.log(error);
    }
  }
  
const toggleTodo = async(id)=>{
  try {
    const todoToUpdate =  todos.find((todo) => todo._id === id);
    if(!todoToUpdate){
      return
    }
    const updatedTodoData = {completed: !todoToUpdate.completed };
    const  updatedFromServer = await updateToDo(id,updatedTodoData);
    setTodos((prevTodos) =>
      prevTodos.map((todo) => todo._id === id ? { ...todo, completed: !todo.completed } : todo)
    );
  } catch (error) {
    setError(error.message)
  }
}

const deleteToDoItems =async(id)=>{
  try {
    await deleteToDo(id);
    setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== id));
  } catch (error) {
    setError(error.message)
  }
}
  return (
    <userContext.Provider value={{ todos, setTodos, loading, setLoading,addTodoItem ,toggleTodo,deleteToDoItems}}>
      {prpos.children}
    </userContext.Provider>
  );
};

