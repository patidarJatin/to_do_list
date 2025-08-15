import React, { useContext, useState } from "react";
import { userContext } from "../Context/ToDoContext";

const TodoForm = () => {
  const [title, setTitle] = useState("");
  const [description, setdescription] = useState("");

  const{addTodoItem} = useContext(userContext)

  const handleSubmitButton = (e) => {
    e.preventDefault();
    // console.log(title, descrpition);
    if (!title || !description) return; // avoid empty values

    addTodoItem({title, description});
    setTitle("");
    setdescription("");
  };

  return (
    <div>
      
      <form  onSubmit={handleSubmitButton} className="px-2">
        <div className="flex flex-col">
          <label htmlFor="title" className="font-semibold text-lg font-serif">
            Title
          </label>
          <input
            type="text"
            name="title"
            placeholder="Enter tilte of Task"
            required
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            className="border mx-3 w-[90%] rounded px-3 py-1 font-sans font-semibold"
          />
        </div>
        <div className="flex flex-col">
          <label
            htmlFor="descrpition"
            className="font-semibold text-lg font-serif "
          >
            Descrpition
          </label>
          <textarea
            name="descrpition"
            cols="30"
            rows="10"
            placeholder="Descrpition  Your Taks.....  "
            required
            value={description}
            onChange={(e) => {
              setdescription(e.target.value);
            }}
            className="border h-15 mx-3 w-[90%] px-3 py-1 rounded font-semibold font-sans "
          ></textarea>
        </div>
        <button
          type="submit"
          className="px-3 py-1 bg-green-500 text-white font-semibold font-serif rounded-md font-lg mx-3 mt-3"
        >
          Add To list
        </button>
      </form>
    </div>
  );
};

export default TodoForm;
