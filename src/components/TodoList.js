import React, { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";

function TodoList() {
  const { state, dispatch } = useContext(TodoContext);
  const [editText, setEditText] = useState("");

  const filteredTodos = state.todos
    .filter((todo) => {
      if (state.filter === "completed") return todo.completed;
      if (state.filter === "pending") return !todo.completed;
      return true;
    })
    .filter((todo) =>
      todo.text.toLowerCase().includes(state.searchTerm.toLowerCase())
    );

  return (
    <>
      <input
        className="search"
        placeholder="Search..."
        onChange={(e) =>
          dispatch({ type: "SET_SEARCH", payload: e.target.value })
        }
      />

      <div className="filters">
        <button onClick={() => dispatch({ type: "SET_FILTER", payload: "all" })}>
          All
        </button>
        <button
          onClick={() =>
            dispatch({ type: "SET_FILTER", payload: "completed" })
          }
        >
          Completed
        </button>
        <button
          onClick={() =>
            dispatch({ type: "SET_FILTER", payload: "pending" })
          }
        >
          Pending
        </button>
      </div>

      <ul>
        {filteredTodos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            {todo.isEditing ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button
                  onClick={() =>
                    dispatch({
                      type: "SAVE_TODO",
                      payload: { index, text: editText },
                    })
                  }
                >
                  💾
                </button>
              </>
            ) : (
              <>
                <span
                  onClick={() =>
                    dispatch({ type: "TOGGLE_TODO", payload: index })
                  }
                >
                  {todo.text}
                </span>
                <div>
                  <button
                    onClick={() => {
                      setEditText(todo.text);
                      dispatch({ type: "EDIT_TODO", payload: index });
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() =>
                      dispatch({ type: "DELETE_TODO", payload: index })
                    }
                  >
                    ❌
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoList;
