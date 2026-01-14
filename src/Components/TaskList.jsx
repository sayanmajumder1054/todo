import React from "react";
import { IoMdCheckmark } from "react-icons/io";
import { MdDeleteForever } from "react-icons/md";

const TaskList = (props) => {
  const handleDelete = () => {
    props.handledelete(props.value);
  };
  return (
    <div className="flex items-center bg-white w-[90%] rounded ml-4.5 mb-5 p-2 relative">
      <span className={props.value.completed ? "line-through" : ""}>
        {props.value.text}
      </span>
      <button
        className="absolute right-15"
        onClick={()=>props.toggleTask(props.value.id)}
      >
        <IoMdCheckmark />
      </button>
      <button className="absolute right-7" onClick={handleDelete}>
        <MdDeleteForever />{" "}
      </button>
    </div>
  );
};

export default TaskList;
