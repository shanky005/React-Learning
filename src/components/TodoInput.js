import React, { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

function TodoInput() {
  const [task, setTask] = useState("");
  const { dispatch } = useContext(TodoContext);

  const addTodo = () => {
    if (!task.trim()) return;
    dispatch({ type: "ADD_TODO", payload: task });
    setTask("");
  };

  return (
    <div className="input-box">
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add todo..."
      />
      <button onClick={addTodo}>Add</button>
    </div>
  );
}

export default TodoInput;