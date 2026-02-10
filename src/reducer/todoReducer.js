export const initialState = {
    todos: [],
    filter: "all",
    searchTerm: "",
};

export function todoReducer(state, action) {
  switch (action.type) {
    case "LOAD_TODOS":
      return { ...state, todos: action.payload };

    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          { text: action.payload, completed: false, isEditing: false },
        ],
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((_, i) => i !== action.payload),
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo, i) =>
          i === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };

    case "EDIT_TODO":
      return {
        ...state,
        todos: state.todos.map((todo, i) =>
          i === action.payload
            ? { ...todo, isEditing: true }
            : { ...todo, isEditing: false }
        ),
      };

    case "SAVE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo, i) =>
          i === action.payload.index
            ? {
                ...todo,
                text: action.payload.text,
                isEditing: false,
              }
            : todo
        ),
      };

    case "SET_FILTER":
      return { ...state, filter: action.payload };

    case "SET_SEARCH":
      return { ...state, searchTerm: action.payload };

    default:
      return state;
  }
}