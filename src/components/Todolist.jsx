import React from "react";
import Todo from "./Todo";

function Todolist({ addList ,deleteTodo}) {
  return (
    <div className="todolist">
      {addList.map((i,index) => {
        return <Todo i={i} index={index} deleteTodo={deleteTodo}></Todo>
      })}
     
    </div>
  );
}

export default Todolist;
