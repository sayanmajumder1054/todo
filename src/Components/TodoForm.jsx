import React, { useEffect, useState } from "react";
import TaskList from "./TaskList";

const TodoForm = ({handlestore, dateTime}) => {
  const [input, setInput] = useState("");

  const formHandler = (e) => {
    e.preventDefault();
    handlestore(input);
    setInput("");
  };
  return (
    <div className=" w-95 p-5">
      <h1 className="text-white font-semibold text-2xl flex">Todo List</h1>
      <h2 className="flex text-white mt-2 mb-2">{dateTime}</h2>
      <form onSubmit={formHandler}>
        <input
          value={input}
          type="text"
          className="border-2 border-white w-[75%] mt-3 rounded outline-none text-white p-1"
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />
        <button className="bg-white text-black text-xl px-4 py-1 ml-3 rounded-xl cursor-pointer">
          Add
        </button>
      </form>
    </div>
  );
};

export default TodoForm;
