import React, { useEffect, useState } from "react";
import TodoForm from "./TodoForm";
import TaskList from "./TaskList";

const Todo = () => {
  const [task, setTask] = useState([]);
  const [dateTime, setDateTime] = useState("")

  const handleStore = (input) => {
    if (!input || task.some((t) => t.text === input)) return;
    setTask([
      ...task,
      {
        id: Date.now(),
        text: input,
        completed: false,
      },
    ]);
    console.log(task);
  };

  const toggleTask = (id) => {
    setTask(
      task.map((input) =>
        input.id === id ? { ...input, completed: !input.completed } : input
      )
    );
  };

  const handleDelete = (input) => {
    const updatedtask = task.filter((curr) => curr != input);
    setTask(updatedtask);
  };
  const deleteAll = () => {
    setTask([]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setDateTime(`${now.toLocaleDateString()} - ${now.toLocaleTimeString()}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-teal-700 text-center">
      <TodoForm handlestore={handleStore} dateTime={dateTime} />
      {task.map(function (elem) {
        return (
          <TaskList
            key={elem.id}
            value={elem}
            handledelete={handleDelete}
            toggleTask={toggleTask}
          />
        );
      })}
      <button
        className="bg-red-500 py-2 px-4 text-white font-semibold rounded-xl mb-4 cursor-pointer"
        onClick={deleteAll}
      >
        Clear All
      </button>
    </div>
  );
};

export default Todo;
