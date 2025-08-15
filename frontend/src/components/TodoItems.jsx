import React, { useContext } from "react";
import { userContext } from "../Context/ToDoContext";

const TodoItems = ({ todo }) => {
  const { toggleTodo, deleteToDoItems } = useContext(userContext);
  if (!todo || (!todo.title && !todo.description)) {
    return null;
  }
  return (
    
    <tr className={todo.completed ? "line-through text-gray-500" : ""}>
      <td className="border px-2 py-1 text-center">
        <input
          type="checkbox"
          className="size-4"
          checked={!!todo.completed}
          
          onChange={() =>{
            toggleTodo(todo._id)
          }}
          
        />
      </td>

      <td className="border px-2 py-1 font-semibold ">{todo.title}</td>

      <td className="border px-2 py-1 text-wrap font-semibold ">{todo.description}</td>

      <td className="border px-2 py-1 ">
        <div className="flex justify-center">
        <button
          className="bg-red-500 hover:bg-red-700 text-white font-bold md:px-2 py-1 px-1 rounded"
          onClick={() => {
            if (window.confirm("Delete this todo?")) {
              deleteToDoItems(todo._id);
            }
          }}
        >
          Delete
        </button>
        </div>
      </td>
    </tr>
  );
};

export default TodoItems;
